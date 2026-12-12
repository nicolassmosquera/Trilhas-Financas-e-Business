'use strict';
// Can this machine run the local GPU extractor? Checked in the order that
// decides the answer, stopping at the first thing missing:
//   1. an NVIDIA GPU (nvidia-smi) with enough VRAM   → otherwise "unavailable"
//   2. a model chosen in .builder/extractor/models.json → otherwise "no-model"
//   3. Python ≥ 3.10                                  → otherwise "installable" (Python is a system install: give instructions, never run it)
//   4. the shared venv with PyTorch + CUDA            → otherwise "installable"
//   5. the model's weights and runner self-test       → otherwise "installable"
// All 5 → "ready". Nothing here installs anything.
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawnSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..', '..', '..');
const REGISTRY = path.join(ROOT, '.builder', 'extractor', 'models.json');
const WIN = process.platform === 'win32';

// Shared across every course repo built on this machine: PyTorch + weights
// are several GB and each course is its own repository.
function home() {
  return process.env.TRAIL_CREATOR_HOME || path.join(os.homedir(), '.trail-creator');
}
function paths() {
  const dir = path.join(home(), 'extractor');
  const venv = path.join(dir, 'venv');
  return {
    dir,
    venv,
    python: WIN ? path.join(venv, 'Scripts', 'python.exe') : path.join(venv, 'bin', 'python'),
    config: path.join(dir, 'config.json'),
    weights: path.join(dir, 'weights'),
  };
}

function run(cmd, args, timeout = 20000) {
  try {
    const r = spawnSync(cmd, args, { encoding: 'utf8', timeout, windowsHide: true });
    if (r.error) return { ok: false, out: '', err: r.error.code || r.error.message };
    return { ok: r.status === 0, out: (r.stdout || '').trim(), err: (r.stderr || '').trim() };
  } catch (e) { return { ok: false, out: '', err: e.message }; }
}

function registry() {
  return JSON.parse(fs.readFileSync(REGISTRY, 'utf8'));
}

function gpu() {
  const r = run('nvidia-smi', ['--query-gpu=name,memory.total,memory.free,driver_version', '--format=csv,noheader,nounits']);
  if (!r.ok || !r.out) return null;
  const rows = r.out.split('\n').map((l) => l.split(',').map((x) => x.trim()));
  const best = rows.map(([name, total, free, driver]) => ({ name, total_gb: Number(total) / 1024, free_gb: Number(free) / 1024, driver }))
    .sort((a, b) => b.total_gb - a.total_gb)[0];
  return best;
}

// A system Python to build the venv from. On Windows `python3` may be the
// Microsoft Store stub, which prints nothing useful: the version check filters it.
function systemPython() {
  const cands = WIN ? [['py', ['-3']], ['python', []], ['python3', []]] : [['python3', []], ['python', []]];
  for (const [cmd, pre] of cands) {
    const r = run(cmd, [...pre, '-c', 'import sys, json; print(json.dumps(list(sys.version_info[:3])))']);
    if (!r.ok) continue;
    try {
      const v = JSON.parse(r.out);
      if (v[0] === 3 && v[1] >= 10) return { cmd, pre, version: v.join('.') };
      return { cmd, pre, version: v.join('.'), too_old: true };
    } catch { /* not a Python */ }
  }
  return null;
}

function torchInVenv(p) {
  if (!fs.existsSync(p.python)) return { venv: false };
  const r = run(p.python, ['-c', 'import json, torch; c=torch.cuda.is_available(); print(json.dumps({"torch": torch.__version__, "cuda": torch.version.cuda, "available": c, "capability": list(torch.cuda.get_device_capability(0)) if c else None}))'], 120000);
  if (!r.ok) return { venv: true, torch: false, err: r.err.split('\n').slice(-1)[0] };
  try { return { venv: true, torch: true, ...JSON.parse(r.out.split('\n').pop()) }; } catch { return { venv: true, torch: false, err: r.out }; }
}

function probe({ selftest = false } = {}) {
  const p = paths();
  const reg = registry();
  const res = { state: null, reason: null, gpu: null, model: reg.chosen, missing: [], shared_dir: p.dir, platform: process.platform };

  const g = gpu();
  res.gpu = g;
  if (!g) return { ...res, state: 'unavailable', reason: 'no NVIDIA GPU found (nvidia-smi did not answer)' };
  const entry = reg.chosen ? reg.models[reg.chosen] : null;
  const need = (entry && entry.min_vram_gb) || 6;
  if (g.total_gb + 0.25 < need) return { ...res, state: 'unavailable', reason: `${g.name} has ${g.total_gb.toFixed(1)} GB of VRAM; the extractor needs about ${need} GB` };
  if (!reg.chosen || !entry) return { ...res, state: 'no-model', reason: `${g.name} (${g.total_gb.toFixed(1)} GB) could run it, but no local model has been chosen yet (.builder/extractor/models.json → "chosen"); it is picked on the test set` };
  if (!entry.runner || !fs.existsSync(path.join(ROOT, '.builder', 'extractor', 'runners', entry.runner))) {
    return { ...res, state: 'no-model', reason: `model "${reg.chosen}" is chosen but has no runner script yet` };
  }

  const py = systemPython();
  res.python = py;
  const t = torchInVenv(p);
  res.torch = t;
  if (!t.venv) {
    if (!py) res.missing.push('python');
    else if (py.too_old) res.missing.push(`python>=3.10 (found ${py.version})`);
    res.missing.push('venv', 'torch', 'weights');
  } else if (!t.torch) res.missing.push('torch', 'weights');
  else if (!t.available) res.missing.push('torch-cuda');

  let cfg = null;
  try { cfg = JSON.parse(fs.readFileSync(p.config, 'utf8')); } catch { /* not installed */ }
  if (!res.missing.includes('weights') && !(cfg && cfg.model === reg.chosen && cfg.weights_ok)) res.missing.push('weights');

  if (res.missing.length) {
    const notes = [];
    if (res.missing.some((m) => m.startsWith('python'))) notes.push(WIN ? 'Python 3.10+ is a system install: suggest `winget install Python.Python.3.12` (or python.org), then probe again' : 'Python 3.10+ is a system install: suggest the distribution package, then probe again');
    if (res.missing.includes('torch-cuda')) notes.push(`PyTorch is installed but sees no CUDA device${t.capability ? '' : ''}: reinstall it from ${reg.torch.index_url} (Blackwell needs CUDA 12.8+); on Windows, if it still fails, WSL2 is the fallback`);
    return { ...res, state: 'installable', reason: `missing: ${res.missing.join(', ')}`, notes };
  }

  if (selftest) {
    const r = run(p.python, [path.join(ROOT, '.builder', 'extractor', 'runners', entry.runner), '--selftest'], 300000);
    if (!r.ok) return { ...res, state: 'installable', missing: ['selftest'], reason: `runner self-test failed: ${(r.err || r.out).split('\n').slice(-1)[0]}` };
  }
  return { ...res, state: 'ready', reason: `${reg.chosen} on ${g.name}` };
}

module.exports = { probe, paths, registry, systemPython, run, home, ROOT, REGISTRY, WIN };
