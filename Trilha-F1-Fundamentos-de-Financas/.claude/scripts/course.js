#!/usr/bin/env node
'use strict';
// The course CLI. Every change to progress goes through here, never through a
// hand edit of course/state.json. Run from the repository root:
//
//   node .claude/scripts/course.js <command> [args]
//
// Classroom (the tutor runs these):
//   status [--json]                      where the learner is
//   language <pt|en>                     the learner's language
//   name "<name>"                        the learner's name
//   milestone <unit> <id>                a milestone was covered
//   note <key> "<text>" | note <key> --delete     learner notes (max 7)
//   evaluate <unit> [--transcript <path>]         the second Claude judges the fluency attempt
//   fluency <unit> skip                  the learner chose to move on without passing
//   conclude <unit> [--force]            close the unit and move to the next
//   goto <unit>                          jump to a unit (review, or the learner's choice)
//
// Learner only (blocked for the agent in classroom mode; run with `!` in the prompt):
//   mode build | mode classroom          reopen the course for changes / return to class
//   reset --yes                          start the course over (the old state is backed up)
//
// Builder:
//   validate                             check map, skills and citations agree
//   finalize                             validate, then turn the repo into the classroom
const fs = require('fs');
const P = require('./lib/paths');
const S = require('./lib/syllabus');
const St = require('./lib/state');
const learner = require('./lib/learner');
const { now, readJSON, writeJSON, readText } = require('./lib/util');

const LANGS = ['pt', 'en'];

function fail(msg) {
  process.stderr.write(`error: ${msg}\n`);
  process.exit(1);
}

function needMap() {
  const map = S.loadMap();
  if (!map || !S.lessons(map).length) fail('course/map.json is missing or empty: the course has not been built');
  return map;
}

function needLesson(map, id) {
  if (id == null) fail('missing <unit> argument');
  const l = S.find(map, id);
  if (!l) fail(`unknown unit "${id}". Units: ${S.lessons(map).map((x) => x.id).join(', ')}`);
  return l;
}

// Flags anywhere in argv: --force, --json, --yes, --transcript <path>, --delete
function parseArgs(argv) {
  const flags = {};
  const pos = [];
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--transcript') flags.transcript = argv[++i];
    else if (a.startsWith('--')) flags[a.slice(2)] = true;
    else pos.push(a);
  }
  return { flags, pos };
}

// --- classroom commands ------------------------------------------------------

function cmdStatus(flags) {
  if (flags.json) {
    const s = St.load();
    const map = S.loadMap();
    if (map) St.ensureCurrent(s, map);
    process.stdout.write(JSON.stringify({ course: S.loadCourse(), state: s }, null, 2) + '\n');
    return;
  }
  process.stdout.write(require('./lib/context').context() + '\n');
}

function cmdLanguage([code]) {
  if (!LANGS.includes(code)) fail(`language must be one of: ${LANGS.join(', ')}`);
  const s = St.load();
  s.learner.language = code;
  St.save(s);
  console.log(`ok: language = ${code}. Speak ${code === 'pt' ? 'Portuguese' : 'English'} from your next sentence on.`);
}

function cmdName(pos) {
  const name = pos.join(' ').trim();
  if (!name) fail('usage: name "<learner name>"');
  const s = St.load();
  s.learner.name = name.slice(0, 80);
  St.save(s);
  console.log(`ok: learner name = ${s.learner.name}`);
}

function cmdMilestone([id, mid]) {
  const map = needMap();
  const l = needLesson(map, id);
  const all = Array.isArray(l.milestones) ? l.milestones : [];
  if (!mid) fail(`usage: milestone ${l.id} <id>. Milestones: ${all.join(', ')}`);
  if (!all.includes(mid)) fail(`unit ${l.id} has no milestone "${mid}". Milestones: ${all.join(', ')}`);
  const s = St.load();
  const r = St.rec(s, l.id);
  if (r.status === 'not_started') { r.status = 'in_progress'; r.started_at = now(); }
  const already = !!r.milestones[mid];
  if (!already) r.milestones[mid] = now();
  St.save(s);
  const done = all.filter((m) => r.milestones[m]).length;
  console.log(`ok: ${l.id} · ${mid}${already ? ' (already recorded)' : ''} — ${done}/${all.length}`);
}

