'use strict';
// The optional local GPU extractor: installing it (only after the creator
// said yes) and running it through the runner contract
// (.builder/extractor/runners/README.md).
const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');
const { probe, paths, registry, systemPython, ROOT } = require('./probe');
const R = require('./ranges');
const X = require('./extract');
const { open } = require('./pdf');

// What would be installed, for the builder to show the creator before asking.
function installPlan() {
  const reg = registry();
  const pr = probe();
  if (pr.state === 'unavailable' || pr.state === 'no-model') return { possible: false, probe: pr };
  if (pr.state === 'ready') return { possible: true, nothing_to_do: true, probe: pr };
  const entry = reg.models[reg.chosen];
  const p = paths();
  const steps = [];
  if (pr.missing.some((m) => m.startsWith('python'))) steps.push('Python 3.10+ (system install, done by the creator — the builder only gives the command)');
  if (pr.missing.includes('venv')) steps.push(`create a virtual environment in ${p.venv}`);
  if (pr.missing.includes('torch') || pr.missing.includes('torch-cuda')) steps.push(`PyTorch with CUDA from ${reg.torch.index_url} (~${reg.torch.approx_download_gb} GB)`);
  if ((entry.pip || []).length) steps.push(`model packages: ${entry.pip.join(' ')}`);
  if (pr.missing.includes('weights')) steps.push(`weights for ${reg.chosen} (~${entry.approx_download_gb || '?'} GB) into ${p.weights}`);
  steps.push('a self-test on one page');
  return {
    possible: true,
    model: reg.chosen,
    where: p.dir,
    approx_download_gb: (pr.missing.includes('torch') ? reg.torch.approx_download_gb : 0) + (entry.approx_download_gb || 0),
    steps,
    risks: [
      'RTX 50xx (Blackwell) needs PyTorch built for CUDA 12.8+; an older build installs but cannot use the GPU.',
      process.platform === 'win32' ? 'Some model toolkits are Linux-first; on native Windows the runner uses the transformers backend, and WSL2 is the fallback if that fails.' : null,
      'Shared by every course built on this machine; delete the folder to uninstall.',
    ].filter(Boolean),
    blocked_on_python: pr.missing.some((m) => m.startsWith('python')),
    probe: pr,
  };
}

function step(label, cmd, args, timeout) {
  process.stdout.write(`→ ${label}\n`);
  const r = spawnSync(cmd, args, { stdio: 'inherit', timeout, windowsHide: true });
  if (r.status !== 0) throw new Error(`${label} failed${r.error ? ` (${r.error.code || r.error.message})` : ''}`);
}

// Runs the install. Long downloads: the builder should run it in the
// background (or tell the creator to run it with `!`), since one shell call
// has a time limit.
function install() {
  const plan = installPlan();
  if (!plan.possible) throw new Error(`nothing to install: ${plan.probe.reason}`);
  if (plan.nothing_to_do) return 'already installed and ready';
  if (plan.blocked_on_python) throw new Error('Python 3.10+ is missing: the creator installs it first (see probe notes), then run this again');
  const reg = registry();
  const entry = reg.models[reg.chosen];
  const p = paths();
  fs.mkdirSync(p.dir, { recursive: true });
  if (!fs.existsSync(p.python)) {
    const py = systemPython();
    step('create venv', py.cmd, [...py.pre, '-m', 'venv', p.venv], 300000);
  }
  // Only the steps the probe found missing: a working PyTorch is never
  // reinstalled (that is the multi-GB download).
  const missing = plan.probe.missing;
  if (missing.includes('venv') || missing.includes('torch') || missing.includes('torch-cuda')) {
    step('upgrade pip', p.python, ['-m', 'pip', 'install', '--upgrade', 'pip'], 600000);
    step('install PyTorch (CUDA)', p.python, ['-m', 'pip', 'install', ...(missing.includes('torch-cuda') ? ['--force-reinstall'] : []), ...reg.torch.packages, '--index-url', reg.torch.index_url], 3600000);
  }
  if ((entry.pip || []).length) step('install model packages', p.python, ['-m', 'pip', 'install', ...entry.pip], 1800000);
  const runner = path.join(ROOT, '.builder', 'extractor', 'runners', entry.runner);
  step('download weights', p.python, [runner, '--download'], 3600000);
  step('self-test', p.python, [runner, '--selftest'], 600000);
  fs.writeFileSync(p.config, JSON.stringify({ model: reg.chosen, weights_ok: true, installed_at: new Date().toISOString() }, null, 2) + '\n');
  return `installed ${reg.chosen} in ${p.dir}`;
}

