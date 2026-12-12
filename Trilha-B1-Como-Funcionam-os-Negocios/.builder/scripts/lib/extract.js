'use strict';
// Writing materials/extracted/<slug>.md in the ingestion contract: front
// matter, then one "## Page N" per extracted page. Shared by every route (text
// layer, local extractor) so the shape never drifts.
const fs = require('fs');
const path = require('path');
const R = require('./ranges');

function frontMatter(o) {
  const lines = ['---'];
  for (const [k, v] of Object.entries(o)) if (v != null) lines.push(`${k}: ${v}`);
  lines.push('---', '');
  return lines.join('\n');
}

// pages: Map(pageNumber → text). Pages listed in ranges but missing from the
// map get the image-only note, so every extracted page has its anchor.
function write(out, { slug, source, total, ranges, extractedWith, quality = 'unchecked', pages }) {
  const parts = [frontMatter({
    slug,
    source,
    pages: total,
    extracted_pages: R.count(ranges) === total ? 'all' : R.format(ranges),
    extracted_with: extractedWith,
    quality,
  })];
  for (const n of R.pages(ranges)) {
    const t = (pages.get(n) || '').trim();
    parts.push(`## Page ${n}\n\n${t || '[no text — image only, or the extractor returned nothing; read the original page]'}\n`);
  }
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, parts.join('\n'));
}

// Parse an extract back: front matter + pages. Used by check and by merges
// (extending an extract with new ranges keeps the pages already there,
// including ones transcribed from the page image).
function read(file) {
  const raw = fs.readFileSync(file, 'utf8');
  const fm = {};
  let body = raw;
  const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n/.exec(raw);
  if (m) {
    for (const line of m[1].split(/\r?\n/)) {
      const kv = /^([A-Za-z_]+):\s*(.*)$/.exec(line);
      if (kv) fm[kv[1]] = kv[2];
    }
    body = raw.slice(m[0].length);
  }
  const pages = new Map();
  const re = /^## Page (\d+)\s*$/gm;
  const heads = [...body.matchAll(re)];
  heads.forEach((h, i) => {
    const start = h.index + h[0].length;
    const end = i + 1 < heads.length ? heads[i + 1].index : body.length;
    pages.set(Number(h[1]), body.slice(start, end).trim());
  });
  return { fm, pages };
}

module.exports = { write, read };
