'use strict';
// The builder scripts' two dependencies live in .builder/scripts/node_modules,
// so the classroom (the engine in .claude/scripts) stays dependency-free.
// A missing install is reported with the one command that fixes it.
const fs = require('fs');
const path = require('path');

const SCRIPTS = path.resolve(__dirname, '..');
// Only this folder's own install counts: a global or parent copy of pdf.js
// may be another major version with another API.
const MODULES = path.join(SCRIPTS, 'node_modules');
const HINT = 'run once, from the repository root: npm install --prefix .builder/scripts';

function req(name) {
  const dir = path.join(MODULES, name);
  if (!fs.existsSync(path.join(dir, 'package.json'))) throw new Error(`the builder scripts need "${name}": ${HINT}`);
  return require(dir);
}

let pdfjsPromise = null;
function pdfjs() {
  if (!pdfjsPromise) {
    const entry = path.join(MODULES, 'pdfjs-dist', 'legacy', 'build', 'pdf.mjs');
    if (!fs.existsSync(entry)) return Promise.reject(new Error(`the builder scripts need "pdfjs-dist": ${HINT}`));
    pdfjsPromise = import(require('url').pathToFileURL(entry).href);
  }
  return pdfjsPromise;
}

module.exports = { req, pdfjs, HINT, MODULES };
