'use strict';
// PreToolUse guard. In classroom mode the course is the subject matter, not
// the work: a lesson chat must not rewrite the harness, the lessons, the
// materials or the progress files. Everything else stays allowed — the learner
// may well ask the tutor to make a scratch file somewhere else.
//
// In build mode it allows everything: the builder writes the course.
//
// This is a guard against accidents, not against an adversary: the learner
// owns the machine. If the guard itself breaks, it allows (exit 0, no output).
const path = require('path');
const { readStdin } = require('../scripts/lib/util');

// Inside the repo, a lesson chat may write only here.
const WRITABLE = ['notes/', 'course/tmp/'];
const PROTECTED_HINT = /(CLAUDE\.md|\.claude[\\/]|\.builder[\\/]|course[\\/](course|map|state)\.json|course[\\/]learner\.md|materials[\\/])/;
const WRITE_OPS = /(^|[\s;&|(])(rm|rmdir|mv|cp|tee|truncate|dd|chmod|chown|ln|unlink|install|rsync)\s|sed\s+(-[a-zA-Z]*i|--in-place)|perl\s+-[a-zA-Z]*i|(^|[^0-9&])>>?\s*["']?[^\s&|]/;
const GIT_WRITES = /\bgit\s+(checkout|restore|reset|clean|rm|mv|commit|stash|pull|merge|rebase|apply|am|revert|cherry-pick|switch)\b/;
const LEARNER_ONLY = /course\.js["']?\s+(mode|finalize|reset)\b/;
// Builder tools that write extracts or install software: build mode only.
const BUILDER_WRITES = /\.builder[\\/]scripts[\\/]build\.js["']?\s+(text|local|install-extractor)\b/;

const REASON = 'Classroom mode: the course files (CLAUDE.md, .claude/, .builder/, course/, materials/) are read-only from a lesson chat. Only notes/ and course/tmp/ are writable. Tell the learner in one line; if they want to change the course itself, they run `! node .claude/scripts/course.js mode build` and open a new chat.';

function deny(reason) {
  process.stdout.write(JSON.stringify({
    hookSpecificOutput: { hookEventName: 'PreToolUse', permissionDecision: 'deny', permissionDecisionReason: reason },
  }));
}

function protectedPath(root, cwd, file) {
  if (!file) return false;
  const abs = path.resolve(cwd || root, String(file));
  const rel = path.relative(root, abs);
  if (rel.startsWith('..') || path.isAbsolute(rel)) return false; // outside the repo
  const norm = rel.split(path.sep).join('/');
  if (norm === '') return true;
  return !WRITABLE.some((w) => norm.startsWith(w));
}

async function main() {
  if (process.env.COURSE_EVALUATOR) return;
  const input = await readStdin();
  const P = require('../scripts/lib/paths');
  const S = require('../scripts/lib/syllabus');
  if (S.loadCourse().mode !== 'classroom') return;

  const tool = input.tool_name || '';
  const ti = input.tool_input || {};
  const cwd = input.cwd || P.ROOT;

  if (['Edit', 'Write', 'MultiEdit', 'NotebookEdit'].includes(tool)) {
    if (protectedPath(P.ROOT, cwd, ti.file_path || ti.notebook_path)) deny(REASON);
    return;
  }

  if (tool === 'Bash' || tool === 'PowerShell') {
    const cmd = String(ti.command || '');
    if (LEARNER_ONLY.test(cmd)) {
      deny('`mode`, `finalize` and `reset` belong to the learner, not to the tutor. If the learner wants it, tell them to type it themselves with `!` in front, e.g. `! node .claude/scripts/course.js mode build`.');
      return;
    }
    if (BUILDER_WRITES.test(cmd)) { deny(REASON); return; }
    // The CLI is the sanctioned way to write progress; its arguments (a note's
    // text) may contain anything, including ">".
    if (/^\s*node\s+(\.\/)?\.claude[\\/]scripts[\\/]course\.js\b/.test(cmd)) return;
    const insideRepo = !path.relative(P.ROOT, path.resolve(cwd)).startsWith('..');
    if (insideRepo && GIT_WRITES.test(cmd)) { deny(REASON); return; }
    if (WRITE_OPS.test(cmd) && PROTECTED_HINT.test(cmd)) { deny(REASON); return; }
  }
}

main().catch(() => { /* a broken guard allows */ });
