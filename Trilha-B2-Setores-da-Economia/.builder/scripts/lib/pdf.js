'use strict';
// Reading a PDF's own structure with pdf.js: page count, page size, the text
// layer as lines (with font size, for spotting headings), and the bookmarks.
// No rendering, no OCR, no tokens.
const fs = require('fs');
const path = require('path');
const { pdfjs, MODULES } = require('./deps');

// TeX fonts in the Cork (T1) encoding keep the ligatures in slots 0x1B–0x1F;
// when the PDF has no Unicode map for them, pdf.js returns those control
// characters ("e\x1Cciente"). They are never legitimate text, so map them back
// (and spell out the Unicode ligature glyphs while at it).
const LIG = { '\x1B': 'ff', '\x1C': 'fi', '\x1D': 'fl', '\x1E': 'ffi', '\x1F': 'ffl', '\uFB00': 'ff', '\uFB01': 'fi', '\uFB02': 'fl', '\uFB03': 'ffi', '\uFB04': 'ffl' };
const repair = (t) => t.replace(/[\x1B-\x1F\uFB00-\uFB04]/g, (c) => LIG[c]);

// pdf.js sizes decoded images by probing OffscreenCanvas, which Node lacks;
// without it every scan over 2048 px is decoded at half resolution or less.
// A probe stub that always "succeeds" keeps scans at their native resolution.
// pdf.js never draws with it here (isOffscreenCanvasSupported: false).
if (typeof globalThis.OffscreenCanvas === 'undefined') {
  globalThis.OffscreenCanvas = class {
    constructor(w, h) { this.width = w; this.height = h; }
    getContext() { return { fillRect() {}, getImageData() { return { data: [0, 0, 0, 255] }; } }; }
  };
}

async function open(file) {
  const lib = await pdfjs();
  const data = new Uint8Array(fs.readFileSync(file));
  // pdf.js requires a trailing '/', and on Windows path.sep is '\\'. Forward slashes work with fs on every OS.
  const wasmUrl = path.join(MODULES, 'pdfjs-dist', 'wasm').split(path.sep).join('/') + '/';
  const task = lib.getDocument({ data, isEvalSupported: false, isOffscreenCanvasSupported: false, disableFontFace: true, useSystemFonts: false, verbosity: 0, wasmUrl });
  const doc = await task.promise;
  return doc;
}

// Text items → lines, top to bottom. pdf.js gives positioned fragments; a new
// line starts when the baseline moves by more than half the font size.
async function pageLines(doc, n) {
  const page = await doc.getPage(n);
  const [x0, y0, x1, y1] = page.view;
  const tc = await page.getTextContent();
  const items = tc.items
    .filter((it) => typeof it.str === 'string' && it.str.length)
    .map((it) => {
      const [a, b, , d, e, f] = it.transform;
      const size = Math.hypot(a, b) || Math.abs(d) || 0;
      return { str: it.str, x: e, y: f, size, w: it.width || 0, eol: !!it.hasEOL };
    });
  items.sort((p, q) => (Math.abs(q.y - p.y) > Math.max(p.size, q.size) * 0.5 ? q.y - p.y : p.x - q.x));
  const lines = [];
  let cur = null;
  for (const it of items) {
    if (!cur || Math.abs(cur.y - it.y) > Math.max(cur.size, it.size, 1) * 0.5) {
      cur = { y: it.y, size: it.size, parts: [], lastX: it.x };
      lines.push(cur);
    } else if (it.x - cur.lastX > it.size * 0.25 && !/\s$/.test(cur.parts[cur.parts.length - 1] || '')) {
      cur.parts.push(' ');
    }
    cur.parts.push(it.str);
    cur.lastX = it.x + it.w;
    cur.size = Math.max(cur.size, it.size);
  }
  page.cleanup();
  return {
    width: x1 - x0,
    height: y1 - y0,
    top: y1,
    bottom: y0,
    lines: lines
      .map((l) => ({ text: repair(l.parts.join('')).replace(/\s+/g, ' ').trim(), size: Math.round(l.size * 10) / 10, y: l.y }))
      .filter((l) => l.text),
  };
}

// Bookmarks flattened to {level, title, page}. Destinations can be named or
// explicit; either way they resolve to a page reference.
async function outline(doc) {
  let tree;
  try { tree = await doc.getOutline(); } catch { return []; }
  if (!tree) return [];
  const out = [];
  async function walk(items, level) {
    for (const it of items) {
      let page = null;
      try {
        let dest = it.dest;
        if (typeof dest === 'string') dest = await doc.getDestination(dest);
        if (Array.isArray(dest) && dest[0] != null) {
          page = typeof dest[0] === 'number' ? dest[0] + 1 : (await doc.getPageIndex(dest[0])) + 1;
        }
      } catch { /* unresolved destination: keep the title */ }
      out.push({ level, title: repair(String(it.title || '')).replace(/\s+/g, ' ').trim(), page });
      if (it.items && it.items.length) await walk(it.items, level + 1);
    }
  }
  await walk(tree, 1);
  return out;
}

// Images painted on a page, with where they land. A scanned page is one
// image covering (nearly) the whole page; whatever text layer it has is an
// OCR laid on top, often of poor quality, and must not be trusted as text.
async function images(doc, n) {
  const lib = await pdfjs();
  const OPS = lib.OPS;
  const page = await doc.getPage(n);
  const [x0, y0, x1, y1] = page.view;
  const pageArea = (x1 - x0) * (y1 - y0);
  const ops = await page.getOperatorList();
  const mul = (m, t) => [m[0] * t[0] + m[2] * t[1], m[1] * t[0] + m[3] * t[1], m[0] * t[2] + m[2] * t[3], m[1] * t[2] + m[3] * t[3], m[0] * t[4] + m[2] * t[5] + m[4], m[1] * t[4] + m[3] * t[5] + m[5]];
  let ctm = [1, 0, 0, 1, 0, 0];
  const stack = [];
  const out = [];
  for (let i = 0; i < ops.fnArray.length; i++) {
    const f = ops.fnArray[i];
    const a = ops.argsArray[i];
    if (f === OPS.save) stack.push(ctm);
    else if (f === OPS.restore) ctm = stack.pop() || ctm;
    else if (f === OPS.transform) ctm = mul(ctm, a);
    else if (f === OPS.paintImageXObject || f === OPS.paintInlineImageXObject) {
      const area = Math.abs(ctm[0] * ctm[3] - ctm[1] * ctm[2]);
      out.push({ name: typeof a[0] === 'string' ? a[0] : null, ctm: [...ctm], coverage: Math.min(1, area / pageArea) });
    }
  }
  return { page, view: page.view, images: out };
}

module.exports = { open, pageLines, outline, repair, images };
