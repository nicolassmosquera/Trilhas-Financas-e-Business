'use strict';
// Page ranges as people write them: "1-12, 40-88, 95". Always 1-based PDF
// page indices (the file's own pages, never the printed folio).

function parse(spec, max) {
  if (spec == null || String(spec).trim() === '' || spec === 'all') {
    if (!max) throw new Error('"all" pages needs the page count');
    return [[1, max]];
  }
  const out = [];
  for (const part of String(spec).split(',')) {
    const p = part.trim();
    if (!p) continue;
    const m = /^(\d+)\s*(?:[-–]\s*(\d+))?$/.exec(p);
    if (!m) throw new Error(`bad page range "${p}" (use e.g. 1-12,40-88)`);
    const a = Number(m[1]);
    const b = Number(m[2] || m[1]);
    if (a < 1 || b < a) throw new Error(`bad page range "${p}"`);
    if (max && b > max) throw new Error(`page range "${p}" is past the end (${max} pages)`);
    out.push([a, b]);
  }
  return normalize(out);
}

function normalize(list) {
  const s = list.map(([a, b]) => [a, b]).sort((x, y) => x[0] - y[0]);
  const out = [];
  for (const r of s) {
    const last = out[out.length - 1];
    if (last && r[0] <= last[1] + 1) last[1] = Math.max(last[1], r[1]);
    else out.push(r);
  }
  return out;
}

const format = (list) => list.map(([a, b]) => (a === b ? `${a}` : `${a}-${b}`)).join(', ');
const contains = (list, n) => list.some(([a, b]) => n >= a && n <= b);
const pages = (list) => list.flatMap(([a, b]) => Array.from({ length: b - a + 1 }, (_, i) => a + i));
const count = (list) => list.reduce((s, [a, b]) => s + b - a + 1, 0);

module.exports = { parse, normalize, format, contains, pages, count };
