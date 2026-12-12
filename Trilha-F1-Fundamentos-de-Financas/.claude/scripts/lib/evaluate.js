'use strict';
// The fluency judge. The tutor that taught the lesson does not grade it: this
// module hands the lesson chat's transcript to a second, fresh Claude (`claude
// -p`) that never saw the lesson, together with the lesson's fluency task and
// the rubric, and records its structured verdict.
//
// The judge runs in a throwaway directory under the OS temp dir, so it loads
// none of this project's CLAUDE.md, skills or hooks, and with COURSE_EVALUATOR
// set, so the hooks would stand aside even if they were loaded.
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawnSync } = require('child_process');
const P = require('./paths');
const S = require('./syllabus');
const { readText } = require('./util');

const SCHEMA = {
  type: 'object',
  additionalProperties: false,
  required: ['verdict', 'parts', 'feedback_to_learner', 'notes_for_tutor'],
  properties: {
    verdict: { type: 'string', enum: ['passed', 'not_passed', 'no_attempt'] },
    parts: {
      type: 'array',
      items: {
        type: 'object',
        additionalProperties: false,
        required: ['part', 'met', 'evidence', 'help'],
        properties: {
          part: { type: 'string' },
          met: { type: 'boolean' },
          evidence: { type: 'string' },
          help: { type: 'string' },
        },
      },
    },
    feedback_to_learner: { type: 'string' },
    notes_for_tutor: { type: 'string' },
  },
};

const MAX_CHARS = 150000;
const MAX_IMAGES = 8;

// Claude Code transcript (JSONL) → readable dialogue. Keeps what the learner
// wrote and said, what the tutor said, and a one-line trace of the tutor's
// tool use (milestones, files read). Drops thinking, tool results and the
// harness's injected context. Learner images are written to `dir` as files.
function dialogue(transcriptFile, dir) {
  const raw = fs.readFileSync(transcriptFile, 'utf8');
  const turns = [];
  const images = [];
  for (const line of raw.split('\n')) {
    if (!line.trim()) continue;
    let o;
    try { o = JSON.parse(line); } catch { continue; }
    if ((o.type !== 'user' && o.type !== 'assistant') || o.isSidechain || o.isMeta) continue;
    const c = o.message && o.message.content;
    if (o.type === 'user') {
      const parts = [];
      const blocks = typeof c === 'string' ? [{ type: 'text', text: c }] : Array.isArray(c) ? c : [];
      for (const b of blocks) {
        if (b.type === 'text' && b.text) {
          const t = b.text.trim();
          // Slash-command plumbing and local shell echoes are not the learner talking.
          if (/^<(command-|local-command|system-reminder)/.test(t)) continue;
          if (/^Base directory for this skill/.test(t)) continue;
          parts.push(t);
        } else if (b.type === 'image' && b.source && b.source.type === 'base64') {
          const ext = (b.source.media_type || 'image/png').split('/')[1].replace('jpeg', 'jpg');
          images.push({ ext, data: b.source.data, turn: turns.length });
          parts.push(`[LEARNER IMAGE #${images.length}]`);
        }
      }
      if (parts.length) turns.push(`LEARNER: ${parts.join('\n')}`);
    } else if (Array.isArray(c)) {
      for (const b of c) {
        if (b.type === 'text' && b.text && b.text.trim()) turns.push(`TUTOR: ${b.text.trim()}`);
        else if (b.type === 'tool_use') turns.push(`[tutor tool: ${toolTrace(b)}]`);
      }
    }
  }

  // Keep the last MAX_IMAGES images; renumber nothing, just say which were dropped.
  const kept = images.slice(-MAX_IMAGES);
  const firstKept = images.length - kept.length;
  const files = kept.map((img, i) => {
    const name = `learner-image-${firstKept + i + 1}.${img.ext}`;
    fs.writeFileSync(path.join(dir, name), Buffer.from(img.data, 'base64'));
    return name;
  });

  let text = turns.join('\n\n');
  if (text.length > MAX_CHARS) text = '[… earlier part of the chat truncated …]\n\n' + text.slice(-MAX_CHARS);
  return { text, files, droppedImages: firstKept };
}

function toolTrace(b) {
  const i = b.input || {};
  if (b.name === 'Bash' || b.name === 'PowerShell') {
    const cmd = String(i.command || '');
    const m = /course\.js\s+(.*)$/m.exec(cmd);
    return m ? `course.js ${m[1].slice(0, 160)}` : `shell: ${cmd.slice(0, 80)}`;
  }
  if (b.name === 'Read') return `read ${path.basename(String(i.file_path || ''))}${i.pages ? ` pages ${i.pages}` : ''}`;
  if (b.name === 'Skill') return `skill ${i.skill || i.name || ''}`;
  if (b.name === 'Write' || b.name === 'Edit') return `${b.name.toLowerCase()} ${path.basename(String(i.file_path || ''))}`;
  return b.name;
}

