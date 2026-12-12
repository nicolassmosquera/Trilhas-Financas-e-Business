'use strict';
// The survey's cheap view of a source: enough structure to classify it and to
// design the syllabus, read from the PDF itself (bookmarks, text layer, font
// sizes, folios). The full JSON goes to .builder/work/outline/<slug>.json; the
// builder reads only the compact summary.
const path = require('path');
const { open, pageLines, outline: bookmarks } = require('./pdf');
const R = require('./ranges');
const { classify } = require('./scan');

// Theorem-like labels, pt and en, tolerant of a lost "fi" ligature ("Denição").
const LABEL_KINDS = [
  ['definition', /\b(?:Definition|Defini[çc][ãa]o|Deni[çc][ãa]o|Denition)\b/gi],
  ['theorem', /\b(?:Theorem|Teorema)\b/gi],
  ['lemma', /\b(?:Lemma|Lema)\b/gi],
  ['proposition', /\b(?:Proposition|Proposi[çc][ãa]o)\b/gi],
  ['corollary', /\b(?:Corollary|Corol[áa]rio)\b/gi],
  ['example', /\b(?:Example|Exemplo)\b/gi],
  ['proof', /\b(?:Proof|Demonstra[çc][ãa]o|Prova)\b/gi],
  ['exercise', /\b(?:Exercise|Exerc[íi]cio)\b/gi],
  ['remark', /\b(?:Remark|Observa[çc][ãa]o)\b/gi],
];
const XREF = /\b(?:Theorem|Teorema|Lemma|Lema|Proposition|Proposição|Corollary|Corolário|Section|Seção|Secção|Chapter|Capítulo|Cap\.|Eq\.|Equation|Equação|Exercise|Exercício|Definition|Definição)\s*\(?\d+(?:\.\d+)*\)?/gi;
const ROMAN = /^(?=[ivxlcdm]+$)m{0,3}(cm|cd|d?c{0,3})(xc|xl|l?x{0,3})(ix|iv|v?i{0,3})$/i;

const median = (xs) => {
  if (!xs.length) return 0;
  const s = [...xs].sort((a, b) => a - b);
  return s[Math.floor(s.length / 2)];
};

function romanValue(s) {
  const v = { i: 1, v: 5, x: 10, l: 50, c: 100, d: 500, m: 1000 };
  let t = 0;
  const l = s.toLowerCase();
  for (let i = 0; i < l.length; i++) {
    const a = v[l[i]], b = v[l[i + 1]] || 0;
    t += a < b ? -a : a;
  }
  return t;
}

// A printed folio is a bare number (or roman numeral) at the very top or
// bottom of the page, alone or at an end of the running header.
function folio(p) {
  if (!p.lines.length) return null;
  const cands = [p.lines[0], p.lines[p.lines.length - 1]];
  for (const l of cands) {
    const toks = l.text.split(' ');
    for (const t of [toks[0], toks[toks.length - 1]]) {
      if (/^\d{1,4}$/.test(t)) return { kind: 'arabic', value: Number(t) };
      if (t.length <= 6 && ROMAN.test(t)) return { kind: 'roman', value: romanValue(t) };
    }
  }
  return null;
}

function tocScore(p) {
  // Table-of-contents lines end in a page number, often after dot leaders.
  const hits = p.lines.filter((l) => /(\.{3,}|\s)\d{1,4}$/.test(l.text) && /[A-Za-zÀ-ÿ]{3,}/.test(l.text)).length;
  return p.lines.length ? hits / p.lines.length : 0;
}

