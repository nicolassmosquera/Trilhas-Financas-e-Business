'use strict';
// The text the session-start hook injects into the model's context. In
// classroom mode it is the tutor's memory of where the learner is; in build
// mode it is the builder's memory of where the construction is.
const fs = require('fs');
const P = require('./paths');
const S = require('./syllabus');
const St = require('./state');
const { readJSON, readText } = require('./util');

const CLI = 'node .claude/scripts/course.js';

function buildContext() {
  const plan = readJSON(P.PLAN, null);
  const lines = ['# Course builder (injected by the session-start hook)', '', 'Mode: BUILD. You are the course builder, not a tutor. Follow CLAUDE.md.'];
  // Finalized once (the builder instructions were stashed) and reopened with `mode build`.
  const maintenance = fs.existsSync(P.BUILDER_CLAUDE_MD) && !!S.loadMap();
  if (maintenance) {
    lines.push('This course was finalized before and reopened for maintenance (see "Maintenance" in CLAUDE.md). Ask the creator what to change; touch only what that change needs, keep unit ids stable, then validate and finalize again.');
  }
  if (!plan) {
    if (!maintenance) lines.push('No `.builder/plan.json` yet: this is a fresh skeleton. Start at phase 1 (survey) and the creation chat.');
    else lines.push('There is no `.builder/plan.json`: reconstruct what you need from course.json, map.json and materials/index.json, and start a plan for this change.');
  } else {
    lines.push(`Plan found (.builder/plan.json). Phase: ${plan.phase || 'unknown'}. Read the whole plan before acting; it holds every decision already made with the creator. Do not reopen a decided question unless the creator asks.`);
    const L = Array.isArray(plan.lessons) ? plan.lessons : [];
    if (L.length) {
      const count = (st) => L.filter((l) => l.status === st).length;
      lines.push(`Lessons in plan: ${L.length} (planned ${count('planned')}, written ${count('written')}, reviewed ${count('reviewed')}).`);
    }
  }
  return lines.join('\n');
}

function milestoneLine(lesson, r) {
  const all = Array.isArray(lesson.milestones) ? lesson.milestones : [];
  if (!all.length) return 'Milestones: none.';
  const done = all.filter((m) => r && r.milestones && r.milestones[m]);
  const pending = all.filter((m) => !done.includes(m));
  return `Milestones (${done.length}/${all.length}): done ${done.join(', ') || '—'} · pending ${pending.join(', ') || '—'}.`;
}

function fluencyLine(lesson, r) {
  if (!lesson.fluency) return 'Fluency: this lesson has no fluency task.';
  const f = r && r.fluency;
  if (!f) return 'Fluency: not attempted yet.';
  const bits = [`Fluency: ${f.status}`];
  if (f.attempts) bits.push(`${f.attempts} judged attempt(s)`);
  if (f.pending_eval) bits.push(`judge did not run on ${f.pending_eval.at.slice(0, 10)} (${f.pending_eval.reason}); run \`${CLI} evaluate ${lesson.id}\` to judge that attempt`);
  return bits.join('; ') + '.';
}

