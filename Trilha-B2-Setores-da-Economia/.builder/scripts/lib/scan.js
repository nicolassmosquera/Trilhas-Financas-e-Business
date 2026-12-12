'use strict';
// Scanned pages: telling them apart from born-digital ones, and getting a
// clean image of each printed page out of them — upright, at the scan's own
// resolution, a two-page spread cut at the gutter into its two pages — so a
// model (local or Claude) reads one page at full resolution, not a spread
// squeezed to half. Born-digital pages are not rendered here: a reader opens
// those in the PDF directly (or the local runner renders them).
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');
const { images } = require('./pdf');

const SCAN_COVERAGE = 0.8;

// Where an image placed with this CTM lands, in PDF user space.
function bbox(ctm) {
  const pts = [[0, 0], [1, 0], [0, 1], [1, 1]].map(([u, v]) => [ctm[0] * u + ctm[2] * v + ctm[4], ctm[1] * u + ctm[3] * v + ctm[5]]);
  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  return { x0: Math.min(...xs), y0: Math.min(...ys), x1: Math.max(...xs), y1: Math.max(...ys) };
}

// Per page: is it a scan, and does it look like a two-page spread (a
// landscape scan about twice as wide as a printed page is tall… wide)?
async function classify(doc, n) {
  const { page, images: imgs } = await images(doc, n);
  page.cleanup();
  const big = imgs.filter((i) => i.coverage >= SCAN_COVERAGE).sort((a, b) => b.coverage - a.coverage)[0];
  if (!big) return { scanned: false, coverage: Math.round(Math.max(0, ...imgs.map((i) => i.coverage)) * 100) / 100, spread: false };
  const b = bbox(big.ctm);
  const aspect = (b.x1 - b.x0) / (b.y1 - b.y0);
  return { scanned: true, coverage: Math.round(big.coverage * 100) / 100, spread: aspect >= 1.2 && aspect <= 1.8, aspect: Math.round(aspect * 100) / 100 };
}

// --- raster ------------------------------------------------------------------

function toGray(obj) {
  const { width: w, height: h, kind, data } = obj;
  const g = new Uint8Array(w * h);
  if (kind === 1) { // 1 bit per pixel, rows padded to bytes
    const stride = (w + 7) >> 3;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) g[y * w + x] = (data[y * stride + (x >> 3)] >> (7 - (x & 7))) & 1 ? 255 : 0;
  } else {
    const c = kind === 2 ? 3 : 4;
    for (let i = 0, j = 0; i < w * h; i++, j += c) g[i] = (data[j] * 299 + data[j + 1] * 587 + data[j + 2] * 114) / 1000;
  }
  return { w, h, g };
}

// Paint the image as the PDF places it (rotation and the producer's own
// deskew included) onto an upright raster at the image's native resolution.
function place(img, ctm) {
  const b = bbox(ctm);
  const scale = img.w / Math.hypot(ctm[0], ctm[1]); // image pixels per point along its own x axis
  const W = Math.max(1, Math.round((b.x1 - b.x0) * scale));
  const H = Math.max(1, Math.round((b.y1 - b.y0) * scale));
  const out = new Uint8Array(W * H).fill(255);
  const det = ctm[0] * ctm[3] - ctm[1] * ctm[2];
  const inv = [ctm[3] / det, -ctm[1] / det, -ctm[2] / det, ctm[0] / det];
  for (let Y = 0; Y < H; Y++) {
    const py = b.y1 - (Y + 0.5) / scale; // PDF y grows upwards
    for (let X = 0; X < W; X++) {
      const px = b.x0 + (X + 0.5) / scale;
      const dx = px - ctm[4];
      const dy = py - ctm[5];
      const u = inv[0] * dx + inv[2] * dy;
      const v = inv[1] * dx + inv[3] * dy;
      if (u < 0 || u >= 1 || v < 0 || v >= 1) continue;
      const sx = Math.floor(u * img.w);
      const sy = Math.floor((1 - v) * img.h); // image row 0 is the top (v = 1)
      out[Y * W + X] = img.g[sy * img.w + sx];
    }
  }
  return { w: W, h: H, g: out };
}