async function outline(file, { slug } = {}) {
  const doc = await open(file);
  const n = doc.numPages;
  const pages = [];
  for (let i = 1; i <= n; i++) {
    const p = await pageLines(doc, i);
    const sc = await classify(doc, i);
    const text = p.lines.map((l) => l.text).join('\n');
    pages.push({ n: i, width: p.width, height: p.height, lines: p.lines, chars: text.replace(/\s/g, '').length, text, scan: sc });
  }
  const marks = await bookmarks(doc);
  const meta = await doc.getMetadata().catch(() => ({}));
  await doc.destroy();

  const body = median(pages.flatMap((p) => p.lines.filter((l) => l.text.length > 20).map((l) => l.size)));
  const landscape = pages.filter((p) => p.width > p.height * 1.15).length > n / 2;
  const noText = pages.filter((p) => p.chars < 20 && !p.scan.scanned).map((p) => p.n);
  const scanned = pages.filter((p) => p.scan.scanned).map((p) => p.n);
  const scannedWithText = pages.filter((p) => p.scan.scanned && p.chars >= 20).map((p) => p.n);
  const spreads = pages.filter((p) => p.scan.spread).map((p) => p.n);
  const mostlyScanned = scanned.length >= n * 0.5;

  const perPage = pages.map((p) => {
    const big = body ? p.lines.filter((l) => l.size >= body * 1.18 && l.text.length >= 2 && l.text.length <= 120 && !/^\d+$/.test(l.text)) : [];
    const labels = {};
    for (const [k, re] of LABEL_KINDS) {
      const c = (p.text.match(re) || []).length;
      if (c) labels[k] = c;
    }
    return {
      page: p.n,
      scanned: p.scan.scanned,
      spread: p.scan.spread,
      chars: p.chars,
      first_line: (p.lines[0] && p.lines[0].text.slice(0, 120)) || '',
      headings: big.slice(0, 4).map((l) => l.text.slice(0, 120)),
      labels,
      xrefs: [...new Set([...p.text.matchAll(XREF)].map((m) => m[0]))].slice(0, 8),
      folio: folio(p),
      toc: Math.round(tocScore(p) * 100) / 100,
    };
  });

  // Printed-page offset: the most common (pdf index − arabic folio).
  const offs = {};
  for (const p of perPage) if (p.folio && p.folio.kind === 'arabic') offs[p.page - p.folio.value] = (offs[p.page - p.folio.value] || 0) + 1;
  const best = Object.entries(offs).sort((a, b) => b[1] - a[1])[0];
  const withFolio = perPage.filter((p) => p.folio && p.folio.kind === 'arabic').length;
  // Trust it only when most pages that carry a folio agree (slides often have
  // frame counters or none at all).
  const offset = best && best[1] >= 3 && best[1] >= withFolio * 0.6 ? { pdf_minus_printed: Number(best[0]), agreeing_pages: best[1], pages_with_folio: withFolio } : null;

  const tocPages = perPage.filter((p) => p.page <= Math.min(n, 30) && p.toc >= 0.4 && p.chars > 200).map((p) => p.page);

  return {
    slug: slug || path.basename(file).replace(/\.pdf$/i, '').toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    file,
    pages: n,
    title: (meta.info && meta.info.Title) || null,
    producer: (meta.info && (meta.info.Producer || meta.info.Creator)) || null,
    layout: landscape ? 'landscape' : 'portrait',
    guess: mostlyScanned
      ? (spreads.length >= scanned.length * 0.5 ? 'scanned book (two-page spreads)' : n > 120 ? 'scanned book' : 'scanned document')
      : landscape ? 'slides' : n > 120 ? 'book' : 'handout-or-exercises',
    scanned: {
      pages: R.format(R.normalize(scanned.map((x) => [x, x]))),
      count: scanned.length,
      with_ocr_text: scannedWithText.length,
      spreads: R.format(R.normalize(spreads.map((x) => [x, x]))),
      spread_count: spreads.length,
    },
    text_layer: { pages_without_text: R.format(R.normalize(noText.map((x) => [x, x]))), count: noText.length },
    body_font_size: body,
    bookmarks: marks,
    toc_pages: R.format(R.normalize(tocPages.map((x) => [x, x]))),
    printed_offset: offset,
    per_page: perPage,
  };
}

