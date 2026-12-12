'use strict';
// Where a build's tokens went, from Claude Code's own session logs
// (~/.claude/projects/<project>/<session>.jsonl, plus the subagents' logs in
// <session>/subagents/ in recent versions or the same file marked isSidechain
// in older ones). Reads only usage numbers and tool names/arguments, never
// sends anything anywhere.
//
// Per agent: turns, input / cache-write / cache-read / output tokens, peak
// context. Per tool call: the growth in context between the assistant turn
// that made the call and the next one, which is roughly what the tool result
// added (a 20-page PDF Read shows up here). The weighted column uses API price
// ratios (cache read 0.1×, cache write 1.25×, output 5× an input token); it is
// a proxy for how a usage limit is spent, not the plan's real accounting.
const fs = require('fs');
const os = require('os');
const path = require('path');

const W = { input: 1, cache_write: 1.25, cache_read: 0.1, output: 5 };

function projectDirFor(cwd) {
  const base = path.join(os.homedir(), '.claude', 'projects');
  const name = path.resolve(cwd).replace(/[^A-Za-z0-9]/g, '-');
  return { base, dir: path.join(base, name) };
}

function listSessions(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir)
    .filter((f) => f.endsWith('.jsonl'))
    .map((f) => {
      const full = path.join(dir, f);
      return { id: f.replace(/\.jsonl$/, ''), file: full, mtime: fs.statSync(full).mtimeMs, bytes: fs.statSync(full).size };
    })
    .sort((a, b) => b.mtime - a.mtime);
}

function readLines(file) {
  const out = [];
  for (const line of fs.readFileSync(file, 'utf8').split('\n')) {
    if (!line.trim()) continue;
    try { out.push(JSON.parse(line)); } catch { /* partial line at the end of a live log */ }
  }
  return out;
}

function toolKey(b) {
  const i = b.input || {};
  if (b.name === 'Read') return `Read ${i.file_path || i.path || '?'}${i.pages ? ` pages ${i.pages}` : ''}${i.offset ? ` @${i.offset}` : ''}`;
  if (b.name === 'Bash' || b.name === 'PowerShell') return `${b.name} ${String(i.command || '').replace(/\s+/g, ' ').slice(0, 70)}`;
  if (b.name === 'Task' || b.name === 'Agent') return `${b.name} ${i.description || i.subagent_type || ''}${i.model ? ` [${i.model}]` : ''}`;
  if (b.name === 'Grep' || b.name === 'Glob') return `${b.name} ${i.pattern || ''}`;
  if (b.name === 'Write' || b.name === 'Edit') return `${b.name} ${i.file_path || ''}`;
  return b.name;
}

// One agent's log entries → usage per turn (deduplicated by message id: a
// turn with several content blocks is logged on several lines with the same
// usage) and the tool calls made on each turn.
function analyzeAgent(entries) {
  const turns = [];
  const byId = new Map();
  for (const e of entries) {
    if (e.type !== 'assistant' || !e.message || !e.message.usage) continue;
    const id = e.message.id || e.uuid;
    let t = byId.get(id);
    if (!t) {
      const u = e.message.usage;
      t = {
        model: e.message.model || '?',
        input: u.input_tokens || 0,
        cache_write: u.cache_creation_input_tokens || 0,
        cache_read: u.cache_read_input_tokens || 0,
        output: u.output_tokens || 0,
        tools: [],
      };
      t.context = t.input + t.cache_write + t.cache_read;
      byId.set(id, t);
      turns.push(t);
    } else if (e.message.usage.output_tokens > t.output) {
      t.output = e.message.usage.output_tokens; // streamed lines carry the final count last
    }
    for (const b of e.message.content || []) if (b && b.type === 'tool_use') t.tools.push(toolKey(b));
  }
  const tot = { turns: turns.length, input: 0, cache_write: 0, cache_read: 0, output: 0, peak_context: 0, models: {} };
  const tools = {};
  turns.forEach((t, i) => {
    for (const k of ['input', 'cache_write', 'cache_read', 'output']) tot[k] += t[k];
    tot.peak_context = Math.max(tot.peak_context, t.context);
    tot.models[t.model] = (tot.models[t.model] || 0) + 1;
    const next = turns[i + 1];
    if (t.tools.length && next) {
      const added = Math.max(0, next.context - t.context - t.output);
      for (const k of t.tools) {
        const r = (tools[k] = tools[k] || { calls: 0, added: 0 });
        r.calls++;
        r.added += added / t.tools.length;
      }
    }
  });
  tot.weighted = Math.round(tot.input * W.input + tot.cache_write * W.cache_write + tot.cache_read * W.cache_read + tot.output * W.output);
  return { totals: tot, tools };
}