// Extract pages with the local model, resumable: the runner skips pages it
// already wrote in the work folder, so a run cut by a timeout continues on the
// next call. Pages transcribed from the page image are never overwritten.
async function extract(file, out, { slug, source, ranges: spec, chunk = 25, replace = false } = {}) {
  const pr = probe();
  if (pr.state !== 'ready') throw new Error(`local extractor not ready (${pr.state}: ${pr.reason})`);
  const reg = registry();
  const entry = reg.models[reg.chosen];
  const p = paths();
  const doc = await open(file);
  const total = doc.numPages;
  await doc.destroy();
  const ranges = R.parse(spec || 'all', total);
  const work = path.join(ROOT, '.builder', 'work', 'local', slug);
  fs.mkdirSync(work, { recursive: true });
  const todo = R.pages(ranges).filter((n) => !fs.existsSync(path.join(work, `page-${n}.md`)));
  const runner = path.join(ROOT, '.builder', 'extractor', 'runners', entry.runner);
  const batch = todo.slice(0, chunk);
  if (batch.length) {
    // Scanned pages go to the runner as images we cut ourselves (upright,
    // native resolution, spreads split into their two pages); born-digital
    // pages go as PDF pages for the runner to render.
    const { classify, render } = require('./scan');
    const d = await open(file);
    const scanned = [];
    const digital = [];
    for (const n of batch) ((await classify(d, n)).scanned ? scanned : digital).push(n);
    const imgDir = path.join(work, 'images');
    for (const n of scanned) await render(d, n, imgDir);
    await d.destroy();
    const call = (args) => {
      const r = spawnSync(p.python, [runner, ...args, '--out', work], { encoding: 'utf8', timeout: 9 * 60 * 1000, windowsHide: true });
      if (r.status !== 0 && r.status !== null) throw new Error(`runner failed: ${(r.stderr || r.stdout || '').split('\n').filter(Boolean).slice(-1)[0]}`);
    };
    if (digital.length) call(['--pdf', file, '--pages', R.format(R.normalize(digital.map((n) => [n, n]))).replace(/\s/g, '')]);
    if (scanned.length) call(['--images', imgDir]);
  }
  const left = R.pages(ranges).filter((n) => !fs.existsSync(path.join(work, `page-${n}.md`)));
  if (left.length) return { done: false, remaining: left.length, message: `${left.length} page(s) still to extract: run the same command again` };

  const pages = new Map();
  let keep = [];
  let previousRoute = null;
  if (!replace && fs.existsSync(out)) {
    const old = X.read(out);
    previousRoute = old.fm.extracted_with || null;
    for (const [n, t] of old.pages) pages.set(n, t);
    keep = [...old.pages.keys()].map((n) => [n, n]);
  }
  for (const n of R.pages(ranges)) {
    const prev = pages.get(n);
    if (prev && /<!-- transcribed from page image -->/.test(prev)) continue;
    pages.set(n, fs.readFileSync(path.join(work, `page-${n}.md`), 'utf8'));
  }
  X.write(out, { slug, source, total, ranges: R.normalize([...ranges, ...keep]), extractedWith: previousRoute && previousRoute !== `local:${reg.chosen}` ? `${previousRoute}; local:${reg.chosen} for pages ${R.format(ranges)}` : `local:${reg.chosen}`, pages });
  return { done: true, total, extracted: R.format(R.normalize([...ranges, ...keep])) };
}

module.exports = { installPlan, install, extract };
