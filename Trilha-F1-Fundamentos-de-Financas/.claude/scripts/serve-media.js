'use strict';
// Local static server for the lesson animations (media/). The desktop app's
// browser pane starts it through .claude/launch.json ("course-media"); the
// tutor then opens http://localhost:8765/lesson-<id>/#<animation>.
//
// Pages must be served over HTTP, not file:// (the browser blocks fetching
// visuals.json from file://). Local only (127.0.0.1), read-only, no cache (an
// edited animation shows up on reload). Range requests are honored for video.
const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..', '..', 'media');
const PORT = Number(process.argv[2] || process.env.PORT || 8765);
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8',
  '.mp4': 'video/mp4', '.webm': 'video/webm', '.png': 'image/png', '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml', '.webp': 'image/webp', '.woff2': 'font/woff2',
};

function listing(res) {
  let lessons = [];
  try { lessons = fs.readdirSync(ROOT).filter((d) => d.startsWith('lesson-') && fs.existsSync(path.join(ROOT, d, 'index.html'))); } catch { /* no media */ }
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(`<!doctype html><meta charset="utf-8"><title>Animations</title><body style="background:#000;color:#eee;font:16px system-ui;padding:24px">`
    + (lessons.length ? lessons.map((d) => `<p><a style="color:#f5b971" href="/${d}/">${d}</a></p>`).join('') : '<p>No animations yet.</p>'));
}

// /_progress/<unit> → the milestones done in that unit, so a lesson page can
// unlock the animations the learner has already reached. Read-only.
const STATE = path.resolve(__dirname, '..', '..', 'course', 'state.json');
function progress(res, unit) {
  let out = { course: null, status: null, milestones: [] };
  try {
    const st = JSON.parse(fs.readFileSync(STATE, 'utf8'));
    const l = (st.lessons || {})[unit] || {};
    out = { course: st.created_at || null, status: l.status || null, milestones: Object.keys(l.milestones || {}) };
  } catch { /* no state yet */ }
  res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(JSON.stringify(out));
}

http.createServer((req, res) => {
  let p;
  try { p = decodeURIComponent(new URL(req.url, 'http://localhost').pathname); } catch { res.writeHead(400); res.end(); return; }
  if (p.startsWith('/_progress/')) { progress(res, p.slice('/_progress/'.length)); return; }
  if (p === '/' && !fs.existsSync(path.join(ROOT, 'index.html'))) { listing(res); return; }
  if (p.endsWith('/')) p += 'index.html';
  const file = path.join(ROOT, path.normalize(p));
  if (file !== ROOT && !file.startsWith(ROOT + path.sep)) { res.writeHead(403); res.end(); return; }

  fs.stat(file, (e, st) => {
    if (!e && st.isDirectory()) { res.writeHead(301, { Location: p + '/' }); res.end(); return; }
    if (e || !st.isFile()) { res.writeHead(404, { 'Content-Type': 'text/plain' }); res.end('not found'); return; }
    const headers = {
      'Content-Type': TYPES[path.extname(file).toLowerCase()] || 'application/octet-stream',
      'Cache-Control': 'no-store',
      'Accept-Ranges': 'bytes',
    };
    const m = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range || '');
    if (m && (m[1] || m[2])) {
      const start = m[1] ? Number(m[1]) : Math.max(0, st.size - Number(m[2]));
      const end = m[1] && m[2] ? Math.min(Number(m[2]), st.size - 1) : st.size - 1;
      if (start > end || start >= st.size) { res.writeHead(416, { 'Content-Range': `bytes */${st.size}` }); res.end(); return; }
      res.writeHead(206, { ...headers, 'Content-Range': `bytes ${start}-${end}/${st.size}`, 'Content-Length': end - start + 1 });
      fs.createReadStream(file, { start, end }).pipe(res);
      return;
    }
    res.writeHead(200, { ...headers, 'Content-Length': st.size });
    if (req.method === 'HEAD') { res.end(); return; }
    fs.createReadStream(file).pipe(res);
  });
}).listen(PORT, '127.0.0.1', () => console.log(`course media on http://localhost:${PORT}/`));
