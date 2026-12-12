#!/usr/bin/env node
'use strict';
// Builder tools: cheap ways to read the materials, so tokens go to designing
// and writing the course instead of to reading PDFs. Run from the repository
// root. Install once: npm install --prefix .builder/scripts
//
//   outline <pdf>... [--slug s] [--json]        structure of each PDF (bookmarks, headings, TOC pages, page offset,
//                                               text layer): writes .builder/work/outline/<slug>.json, prints a summary
//   text <pdf> --slug s [--pages 1-12,40-88]    text-layer extract into materials/extracted/<slug>.md (pages kept
//         [--replace]                           from earlier runs; visual transcriptions never overwritten)
//         [--trust-ocr]                         (scanned pages are skipped: their OCR layer is not trusted unless --trust-ocr)
//   check <extract.md>... [--cap 6] [--json]    mechanical quality check: flags per page + the visual sample to look at
//   render <pdf> --slug s --pages … [--split auto|none|left|right] [--out dir]
//                                               scanned pages → upright PNGs at scan resolution, spreads cut into
//                                               their two pages (default .builder/work/pages/<slug>/p<N>[-left|-right].png)
//   probe [--selftest] [--json]                 can this machine run the local GPU extractor? ready | installable |
//                                               no-model | unavailable
//   install-extractor --plan                    what installing it would do (show this to the creator, then ask)
//   install-extractor --yes                     install it (only after the creator agreed)
//   local <pdf> --slug s [--pages …] [--chunk 25]   extract with the local model; resumable, run again until done
//   usage [<session.jsonl> | --session id] [--project <dir>] [--list] [--json]
//                                               where a session's tokens went (main agent, subagents, tool calls)
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..', '..');

function parseArgs(argv) {
  const flags = {};
  const pos = [];
  const valued = new Set(['slug', 'pages', 'cap', 'session', 'project', 'chunk', 'top', 'split', 'out']);
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith('--')) {
      const k = a.slice(2);
      if (valued.has(k)) flags[k] = argv[++i];
      else flags[k] = true;
    } else pos.push(a);
  }
  return { flags, pos };
}

