'use strict';
// The learner's progress: course/state.json. Local only, never committed.
// Only the CLI and the hooks write it; the tutor never edits it by hand.
const P = require('./paths');
const S = require('./syllabus');
const { now, readJSON, writeJSON } = require('./util');

const blank = () => ({
  version: 1,
  created_at: now(),
  learner: { name: null, language: null },
  current: null,
  lessons: {},
  session: null,
  history: [],
  last_evaluation: null,
});

function load() {
  const s = readJSON(P.STATE, null) || blank();
  // Forward-compatible defaults for older files.
  s.learner = s.learner || { name: null, language: null };
  s.lessons = s.lessons || {};
  s.history = Array.isArray(s.history) ? s.history : [];
  return s;
}

const save = (s) => writeJSON(P.STATE, s);

function rec(s, id) {
  const key = String(id);
  if (!s.lessons[key]) {
    s.lessons[key] = {
      status: 'not_started', started_at: null, done_at: null,
      milestones: {}, fluency: null, sessions: 0, transcripts: [],
    };
  }
  return s.lessons[key];
}

const isDone = (s, id) => !!(s.lessons[String(id)] && s.lessons[String(id)].status === 'done');

function firstOpen(s, map, after = null) {
  const L = S.lessons(map);
  const start = after == null ? 0 : L.findIndex((l) => String(l.id) === String(after)) + 1;
  for (let i = Math.max(start, 0); i < L.length; i++) if (!isDone(s, L[i].id)) return L[i];
  // Nothing open after `after`: an earlier lesson may still be open (after a goto).
  for (const l of L) if (!isDone(s, l.id)) return l;
  return null;
}

const courseComplete = (s, map) => S.lessons(map).length > 0 && S.lessons(map).every((l) => isDone(s, l.id));

// Keep `current` pointing at a lesson that exists. When everything is done it
// stays on the last lesson; the context reports the course as complete.
function ensureCurrent(s, map) {
  if (s.current != null && S.find(map, s.current)) return;
  const open = firstOpen(s, map);
  const L = S.lessons(map);
  s.current = open ? String(open.id) : (L.length ? String(L[L.length - 1].id) : null);
}

// Called by the session-start hook and, as a fallback, by the prompt hook (the
// desktop app does not always run SessionStart when an old chat is reopened).
// Returns true when this chat was not registered before.
function registerSession(s, map, input) {
  const id = input.session_id || null;
  const source = input.source || 'startup';
  ensureCurrent(s, map);
  if (s.session && id && s.session.id === id) {
    if (input.transcript_path) s.session.transcript = input.transcript_path;
    s.session.last_seen = now();
    return false;
  }
  if (s.session) {
    s.history.push({ ...s.session, ended_at: s.session.last_seen || now() });
    s.history = s.history.slice(-50);
  }
  // A reopened chat belongs to the lesson it was opened for, not to today's.
  let lesson = s.current;
  const earlier = id ? [...s.history].reverse().find((h) => h.id === id) : null;
  if (earlier && earlier.lesson != null) lesson = earlier.lesson;
  s.session = {
    id, transcript: input.transcript_path || null, lesson,
    started_at: now(), last_seen: now(), source: earlier ? 'resume' : source,
  };
  if (lesson != null && S.find(map, lesson)) {
    const r = rec(s, lesson);
    if (r.status === 'not_started') { r.status = 'in_progress'; r.started_at = now(); }
    if (!earlier) r.sessions += 1;
    if (s.session.transcript && !r.transcripts.includes(s.session.transcript)) {
      r.transcripts = [...r.transcripts, s.session.transcript].slice(-10);
    }
  }
  return true;
}

module.exports = { blank, load, save, rec, isDone, firstOpen, courseComplete, ensureCurrent, registerSession };
