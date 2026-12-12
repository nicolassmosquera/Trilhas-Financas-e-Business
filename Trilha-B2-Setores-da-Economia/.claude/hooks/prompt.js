'use strict';
// UserPromptSubmit: a safety net, silent almost always. Some clients reopen an
// old chat without running SessionStart; then this chat is not the one the
// state knows. When that happens, register it and inject the course state so
// the tutor is never teaching blind. Otherwise it only touches `last_seen`.
const { readStdin } = require('../scripts/lib/util');

async function main() {
  if (process.env.COURSE_EVALUATOR) return;
  const input = await readStdin();
  const S = require('../scripts/lib/syllabus');
  if (S.loadCourse().mode !== 'classroom') return;
  const map = S.loadMap();
  if (!map || !S.lessons(map).length) return;
  const St = require('../scripts/lib/state');
  const s = St.load();
  const isNew = St.registerSession(s, map, { ...input, source: 'resume' });
  St.save(s);
  if (!isNew) return;
  const text = require('../scripts/lib/context').context();
  process.stdout.write(JSON.stringify({
    hookSpecificOutput: { hookEventName: 'UserPromptSubmit', additionalContext: text },
  }));
}

main().catch(() => { /* never get in the way of a lesson */ });