function cmdNote(pos, flags) {
  const [key, ...rest] = pos;
  if (!key) fail('usage: note <key> "<text>"  |  note <key> --delete');
  const s = St.load();
  const lang = s.learner.language || 'en';
  try {
    if (flags.delete) {
      const left = learner.deleteNote(key, lang);
      console.log(`ok: note "${key}" deleted (${left}/${learner.MAX})`);
      return;
    }
    const where = s.session && s.session.lesson != null ? String(s.session.lesson) : (s.current || '—');
    const r = learner.setNote(key, rest.join(' '), { where, language: lang });
    console.log(`ok: note "${key}" ${r.replaced ? 'rewritten' : 'added'} (${r.count}/${learner.MAX})`);
  } catch (e) { fail(e.message); }
}

function cmdEvaluate([id], flags) {
  const map = needMap();
  const l = needLesson(map, id);
  if (!l.fluency) fail(`unit ${l.id} has no fluency task`);
  const course = S.loadCourse();
  const s = St.load();
  const r = St.rec(s, l.id);
  r.fluency = r.fluency || { status: 'pending', attempts: 0, verdicts: [] };

  // The chat being judged: an explicit path, the transcript of a judgment that
  // could not run before, this chat (when it is this unit's), or the unit's
  // most recent chat.
  const inThisChat = s.session && String(s.session.lesson) === String(l.id) ? s.session.transcript : null;
  const transcript = flags.transcript
    || (r.fluency.pending_eval && !inThisChat ? r.fluency.pending_eval.transcript : null)
    || inThisChat
    || r.transcripts[r.transcripts.length - 1];

  let v;
  try {
    v = require('./lib/evaluate').judge({ course, lesson: l, transcript, learnerLanguage: s.learner.language });
  } catch (e) {
    r.fluency.pending_eval = { at: now(), reason: e.message, transcript: transcript || null };
    St.save(s);
    console.log(`JUDGE UNAVAILABLE: ${e.message}.
The attempt is saved and can be judged later with this same command (the session-start hook will remind you).
Tell the learner in one line that the judge could not run now. Do NOT judge the attempt yourself.
The unit can still be concluded; its fluency stays pending.`);
    return;
  }

  delete r.fluency.pending_eval;
  const counted = v.verdict !== 'no_attempt';
  if (counted) r.fluency.attempts += 1;
  if (v.verdict === 'passed') r.fluency.status = 'passed';
  else if (v.verdict === 'not_passed' && r.fluency.status !== 'passed') r.fluency.status = 'not_passed';
  r.fluency.verdicts = [...(r.fluency.verdicts || []), {
    at: now(), verdict: v.verdict, parts: v.parts, feedback: v.feedback_to_learner, notes_for_tutor: v.notes_for_tutor,
    model: (course.evaluator && course.evaluator.model) || null,
  }].slice(-10);
  s.last_evaluation = { lesson: String(l.id), at: now(), verdict: v.verdict, notes_for_tutor: v.notes_for_tutor };
  St.save(s);

  const head = { passed: 'PASSED', not_passed: 'NOT PASSED', no_attempt: 'NO ATTEMPT FOUND' }[v.verdict];
  const parts = v.parts.map((p) => `  - [${p.met ? 'met' : 'not met'}] ${p.part}\n      evidence: ${p.evidence}${p.help ? `\n      help received: ${p.help}` : ''}`).join('\n');
  console.log(`Judge verdict for unit ${l.id}: ${head}${counted ? ` (judged attempt ${r.fluency.attempts})` : ''}

Parts of the pass condition:
${parts || '  (none listed)'}

Feedback for the learner (relay it faithfully in your own words, in the learner's language; you may add your own view, labelled as yours):
${v.feedback_to_learner}

Notes for you, the tutor (not for the learner):
${v.notes_for_tutor}

What next: ${v.verdict === 'passed'
    ? 'close the unit (summary, notes, conclude).'
    : v.verdict === 'not_passed'
      ? 'explain what was missing; then ask the learner whether to try again with a NEW task/material, or move on (`fluency ' + l.id + ' skip`, then close the unit).'
      : 'the judge did not find the fluency attempt in the transcript. Run the task first, then evaluate.'}`);
}

