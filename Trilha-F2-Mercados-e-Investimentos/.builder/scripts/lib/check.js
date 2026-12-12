'use strict';
// Cheap, mechanical quality checks on an extract, before anyone spends tokens
// looking at page images. Each page gets flags; the builder then looks
// visually only at a capped sample chosen from the flagged pages.
//
// What it catches: LaTeX that does not compile (KaTeX), Unicode debris
// (replacement and private-use characters, lone ligature glyphs), words with a
// lost "fi"/"fl" ligature, flattened mathematics in text-layer output, empty
// pages, and the extractor repeating itself (a known failure of small models).
// What it cannot catch: a well-formed formula with a wrong symbol. That is why
// the sample still includes pages nobody flagged.
const { req } = require('./deps');
const X = require('./extract');

const MATH_CHARS = /[∑∏∫∮√∞≤≥≠≈≡∈∉⊂⊃⊆⊇∪∩⊕⊗∘→←↔⇒⇐⇔∀∃∂∇αβγδεζηθλμνξπρστφχψωΓΔΘΛΞΠΣΦΨΩℝℂℕℤℚ±×÷·′″]/g;
// Common words broken by a dropped ligature (pt and en). Extend per course.
const LOST_LIGATURE = /\b(De|de)ni(ção|ções|tion|tions|r|nido|nida|ne|ned)\b|\bespec[ií]c[oa]s?\b|\bsigni(ca|cado|cativo|cant|cance)\b|\be(ci|cie)ent[ea]?\b|\bmodi(ca|cação|ed|y)\b|\bveri(ca|car|cação|ed|y)\b|\bsu(ciente|cient)\b|\bcon(ito|ict)\b|\bre(exão|exiva|exive|ection)\b|\bin(nito|nita|nite|uence)\b|\bdi(cil|cult)\b/g;

const OPERAND = /^[A-Za-z0-9\u0370-\u03FF]{1,3}$/;
const FUNC = /^(dim|ker|im|det|tr|rank|posto|sen|sin|cos|tan|tg|log|ln|exp|max|min|lim|sup|inf|mod|gcd|mdc|e|and|or|ou|se|of|de|a|o|is|em|in|to|on)$/i;

function mathSpans(text) {
  const spans = [];
  const re = /\$\$([\s\S]+?)\$\$|\\\[([\s\S]+?)\\\]|(?<![\\$])\$(?!\$)((?:\\\$|[^$])+?)\$/g;
  let m;
  while ((m = re.exec(text))) spans.push({ tex: m[1] || m[2] || m[3], display: !!(m[1] || m[2]) });
  // Environments the extractor may emit outside $$.
  const env = /\\begin\{(equation\*?|align\*?|gather\*?|multline\*?)\}([\s\S]*?)\\end\{\1\}/g;
  while ((m = env.exec(text))) spans.push({ tex: m[0], display: true });
  return spans;
}

function repetition(text) {
  // Same line (≥ 12 chars) four or more times on one page.
  const counts = {};
  for (const l of text.split('\n').map((x) => x.trim()).filter((x) => x.length >= 12)) counts[l] = (counts[l] || 0) + 1;
  return Object.values(counts).some((c) => c >= 4);
}