const rel = (f) => path.relative(ROOT, path.resolve(f)).split(path.sep).join('/');
const slugOf = (f) => path.basename(f).replace(/\.pdf$/i, '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

function fail(msg) {
  process.stderr.write(`error: ${msg}\n`);
  process.exit(1);
}

async function cmdOutline(pos, flags) {
  if (!pos.length) fail('usage: outline <pdf>... [--slug s]');
  if (flags.slug && pos.length > 1) fail('--slug works with one file at a time');
  const O = require('./lib/outline');
  const dir = path.join(ROOT, '.builder', 'work', 'outline');
  fs.mkdirSync(dir, { recursive: true });
  const out = [];
  for (const f of pos) {
    const slug = flags.slug || slugOf(f);
    const o = await O.outline(f, { slug });
    o.file = rel(f);
    fs.writeFileSync(path.join(dir, `${slug}.json`), JSON.stringify(o, null, 1) + '\n');
    out.push(flags.json ? JSON.stringify({ ...o, per_page: undefined }) : O.summary(o));
  }
  console.log(out.join('\n\n'));
}

async function cmdText(pos, flags) {
  const [f] = pos;
  if (!f || !flags.slug) fail('usage: text <pdf> --slug s [--pages 1-12,40-88] [--replace]');
  const out = path.join(ROOT, 'materials', 'extracted', `${flags.slug}.md`);
  const r = await require('./lib/textlayer').extract(f, out, { slug: flags.slug, source: rel(f), ranges: flags.pages, replace: !!flags.replace, trustOcr: !!flags['trust-ocr'] });
  console.log(`ok: ${rel(out)} — pages ${r.extracted} of ${r.total} (text layer)${r.scanned.length ? `; ${r.scanned.length} scanned page(s) left as placeholders (${r.scannedRanges}): local extractor or transcriber` : ''}. Next: node .builder/scripts/build.js check ${rel(out)}`);
}

async function cmdRender(pos, flags) {
  const [f] = pos;
  if (!f || !flags.slug || !flags.pages) fail('usage: render <pdf> --slug s --pages 1-3,22 [--split auto|none|left|right] [--out dir]');
  const split = flags.split || 'auto';
  if (!['auto', 'none', 'left', 'right'].includes(split)) fail('--split is auto, none, left or right');
  const { open } = require('./lib/pdf');
  const { render } = require('./lib/scan');
  const R = require('./lib/ranges');
  const doc = await open(f);
  const ranges = R.parse(flags.pages, doc.numPages);
  const outDir = flags.out ? path.resolve(flags.out) : path.join(ROOT, '.builder', 'work', 'pages', flags.slug);
  for (const n of R.pages(ranges)) {
    try {
      const files = await render(doc, n, outDir, { split });
      for (const x of files) console.log(`p.${n}${x.half ? ` ${x.half}` : ''}: ${rel(x.file)} (${x.w}×${x.h})${x.half ? ` cut at ${x.gutter_at}% (${x.gutter_by})` : ''}${x.gutter_confident === false ? ' — gutter not found, cut at the middle: check it' : ''}`);
    } catch (e) { console.log(`p.${n}: ${e.message}`); }
  }
  await doc.destroy();
}

function cmdCheck(pos, flags) {
  if (!pos.length) fail('usage: check <extract.md>... [--cap 6]');
  const C = require('./lib/check');
  const res = pos.map((f) => C.check(f, { cap: Number(flags.cap) || 6 }));
  console.log(flags.json ? JSON.stringify(res, null, 1) : res.map((r) => C.report(r)).join('\n\n'));
}

function cmdProbe(flags) {
  const r = require('./lib/probe').probe({ selftest: !!flags.selftest });
  if (flags.json) { console.log(JSON.stringify(r, null, 1)); return; }
  console.log(`local extractor: ${r.state} — ${r.reason}`);
  for (const n of r.notes || []) console.log(`note: ${n}`);
  const next = {
    ready: 'use `local` for the selected pages.',
    installable: 'show the creator `install-extractor --plan` and ask ONCE whether to install; record the answer in plan.json (decisions.extraction).',
    'no-model': 'fall back (text layer + limited vision); mention it to the creator in one line.',
    unavailable: 'fall back (text layer + limited vision) without asking.',
  }[r.state];
  console.log(`next: ${next}`);
}

function cmdInstall(flags) {
  const L = require('./lib/local');
  if (flags.plan || !flags.yes) {
    const p = L.installPlan();
    if (flags.json) { console.log(JSON.stringify(p, null, 1)); return; }
    if (!p.possible) { console.log(`not installable here: ${p.probe.reason}`); return; }
    if (p.nothing_to_do) { console.log('already installed and ready.'); return; }
    console.log(`Install the local extractor (${p.model}) in ${p.where} — about ${p.approx_download_gb} GB to download, shared by every course on this machine.`);
    for (const s of p.steps) console.log(`  - ${s}`);
    for (const r of p.risks) console.log(`  risk: ${r}`);
    if (!flags.yes) console.log('\nOnly after the creator agrees: node .builder/scripts/build.js install-extractor --yes');
    return;
  }
  console.log(L.install());
}

async function cmdLocal(pos, flags) {
  const [f] = pos;
  if (!f || !flags.slug) fail('usage: local <pdf> --slug s [--pages …] [--chunk 25] [--replace]');
  const out = path.join(ROOT, 'materials', 'extracted', `${flags.slug}.md`);
  const r = await require('./lib/local').extract(f, out, { slug: flags.slug, source: rel(f), ranges: flags.pages, chunk: Number(flags.chunk) || 25, replace: !!flags.replace });
  console.log(r.done ? `ok: ${rel(out)} — pages ${r.extracted} of ${r.total} (local model). Next: check it.` : r.message);
}

function cmdUsage(pos, flags) {
  const U = require('./lib/usage');
  const { dir } = U.projectDirFor(flags.project || ROOT);
  if (flags.list) {
    const s = U.listSessions(dir);
    if (!s.length) fail(`no sessions in ${dir}`);
    for (const x of s.slice(0, 20)) console.log(`${new Date(x.mtime).toISOString()}  ${(x.bytes / 1e6).toFixed(1)} MB  ${x.id}`);
    return;
  }
  let file = pos[0];
  if (!file && flags.session) file = path.join(dir, `${flags.session}.jsonl`);
  if (!file) {
    const s = U.listSessions(dir);
    if (!s.length) fail(`no session logs in ${dir} (pass a .jsonl path, or --project <the folder the build ran in>)`);
    file = s[0].file;
  }
  if (!fs.existsSync(file)) fail(`no such log: ${file}`);
  const res = U.analyze(file);
  console.log(flags.json ? JSON.stringify(res, null, 1) : U.report(res, { top: Number(flags.top) || 15 }));
}

const [cmd, ...rest] = process.argv.slice(2);
const { flags, pos } = parseArgs(rest);
const table = {
  outline: () => cmdOutline(pos, flags),
  text: () => cmdText(pos, flags),
  render: () => cmdRender(pos, flags),
  check: () => cmdCheck(pos, flags),
  probe: () => cmdProbe(flags),
  'install-extractor': () => cmdInstall(flags),
  local: () => cmdLocal(pos, flags),
  usage: () => cmdUsage(pos, flags),
};
if (!cmd || !table[cmd]) {
  const head = fs.readFileSync(__filename, 'utf8').split('\n').filter((l) => l.startsWith('//')).map((l) => l.slice(3)).join('\n');
  process.stdout.write(head + '\n');
  process.exit(cmd ? 1 : 0);
}
Promise.resolve().then(() => table[cmd]()).catch((e) => fail(e.message));