function cmdFluency([id, action]) {
  const map = needMap();
  const l = needLesson(map, id);
  if (action !== 'skip') fail(`usage: fluency ${l.id} skip   (judging is done by \`evaluate ${l.id}\`)`);
  if (!l.fluency) fail(`unit ${l.id} has no fluency task`);
  const s = St.load();
  const r = St.rec(s, l.id);
  r.fluency = r.fluency || { status: 'pending', attempts: 0, verdicts: [] };
  if (r.fluency.status === 'passed') fail(`unit ${l.id} fluency already passed`);
  r.fluency.status = 'skipped';
  r.fluency.skipped_at = now();
  St.save(s);
  console.log(`ok: fluency of ${l.id} skipped by the learner's choice. Write what was missing into the learner notes if it will matter later.`);
}

function cmdConclude([id], flags) {
  const map = needMap();
  const l = needLesson(map, id);
  const s = St.load();
  const r = St.rec(s, l.id);
  const problems = [];
  const all = Array.isArray(l.milestones) ? l.milestones : [];
  const missing = all.filter((m) => !r.milestones[m]);
  if (missing.length) problems.push(`milestones not recorded: ${missing.join(', ')} (record each one that was covered: \`milestone ${l.id} <id>\`)`);
  if (l.fluency) {
    const st = r.fluency && r.fluency.status;
    const okStatus = ['passed', 'not_passed', 'skipped'].includes(st) || (r.fluency && r.fluency.pending_eval);
    if (!okStatus) problems.push(`fluency has no outcome: run the task and \`evaluate ${l.id}\`, or \`fluency ${l.id} skip\` if the learner chose to move on`);
  }
  const kind = l.kind || 'lesson';
  if ((kind === 'lesson' || kind === 'review') && !fs.existsSync(S.notesPath(l.id))) {
    problems.push(`no lesson summary at ${S.relNotesPath(l.id)} (write it with the unit-summary skill first)`);
  }
  if (problems.length && !flags.force) {
    fail(`cannot conclude ${l.id} yet:\n  - ${problems.join('\n  - ')}\nUse --force only if the learner explicitly asked to close it as is.`);
  }
  r.status = 'done';
  r.done_at = now();
  if (problems.length) r.forced = problems;
  const next = St.firstOpen(s, map, l.id);
  s.current = next ? String(next.id) : String(l.id);
  St.save(s);
  if (!next) {
    console.log(`ok: ${l.id} concluded. That was the last open unit: the course is complete.`);
  } else {
    console.log(`ok: ${l.id} concluded. Next: ${S.label(next)}. It opens in a new chat (or after /clear) — say so to the learner in your goodbye.`);
  }
}

function cmdGoto([id]) {
  const map = needMap();
  const l = needLesson(map, id);
  const s = St.load();
  s.current = String(l.id);
  // A done unit reopens as a fresh run; the earlier run is kept for the record.
  const old = s.lessons[String(l.id)];
  const review = !!(old && old.status === 'done');
  if (review) {
    const { previous_runs: prev = [], ...run } = old;
    delete s.lessons[String(l.id)];
    const r = St.rec(s, l.id);
    r.previous_runs = [...prev, run].slice(-5);
  }
  St.save(s);
  console.log(`ok: current unit = ${S.label(l)}${review ? ' (it was done: it reopens from the start as a review; the earlier run is kept)' : ''}. It starts in a new chat (or after /clear).`);
}

// --- learner-only commands ---------------------------------------------------

function setMode(mode) {
  const course = readJSON(P.COURSE, {});
  course.mode = mode;
  writeJSON(P.COURSE, course);
}

function cmdMode([mode]) {
  if (mode === 'build') {
    const course = readJSON(P.COURSE, {});
    if (course.mode === 'build') { console.log('already in build mode'); return; }
    if (!fs.existsSync(P.BUILDER_CLAUDE_MD)) fail('.builder/CLAUDE.builder.md is missing: cannot restore the builder instructions');
    fs.copyFileSync(P.BUILDER_CLAUDE_MD, P.CLAUDE_MD);
    setMode('build');
    console.log('ok: BUILD mode. CLAUDE.md now holds the builder instructions. Open a new chat and tell the builder what to change. Progress in course/state.json is kept.');
    return;
  }
  if (mode === 'classroom') {
    const res = require('./lib/validate').validate();
    if (res.errors.length) fail(`the course does not validate; fix it in build mode first:\n  - ${res.errors.join('\n  - ')}`);
    installClassroom();
    console.log('ok: CLASSROOM mode. Open a new chat and say hello.');
    return;
  }
  fail('usage: mode build | mode classroom');
}