// The gutter. Columns are profiled for ink in the middle band. The cut must
// fall between the left page's text block and the right page's (the nearest
// wide inked runs on each side of the middle). Inside that zone, a narrow
// inked strip with blank columns on both sides is the fold (a line or the
// binding shadow) — though a column of page numbers next to the gutter looks
// the same, so the strip nearest the middle wins; with no strip, the middle
// of the widest blank run in the zone.
function gutter(r) {
  const lo = Math.floor(r.w * 0.3);
  const hi = Math.ceil(r.w * 0.7);
  const y0 = Math.floor(r.h * 0.05);
  const y1 = Math.ceil(r.h * 0.95);
  const mid = Math.round(r.w / 2) - lo; // in band coordinates
  const frac = [];
  for (let x = lo; x < hi; x++) {
    let ink = 0;
    for (let y = y0; y < y1; y++) if (r.g[y * r.w + x] < 140) ink++;
    frac.push(ink / (y1 - y0));
  }
  // Text columns are not solid ink: a column can slip between two letters.
  // A small moving maximum closes those gaps so a text block is one run.
  const k = Math.max(2, Math.round(r.w * 0.004));
  const raw = frac.slice();
  for (let i = 0; i < frac.length; i++) {
    let m = 0;
    for (let j = Math.max(0, i - k); j <= Math.min(raw.length - 1, i + k); j++) m = Math.max(m, raw[j]);
    frac[i] = m;
  }
  const BLANK = 0.015;
  const runs = [];
  let start = 0;
  for (let i = 1; i <= frac.length; i++) {
    if (i === frac.length || (frac[i] > BLANK) !== (frac[start] > BLANK)) {
      runs.push({ a: start, b: i - 1, len: i - start, ink: frac[start] > BLANK });
      start = i;
    }
  }
  const textMin = r.w * 0.06; // a page's text block is far wider than this
  const stripMax = r.w * 0.06; // a fold line or shadow, widened by the smoothing
  if (process.env.GUTTER_DEBUG) process.stderr.write(runs.map((x) => `${x.ink ? 'I' : '_'}${((lo + x.a) / r.w * 100).toFixed(1)}-${((lo + x.b) / r.w * 100).toFixed(1)}`).join(' ') + '\n');
  const leftText = runs.filter((x) => x.ink && x.len > textMin && x.b < mid).pop();
  const rightText = runs.find((x) => x.ink && x.len > textMin && x.a > mid);
  const zA = leftText ? leftText.b + 1 : 0;
  const zB = rightText ? rightText.a - 1 : frac.length - 1;
  const inZone = runs.filter((x) => x.a >= zA && x.b <= zB);
  const strips = inZone.filter((x, i, arr) => x.ink && x.len <= stripMax && arr[i - 1] && !arr[i - 1].ink && arr[i + 1] && !arr[i + 1].ink);
  const center = (x) => Math.floor((x.a + x.b) / 2);
  if (strips.length) {
    strips.sort((p, q) => Math.abs(center(p) - mid) - Math.abs(center(q) - mid));
    if (Math.abs(center(strips[0]) - mid) <= r.w * 0.08) return { x: lo + center(strips[0]), confident: true, by: 'fold' };
  }
  const blanks = inZone.filter((x) => !x.ink).sort((p, q) => q.len - p.len);
  if (blanks.length && blanks[0].len >= r.w * 0.005) return { x: lo + center(blanks[0]), confident: true, by: 'blank' };
  return { x: Math.round(r.w / 2), confident: false, by: 'middle' };
}

function crop(r, x0, x1) {
  const w = x1 - x0;
  const g = new Uint8Array(w * r.h);
  for (let y = 0; y < r.h; y++) g.set(r.g.subarray(y * r.w + x0, y * r.w + x1), y * w);
  return { w, h: r.h, g };
}

// Minimal 8-bit grayscale PNG writer (zlib is in Node; nothing to install).
function png(r) {
  const crcTable = new Int32Array(256).map((_, n) => {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    return c;
  });
  const crc = (buf) => {
    let c = -1;
    for (const b of buf) c = crcTable[(c ^ b) & 0xff] ^ (c >>> 8);
    return (c ^ -1) >>> 0;
  };
  const chunk = (type, data) => {
    const len = Buffer.alloc(4);
    len.writeUInt32BE(data.length);
    const td = Buffer.concat([Buffer.from(type, 'ascii'), data]);
    const c = Buffer.alloc(4);
    c.writeUInt32BE(crc(td));
    return Buffer.concat([len, td, c]);
  };
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(r.w, 0);
  ihdr.writeUInt32BE(r.h, 4);
  ihdr[8] = 8; ihdr[9] = 0; ihdr[10] = 0; ihdr[11] = 0; ihdr[12] = 0;
  const raw = Buffer.alloc((r.w + 1) * r.h);
  for (let y = 0; y < r.h; y++) {
    raw[y * (r.w + 1)] = 0;
    Buffer.from(r.g.buffer, r.g.byteOffset + y * r.w, r.w).copy(raw, y * (r.w + 1) + 1);
  }
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr), chunk('IDAT', zlib.deflateSync(raw, { level: 9 })), chunk('IEND', Buffer.alloc(0))]);
}

// Render scanned page n: returns the files written. split: 'auto' (cut
// spreads at the gutter), 'none', 'left' or 'right' (only that half).
async function render(doc, n, outDir, { split = 'auto', prefix = 'p' } = {}) {
  const { page, images: imgs } = await images(doc, n);
  const big = imgs.filter((i) => i.coverage >= SCAN_COVERAGE).sort((a, b) => b.coverage - a.coverage)[0];
  if (!big || !big.name) {
    page.cleanup();
    throw new Error(`page ${n} is not a scanned page (no full-page image): Read the PDF itself with pages: "${n}"`);
  }
  const obj = await new Promise((res) => page.objs.get(big.name, res));
  page.cleanup();
  if (!obj || !obj.data) throw new Error(`page ${n}: pdf.js could not decode the scan image`);
  const r = place(toGray(obj), big.ctm);
  fs.mkdirSync(outDir, { recursive: true });
  const files = [];
  const b = bbox(big.ctm);
  const isSpread = (b.x1 - b.x0) / (b.y1 - b.y0) >= 1.2;
  if (split === 'none' || !isSpread) {
    const f = path.join(outDir, `${prefix}${n}.png`);
    fs.writeFileSync(f, png(r));
    files.push({ file: f, half: null, w: r.w, h: r.h });
  } else {
    const gx = gutter(r);
    for (const [half, x0, x1] of [['left', 0, gx.x], ['right', gx.x, r.w]]) {
      if (split !== 'auto' && split !== half) continue;
      const c = crop(r, x0, x1);
      const f = path.join(outDir, `${prefix}${n}-${half}.png`);
      fs.writeFileSync(f, png(c));
      files.push({ file: f, half, w: c.w, h: c.h, gutter_confident: gx.confident, gutter_at: Math.round((gx.x / r.w) * 1000) / 10, gutter_by: gx.by });
    }
  }
  return files;
}

module.exports = { classify, render, SCAN_COVERAGE };