function classroomContext() {
  const course = S.loadCourse();
  const map = S.loadMap();
  if (!map || !S.lessons(map).length) {
    return '# Course state\n\nMode is classroom but course/map.json is missing or empty: the course was not built. Tell the learner in one line, and that the creator must run `! node .claude/scripts/course.js mode build` and open a new chat to build it.';
  }
  const s = St.load();
  St.ensureCurrent(s, map);
  const total = S.lessons(map).length;
  const doneCount = S.lessons(map).filter((l) => St.isDone(s, l.id)).length;
  const lang = s.learner.language;
  const out = [];

  out.push('# Course state (injected by the session-start hook)', '');
  out.push(`Course: ${course.title || '(untitled)'}. ${doneCount}/${total} units done.`);
  out.push(`Learner: ${s.learner.name || 'name unknown (lesson 0 asks)'}. Language: ${lang ? (lang === 'pt' ? 'Portuguese (pt)' : 'English (en)') : 'NOT CHOSEN'}.`);

  const chatLesson = s.session && s.session.lesson != null ? S.find(map, s.session.lesson) : null;
  const current = S.find(map, s.current);
  const lesson = chatLesson || current;

  if (!lang) {
    const langs = Array.isArray(course.languages) && course.languages.length ? course.languages : ['pt', 'en'];
    out.push('', `FIRST, before anything else: ask in one short bilingual line which language the learner wants (${langs.join(' / ')}), then run \`${CLI} language <code>\`. The learner can switch any time with /language.`);
  }

  if (St.courseComplete(s, map)) {
    out.push('', 'The course is COMPLETE: every unit is done. Congratulate the learner once, plainly. Offer /revisit (reconstruction of past lessons, weakest first) or a lesson of their choice with `goto <id>`. Do not invent new lessons.');
  } else if (lesson) {
    const r = s.lessons[String(lesson.id)];
    const mod = S.moduleTitle(map, lesson);
    out.push('', `This chat's unit: ${S.label(lesson)}${mod ? ` (module: ${mod})` : ''}. Kind: ${lesson.kind || 'lesson'}. Status: ${r ? r.status : 'not_started'}.`);
    out.push(milestoneLine(lesson, r));
    out.push(fluencyLine(lesson, r));

    if (r && r.status === 'done') {
      const next = current && String(current.id) !== String(lesson.id) ? current : St.firstOpen(s, map, lesson.id);
      out.push('', `This chat's unit is already concluded. The next one is ${next ? S.label(next) : '(none)'}, and it opens in a NEW chat (or after /clear): never start it here. If the learner keeps talking, answer about this unit or run /revisit; don't reopen milestones.`);
    } else if (r && r.status === 'in_progress' && Object.keys(r.milestones || {}).length) {
      out.push('', 'This unit is RESUMING: recap in two or three lines where you stopped (the pending milestones say it) and continue from there. Don\'t restart from the top.');
    }

    // The previous unit's summary: where the learner stumbled is the bridge.
    const L = S.lessons(map);
    const idx = L.findIndex((l) => String(l.id) === String(lesson.id));
    const prev = idx > 0 ? L[idx - 1] : null;
    if (prev && fs.existsSync(S.notesPath(prev.id))) {
      out.push(`Previous unit: ${S.label(prev)}. Its summary is at ${S.relNotesPath(prev.id)}; read its stumbles section if this unit builds on it.`);
    }
  }

  // Judged attempts left without a verdict in other units.
  const pending = Object.entries(s.lessons)
    .filter(([id, r]) => r.fluency && r.fluency.pending_eval && (!lesson || id !== String(lesson.id)))
    .map(([id]) => id);
  if (pending.length) out.push(`Fluency attempts waiting for the judge: ${pending.join(', ')}. When convenient, at a pause, run \`${CLI} evaluate <id>\` for each and relay the verdict briefly.`);

  if (s.last_evaluation && s.last_evaluation.notes_for_tutor) {
    const e = s.last_evaluation;
    out.push(`Last judge notes for you (unit ${e.lesson}, ${String(e.at).slice(0, 10)}): ${e.notes_for_tutor}`);
  }

  if (!St.courseComplete(s, map) && lesson) {
    out.push('', '## What to do now', '');
    out.push('1. Load the `tutor` skill (how you teach).');
    out.push(`2. Load the \`${S.skillName(lesson.id)}\` skill. Only that one: never load another unit's skill.`);
    out.push(`3. Then answer the learner${lang ? '' : ', after the language question'}.`);
  }

  const notes = readText(P.LEARNER, '');
  out.push('', '## Learner notes (course/learner.md)', '');
  // Only the notes themselves: the file's header paragraph is for the learner.
  const first = notes ? notes.search(/^## /m) : -1;
  out.push(first >= 0 ? notes.slice(first).trim() : '(none yet: lesson 0 writes the first ones)');

  return out.join('\n');
}

function context() {
  const course = S.loadCourse();
  return course.mode === 'classroom' ? classroomContext() : buildContext();
}

module.exports = { context, classroomContext, buildContext };