function cmdReset(flags) {
  if (!flags.yes) fail('this erases progress. Run `reset --yes` (the old state and learner notes are backed up next to them)');
  const stamp = now().replace(/[:.]/g, '-');
  for (const f of [P.STATE, P.LEARNER]) {
    if (fs.existsSync(f)) fs.renameSync(f, `${f}.${stamp}.bak`);
  }
  St.save(St.blank());
  console.log('ok: progress reset. Backups end in .bak next to course/state.json and course/learner.md.');
}

// --- builder commands --------------------------------------------------------

function cmdValidate() {
  const res = require('./lib/validate').validate();
  for (const w of res.warnings) console.log(`warning: ${w}`);
  for (const e of res.errors) console.log(`ERROR: ${e}`);
  console.log(res.errors.length
    ? `\n${res.errors.length} error(s), ${res.warnings.length} warning(s) across ${res.lessons} unit(s).`
    : `\nvalid: ${res.lessons} unit(s), ${res.warnings.length} warning(s).`);
  if (res.errors.length) process.exit(1);
}

// Swap CLAUDE.md to the classroom instructions and flip the mode. The builder
// instructions are kept in .builder/ so `mode build` can bring them back.
function installClassroom() {
  if (!fs.existsSync(P.BUILDER_CLAUDE_MD)) {
    const current = readText(P.CLAUDE_MD, '');
    if (!/BUILD MODE/.test(current)) fail('CLAUDE.md does not look like the builder instructions and .builder/CLAUDE.builder.md does not exist; refusing to overwrite it');
    fs.copyFileSync(P.CLAUDE_MD, P.BUILDER_CLAUDE_MD);
  }
  const tpl = readText(P.CLASSROOM_TEMPLATE);
  if (!tpl) fail('.builder/templates/CLAUDE.classroom.md is missing');
  const course = readJSON(P.COURSE, {});
  fs.writeFileSync(P.CLAUDE_MD, tpl.replace(/\{\{COURSE_TITLE\}\}/g, course.title || 'this course'));
  setMode('classroom');
  if (!fs.existsSync(P.STATE)) St.save(St.blank());
}

function cmdFinalize() {
  const res = require('./lib/validate').validate();
  for (const w of res.warnings) console.log(`warning: ${w}`);
  if (res.errors.length) fail(`finalize refused, the course does not validate:\n  - ${res.errors.join('\n  - ')}`);
  installClassroom();
  const plan = readJSON(P.PLAN, null);
  if (plan) { plan.phase = 'finalized'; plan.finalized_at = now(); writeJSON(P.PLAN, plan); }
  console.log(`ok: course finalized with ${res.lessons} unit(s). The repository is now a classroom.
Tell the creator: open a NEW chat in this folder and say hello. To change the course later, run
\`! node .claude/scripts/course.js mode build\` in the prompt and open a new chat.`);
}

// --- dispatch ----------------------------------------------------------------

const [cmd, ...rest] = process.argv.slice(2);
const { flags, pos } = parseArgs(rest);
const table = {
  status: () => cmdStatus(flags),
  language: () => cmdLanguage(pos),
  name: () => cmdName(pos),
  milestone: () => cmdMilestone(pos),
  note: () => cmdNote(pos, flags),
  evaluate: () => cmdEvaluate(pos, flags),
  fluency: () => cmdFluency(pos),
  conclude: () => cmdConclude(pos, flags),
  goto: () => cmdGoto(pos),
  mode: () => cmdMode(pos),
  reset: () => cmdReset(flags),
  validate: () => cmdValidate(),
  finalize: () => cmdFinalize(),
};

if (!cmd || !table[cmd]) {
  const head = readText(__filename, '').split('\n').filter((l) => l.startsWith('//')).map((l) => l.slice(3)).join('\n');
  process.stdout.write(head + '\n');
  process.exit(cmd ? 1 : 0);
}
try { table[cmd](); } catch (e) { fail(e.message); }