function buildPrompt({ course, lesson, skillMd, learnerLanguage, dialogueText, files, droppedImages }) {
  const rubric = readText(P.RUBRIC, '') || '';
  const fluency = S.section(skillMd, 'Fluency') || '(the lesson skill has no Fluency section)';
  const goal = S.section(skillMd, 'Goal') || '';
  const lang = learnerLanguage === 'pt' ? 'Portuguese' : 'English';
  const imgs = files.length
    ? `The learner's images are files in your working directory: ${files.join(', ')} (numbered as in the transcript${droppedImages ? `; images #1–#${droppedImages} were older and dropped` : ''}). Read the ones that matter for the task — handwritten work counts as the learner's own production.`
    : 'The learner sent no images.';
  return `${rubric}

---

# Course
${course.title || '(untitled)'}${course.subject ? ` — ${course.subject}` : ''}

# Unit under judgment
${lesson.id} — ${lesson.title} (kind: ${lesson.kind || 'lesson'})

## Goal of the unit
${goal}

## Fluency task and pass condition (from the unit's skill — this is the standard you apply)
${fluency}

# Learner language
Write feedback_to_learner in ${lang}. Write everything else in English.

# Images
${imgs}

# Transcript of the lesson chat
${dialogueText}
`;
}

function runClaude(prompt, cwd, course) {
  const ev = course.evaluator || {};
  const args = [
    '-p',
    '--output-format', 'json',
    '--json-schema', JSON.stringify(SCHEMA),
    '--no-session-persistence',
    '--tools', 'Read',
    '--allowedTools', 'Read',
    '--setting-sources', 'user',
  ];
  if (ev.model) args.push('--model', String(ev.model));
  if (ev.effort) args.push('--effort', String(ev.effort));
  const timeout = Math.max(30, Number(ev.timeout_seconds) || 300) * 1000;
  const bin = process.env.COURSE_CLAUDE_BIN || 'claude';
  const res = spawnSync(bin, args, {
    cwd, input: prompt, encoding: 'utf8', timeout, maxBuffer: 32 * 1024 * 1024,
    env: { ...process.env, COURSE_EVALUATOR: '1' },
  });
  if (res.error) {
    // No shell on purpose: the JSON schema argument would need per-shell quoting.
    // On Windows with an npm-installed claude.cmd, point COURSE_CLAUDE_BIN at claude.exe.
    if (res.error.code === 'ENOENT') throw new Error('the `claude` command was not found (set COURSE_CLAUDE_BIN to its full path)');
    if (res.error.code === 'ETIMEDOUT') throw new Error(`the judge timed out after ${timeout / 1000}s`);
    throw new Error(res.error.message);
  }
  let out;
  try { out = JSON.parse(res.stdout); } catch {
    throw new Error(`unexpected judge output (exit ${res.status}): ${(res.stderr || res.stdout || '').trim().slice(0, 300)}`);
  }
  if (out.is_error) throw new Error(`judge error: ${String(out.result || out.subtype).slice(0, 300)}`);
  let v = out.structured_output;
  if (!v && typeof out.result === 'string') {
    const m = /\{[\s\S]*\}/.exec(out.result);
    if (m) { try { v = JSON.parse(m[0]); } catch { /* fall through */ } }
  }
  if (!v || !['passed', 'not_passed', 'no_attempt'].includes(v.verdict)) {
    throw new Error('the judge did not return a verdict in the expected shape');
  }
  v.parts = Array.isArray(v.parts) ? v.parts : [];
  return v;
}

// Returns the verdict object. Throws with a human-readable reason on failure.
function judge({ course, lesson, transcript, learnerLanguage }) {
  if (!transcript || !fs.existsSync(transcript)) throw new Error('no transcript of the lesson chat was found');
  const skillMd = S.readSkill(lesson.id);
  if (!skillMd) throw new Error(`skill ${S.skillName(lesson.id)} not found`);
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'course-judge-'));
  try {
    const d = dialogue(transcript, dir);
    if (!d.text.trim()) throw new Error('the transcript has no dialogue yet');
    const prompt = buildPrompt({ course, lesson, skillMd, learnerLanguage, dialogueText: d.text, files: d.files, droppedImages: d.droppedImages });
    return runClaude(prompt, dir, course);
  } finally {
    try { fs.rmSync(dir, { recursive: true, force: true }); } catch { /* temp dir: the OS cleans it */ }
  }
}

module.exports = { judge, dialogue, SCHEMA };
