'use strict';
const fs = require('fs');
const path = require('path');

const now = () => new Date().toISOString();

// Missing file → fallback (when given). A file that exists but does not parse
// is an error worth seeing: silently replacing it would erase progress.
function readJSON(file, fallback) {
  let raw;
  try {
    raw = fs.readFileSync(file, 'utf8');
  } catch (err) {
    if (err.code === 'ENOENT' && fallback !== undefined) return fallback;
    throw err;
  }
  try {
    return JSON.parse(raw);
  } catch (err) {
    throw new Error(`${path.relative(process.cwd(), file)} is not valid JSON (${err.message})`);
  }
}

// Write to a sibling temp file, then rename: a crash mid-write never leaves a
// half-written state.json behind.
function writeJSON(file, data) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const tmp = `${file}.${process.pid}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(data, null, 2) + '\n');
  fs.renameSync(tmp, file);
}

function readText(file, fallback = null) {
  try { return fs.readFileSync(file, 'utf8'); } catch { return fallback; }
}

// Hooks receive their input as JSON on stdin. Never hang if it does not come.
function readStdin() {
  return new Promise((resolve) => {
    if (process.stdin.isTTY) return resolve({});
    let data = '';
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      try { resolve(JSON.parse(data || '{}')); } catch { resolve({}); }
    };
    process.stdin.setEncoding('utf8');
    process.stdin.on('data', (c) => { data += c; });
    process.stdin.on('end', finish);
    process.stdin.on('error', finish);
    setTimeout(finish, 3000).unref();
  });
}

module.exports = { now, readJSON, writeJSON, readText, readStdin };