// What the builder actually reads: a few hundred tokens for a deck, a few
// thousand for a book. Bookmarks when they exist, detected headings otherwise.
function summary(o, { maxLines = 120 } = {}) {
  const L = [];
  L.push(`### ${o.slug} — ${path.basename(o.file)}`);
  L.push(`pages: ${o.pages} · layout: ${o.layout} (guess: ${o.guess})${o.title ? ` · title: ${o.title}` : ''}${o.producer ? ` · made with: ${o.producer}` : ''}`);
  const mostlyScanned = o.scanned && o.scanned.count >= o.pages * 0.5;
  if (o.scanned && o.scanned.count) {
    const sc = o.scanned;
    L.push(`SCANNED: ${sc.count === o.pages ? 'every page' : `${sc.count} page(s): ${sc.pages}`} is a full-page image${sc.with_ocr_text ? `; ${sc.with_ocr_text} of them carry an embedded OCR text layer, which is NOT used (old OCR mangles mathematics; everything below that comes from text on those pages is unreliable)` : ''}. Needs the local extractor or visual transcription.`);
    if (sc.spread_count) L.push(`two-page spreads (one image holds two printed pages): ${sc.spread_count === sc.count ? 'all scanned pages' : sc.spreads}. \`build.js render\` cuts them at the gutter; citations stay per PDF page.`);
  }
  if (!mostlyScanned) L.push(o.text_layer.count
    ? `no text on ${o.text_layer.count} page(s): ${o.text_layer.pages_without_text}${o.text_layer.count >= o.pages * 0.8 ? ' — SCANNED file: needs the local extractor or vision' : ' (blank pages, or pages that are only images)'}`
    : 'text layer: present on every page');
  if (o.printed_offset) {
    const { pdf_minus_printed: d, agreeing_pages: a, pages_with_folio: w } = o.printed_offset;
    L.push(`printed page = PDF page ${d >= 0 ? '−' : '+'} ${Math.abs(d)} (agrees on ${a}/${w} pages with a folio; spot-check before relying on it)`);
  }
  if (o.toc_pages) L.push(`table of contents probably on PDF pages ${o.toc_pages}`);
  const labelTotals = {};
  for (const p of o.per_page) for (const [k, v] of Object.entries(p.labels)) labelTotals[k] = (labelTotals[k] || 0) + v;
  if (Object.keys(labelTotals).length && !mostlyScanned) L.push(`labels (whole file): ${Object.entries(labelTotals).map(([k, v]) => `${k} ×${v}`).join(', ')}`);

  let rows = [];
  if (mostlyScanned && !o.bookmarks.length) {
    L.push('no bookmarks, and headings cannot be read from a scan\'s OCR layer.');
    rows.push(o.toc_pages
      ? `- the OCR layer suggests the table of contents is on PDF page(s) ${o.toc_pages}: render them (\`build.js render … --pages ${o.toc_pages}\`) and read the images to map the chapters`
      : '- render the first 10–15 pages (`build.js render … --pages 1-15`) and find the table of contents in the images');
  } else if (o.guess === 'slides') {
    // Beamer bookmarks are only the \section level: interleave them with the
    // frame titles, which are what a unit is designed from.
    const bySection = new Map();
    for (const b of o.bookmarks) if (b.page) bySection.set(b.page, [...(bySection.get(b.page) || []), b.title]);
    L.push(`one line per slide (detected title, else first line; overlays collapsed)${o.bookmarks.length ? ', sections from the bookmarks' : ''}:`);
    let prev = null;
    for (const p of o.per_page) {
      for (const sec of bySection.get(p.page) || []) rows.push(`§ ${sec}`);
      const t = (p.headings[0] || p.first_line || '[no text]').slice(0, 80);
      if (t === prev) continue;
      rows.push(`- p.${p.page} ${t}`);
      prev = t;
    }
  } else if (o.bookmarks.length) {
    L.push(`bookmarks (${o.bookmarks.length}):`);
    rows = o.bookmarks.map((b) => `${'  '.repeat(b.level - 1)}- p.${b.page ?? '?'} ${b.title}`);
  } else {
    L.push('no bookmarks; detected headings (larger font than the body):');
    for (const p of o.per_page) for (const h of p.headings) rows.push(`- p.${p.page} ${h.slice(0, 90)}`);
    if (!rows.length) rows.push(o.toc_pages ? `- none detected: read the TOC pages (${o.toc_pages}) instead` : '- none detected: read the first pages to find the table of contents');
  }
  if (rows.length > maxLines) {
    const keep = Math.floor(maxLines / 2);
    rows = [...rows.slice(0, keep), `  … ${rows.length - 2 * keep} more lines in the JSON …`, ...rows.slice(-keep)];
  }
  L.push(...rows);
  return L.join('\n');
}

module.exports = { outline, summary };
