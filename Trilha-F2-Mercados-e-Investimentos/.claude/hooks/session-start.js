'use strict';
// SessionStart: runs when a chat starts, is resumed, cleared or compacted.
// In classroom mode it registers the chat against the current unit and injects
// the course state (where the learner is, their notes, what to load). In build
// mode it injects where the construction stopped. It never blocks: any error
// becomes one line of context and the session goes on.
const { readStdin } = require('../scripts/lib/util');

async function main() {
  if (process.env.COURSE_EVALUATOR) return; // the fluency judge runs bare
  const input = await readStdin();
  const S = require('../scripts/lib/syllabus');
  const course = S.loadCourse();

  if (course.mode === 'classroom') {
    const map = S.loadMap();
    if (map && S.lessons(map).length && (input.source || 'startup') !== 'compact') {
      const St = require('../scripts/lib/state');
      const s = St.load();
      St.registerSession(s, map, input);
      St.save(s);
    }
  }

  const text = require('../scripts/lib/context').context();
  process.stdout.write(JSON.stringify({
    hookSpecificOutput: { hookEventName: 'SessionStart', additionalContext: text },
  }));
}

main().catch((err) => {
  process.stdout.write(JSON.stringify({
    hookSpecificOutput: {
      hookEventName: 'SessionStart',
      additionalContext: `Course harness: the session-start hook failed (${err.message}). Run \`node .claude/scripts/course.js status\` to read the state, and mention the failure to the learner in one line.`,
    },
  }));
});
