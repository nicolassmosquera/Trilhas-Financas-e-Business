'use strict';
// Route "text layer": the PDF's own text, page by page, through pdf.js. Free
// and instant, good for prose; mathematics comes out flattened (that is what
// `check` is for). Existing pages of the extract are kept unless --replace.
const fs = require('fs');
const { open, pageLines } = require('./pdf');
const R = require('./ranges');
const X = require('./extract');
const { classify } = require('./scan');

const SCANNED_NOTE = '[scanned page — its text layer is an OCR and is not used; needs the local extractor or a transcription from the page image]';

async function extract(file, out, { slug, source, ranges: spec, replace = false, trustOcr = false } = {}) {
  const doc = await open(file);
  const total = doc.numPages;
  const ranges = R.parse(spec || 'all', total);
  const pages = new Map();
  let keptFrom = [];
  let previousRoute = null;
  if (!replace && fs.existsSync(out)) {
    const old = X.read(out);
    previousRoute = old.fm.extracted_with || null;
    for (const [n, t] of old.pages) pages.set(n, t);
    keptFrom = [...old.pages.keys()].map((n) => [n, n]);
  }
  const scanned = [];
  for (const n of R.pages(ranges)) {
    const prev = pages.get(n);
    if (prev && /<!-- transcribed from page image -->/.test(prev)) continue; // never overwrite a visual transcription
    if (!trustOcr && (await classify(doc, n)).scanned) {
      scanned.push(n);
      if (!prev) pages.set(n, SCANNED_NOTE);
      continue;
    }
    const p = await pageLines(doc, n);
    pages.set(n, p.lines.map((l) => l.text).join('\n'));
  }
  await doc.destroy();
  const all = R.normalize([...ranges, ...keptFrom]);
  X.write(out, {
    slug,
    source,
    total,
    ranges: all,
    extractedWith: previousRoute && !/^pdf\.js text layer/.test(previousRoute)
      ? `${previousRoute}; pdf.js text layer for pages ${R.format(ranges)}`
      : 'pdf.js text layer (.builder/scripts)',
    pages,
  });
  return { total, extracted: R.format(all), scanned, scannedRanges: R.format(R.normalize(scanned.map((x) => [x, x]))) };
}

module.exports = { extract };
