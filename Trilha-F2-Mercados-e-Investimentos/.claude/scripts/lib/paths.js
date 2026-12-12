'use strict';
// Every path the harness touches, resolved from the repository root. Hooks and
// the CLI run with the project root as cwd, but nothing here depends on that.
const path = require('path');

const ROOT = path.resolve(__dirname, '..', '..', '..');

module.exports = {
  ROOT,
  COURSE: path.join(ROOT, 'course', 'course.json'),
  MAP: path.join(ROOT, 'course', 'map.json'),
  STATE: path.join(ROOT, 'course', 'state.json'),
  LEARNER: path.join(ROOT, 'course', 'learner.md'),
  TMP: path.join(ROOT, 'course', 'tmp'),
  NOTES: path.join(ROOT, 'notes'),
  SKILLS: path.join(ROOT, '.claude', 'skills'),
  RUBRIC: path.join(ROOT, '.claude', 'evaluator', 'rubric.md'),
  MATERIALS: path.join(ROOT, 'materials'),
  MATERIALS_INDEX: path.join(ROOT, 'materials', 'index.json'),
  MEDIA: path.join(ROOT, 'media'),
  BUILDER: path.join(ROOT, '.builder'),
  PLAN: path.join(ROOT, '.builder', 'plan.json'),
  CLAUDE_MD: path.join(ROOT, 'CLAUDE.md'),
  BUILDER_CLAUDE_MD: path.join(ROOT, '.builder', 'CLAUDE.builder.md'),
  CLASSROOM_TEMPLATE: path.join(ROOT, '.builder', 'templates', 'CLAUDE.classroom.md'),
};