function checkPage(n, text, katex, route) {
  const flags = [];
  const plain = text.replace(/<!--[\s\S]*?-->/g, '');
  if (/^\[scanned page/.test(plain.trim())) return { page: n, flags: ['scanned-not-extracted'], transcribed: false, math_spans: 0, math_glyphs: 0, chars: 0 };
  if (plain.replace(/\s/g, '').length < 20 || /^\[no text/.test(plain.trim())) flags.push('empty');
  if (/�/.test(plain)) flags.push('replacement-char');
  if (/[-]/.test(plain)) flags.push('private-use-char');
  const lig = plain.match(LOST_LIGATURE);
  if (lig) flags.push(`lost-ligature(${[...new Set(lig)].slice(0, 3).join(', ')})`);
  const spans = mathSpans(plain);
  let bad = 0;
  const errs = [];
  for (const s of spans) {
    try {
      katex.renderToString(s.tex, { displayMode: s.display, throwOnError: true, strict: 'ignore', trust: false });
    } catch (e) {
      bad++;
      if (errs.length < 2) errs.push(String(e.message).replace(/^KaTeX parse error:\s*/, '').slice(0, 90));
    }
  }
  if (bad) flags.push(`katex-errors(${bad}/${spans.length}: ${errs.join(' | ')})`);
  // Flattened math: math glyphs outside any $…$, typical of text-layer output.
  const outside = plain.replace(/\$\$[\s\S]+?\$\$|\$[^$]+\$/g, '');
  const loose = (outside.match(MATH_CHARS) || []).length;
  if (loose >= (route === 'text' ? 3 : 6) && (route === 'text' || !spans.length)) flags.push(`flattened-math(${loose} math glyphs outside LaTeX)`);
  // Scrambled formula layout: matrices, big operators and limits torn into
  // rows of bare operands with nothing between them ("1 2 X π2", "3 4 12").
  // Readable flattened inline math ("U + W = {u + w : u ∈ U}") alternates
  // operands and operators, so it does not trip this.
  if (route === 'text') {
    const torn = plain.split('\n').filter((l) => {
      const toks = l.trim().split(/\s+/).filter(Boolean);
      if (toks.length < 3 || toks.some((t) => /^[A-Za-zÀ-ÿ]{4,}[.,;:]?$/.test(t))) return false;
      let pairs = 0;
      for (let i = 1; i < toks.length; i++) if (OPERAND.test(toks[i - 1]) && OPERAND.test(toks[i]) && !FUNC.test(toks[i - 1]) && !FUNC.test(toks[i])) pairs++;
      return pairs >= 2;
    }).length;
    if (torn) flags.push(`scrambled-formula-layout(${torn} line${torn > 1 ? 's' : ''})`);
  }
  if (repetition(plain)) flags.push('repetition');
  const transcribed = /<!-- transcribed from page image -->/.test(text);
  return { page: n, flags: transcribed ? [] : flags, transcribed, math_spans: spans.length, math_glyphs: loose, chars: plain.length };
}

// Visual sample: every source gets its first content page, its densest-math
// page and one unflagged random page (wrong-but-well-formed math hides
// there), then flagged pages worst first, up to `cap` in total.
function sample(results, cap, seed = 1) {
  const pick = new Set();
  const content = results.filter((r) => !r.flags.includes('empty') && !r.flags.includes('scanned-not-extracted') && !r.transcribed);
  if (content[0]) pick.add(content[0].page);
  const dense = [...content].sort((a, b) => (b.math_spans + b.math_glyphs) - (a.math_spans + a.math_glyphs))[0];
  if (dense) pick.add(dense.page);
  const clean = content.filter((r) => !r.flags.length && !pick.has(r.page));
  if (clean.length) pick.add(clean[(seed * 7919) % clean.length].page);
  const flagged = results.filter((r) => r.flags.length && !r.flags.includes('scanned-not-extracted')).sort((a, b) => b.flags.length - a.flags.length);
  for (const r of flagged) { if (pick.size >= cap) break; pick.add(r.page); }
  return [...pick].sort((a, b) => a - b).slice(0, Math.max(cap, 3));
}

function check(file, { cap = 6 } = {}) {
  const katex = req('katex');
  const { fm, pages } = X.read(file);
  const route = /text layer/.test(fm.extracted_with || '') ? 'text' : 'other';
  const results = [...pages].map(([n, t]) => checkPage(n, t, katex, route));
  const flagged = results.filter((r) => r.flags.length);
  const share = results.length ? flagged.length / results.length : 0;
  // Suggested grade; the builder confirms it after the visual sample.
  const suggest = share > 0.3 ? 'poor' : share > 0.08 ? 'fair' : 'good';
  return {
    file,
    slug: fm.slug,
    extracted_with: fm.extracted_with,
    pages_checked: results.length,
    flagged: flagged.map((r) => ({ page: r.page, flags: r.flags })),
    flagged_share: Math.round(share * 100) / 100,
    suggested_quality: suggest,
    visual_sample: sample(results, cap),
    transcribed_pages: results.filter((r) => r.transcribed).map((r) => r.page),
  };
}

function report(res, { maxFlagged = 25 } = {}) {
  const L = [`### check ${res.slug || res.file}: ${res.pages_checked} page(s), ${res.flagged.length} flagged (${Math.round(res.flagged_share * 100)}%) → suggested quality: ${res.suggested_quality}`];
  L.push(`extracted with: ${res.extracted_with || '?'}`);
  for (const f of res.flagged.slice(0, maxFlagged)) L.push(`- p.${f.page}: ${f.flags.join('; ')}`);
  if (res.flagged.length > maxFlagged) L.push(`- … ${res.flagged.length - maxFlagged} more flagged pages (see --json)`);
  L.push(`look at these ${res.visual_sample.length} page(s) visually (first content page, densest math, one unflagged page, then the worst flagged): ${res.visual_sample.join(', ') || 'none'}`);
  if (res.transcribed_pages.length) L.push(`already transcribed from the page image (skipped): ${res.transcribed_pages.join(', ')}`);
  return L.join('\n');
}

module.exports = { check, report, checkPage, mathSpans };