function analyze(sessionFile) {
  const main = readLines(sessionFile);
  const agents = [];
  const mainOnly = main.filter((e) => !e.isSidechain);
  agents.push({ name: 'main', file: sessionFile, ...analyzeAgent(mainOnly) });

  // Older logs: sidechains inline, grouped by agent id when present.
  const side = main.filter((e) => e.isSidechain);
  const groups = new Map();
  for (const e of side) {
    const k = e.agentId || e.sessionId || 'sidechain';
    if (!groups.has(k)) groups.set(k, []);
    groups.get(k).push(e);
  }
  for (const [k, es] of groups) agents.push({ name: `subagent ${k}`, file: sessionFile, ...analyzeAgent(es) });

  // Recent logs: <session>/subagents/*.jsonl next to the session file.
  const subdir = path.join(path.dirname(sessionFile), path.basename(sessionFile, '.jsonl'), 'subagents');
  if (fs.existsSync(subdir)) {
    for (const f of fs.readdirSync(subdir).filter((x) => x.endsWith('.jsonl')).sort()) {
      const es = readLines(path.join(subdir, f));
      const first = es.find((e) => e.type === 'user' && e.message);
      let label = '';
      if (first) {
        const c = first.message.content;
        const text = typeof c === 'string' ? c : (Array.isArray(c) ? c.map((x) => x.text || '').join(' ') : '');
        label = text.replace(/\s+/g, ' ').slice(0, 60);
      }
      agents.push({ name: `subagent ${f.replace(/\.jsonl$/, '')}`, label, file: path.join(subdir, f), ...analyzeAgent(es) });
    }
  }

  const all = { turns: 0, input: 0, cache_write: 0, cache_read: 0, output: 0, weighted: 0 };
  const tools = {};
  for (const a of agents) {
    for (const k of Object.keys(all)) all[k] += a.totals[k] || 0;
    for (const [k, v] of Object.entries(a.tools)) {
      const r = (tools[k] = tools[k] || { calls: 0, added: 0 });
      r.calls += v.calls;
      r.added += v.added;
    }
  }
  return { session: sessionFile, agents, totals: all, tools };
}

const k = (n) => (n >= 1e6 ? `${(n / 1e6).toFixed(2)}M` : n >= 1e3 ? `${(n / 1e3).toFixed(1)}k` : String(Math.round(n)));

function report(res, { top = 15 } = {}) {
  const L = [`session: ${res.session}`];
  const t = res.totals;
  L.push(`TOTAL  turns ${t.turns} · input ${k(t.input)} · cache-write ${k(t.cache_write)} · cache-read ${k(t.cache_read)} · output ${k(t.output)} · weighted ${k(t.weighted)}`);
  L.push('weighted = input-equivalent tokens at API price ratios, per model: an Opus token and a Sonnet token are not worth the same, so compare agents on the same model.');
  L.push('', 'per agent (sorted by weighted):');
  for (const a of [...res.agents].sort((x, y) => y.totals.weighted - x.totals.weighted)) {
    const s = a.totals;
    if (!s.turns) continue;
    const share = t.weighted ? Math.round((100 * s.weighted) / t.weighted) : 0;
    L.push(`- ${a.name}${a.label ? ` "${a.label}"` : ''} [${Object.keys(s.models).join(', ')}]: ${s.turns} turns, peak context ${k(s.peak_context)}, input ${k(s.input)}, cache-read ${k(s.cache_read)}, output ${k(s.output)} → ${k(s.weighted)} (${share}%)`);
  }
  L.push('', `tool calls that added the most context (top ${top}):`);
  const rows = Object.entries(res.tools).sort((a, b) => b[1].added - a[1].added).slice(0, top);
  for (const [key, v] of rows) L.push(`- ${k(v.added)} over ${v.calls} call(s): ${key}`);
  const pdfReads = Object.entries(res.tools).filter(([key]) => /^Read .*\.pdf/i.test(key));
  if (pdfReads.length) {
    const added = pdfReads.reduce((s, [, v]) => s + v.added, 0);
    const calls = pdfReads.reduce((s, [, v]) => s + v.calls, 0);
    L.push('', `PDF reads (vision): ${calls} call(s), ~${k(added)} tokens added to context (each is then re-sent on every later turn of that agent).`);
  }
  return L.join('\n');
}

module.exports = { analyze, report, listSessions, projectDirFor };
