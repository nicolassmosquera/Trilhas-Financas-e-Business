'use strict';
// The course as data: course.json (identity and policies), map.json (the
// ordered lessons) and the lesson skills. Also the small Markdown parsing the
// CLI needs to read a lesson skill's fixed sections.
const fs = require('fs');
const path = require('path');
const P = require('./paths');
const { readJSON, readText } = require('./util');

const loadCourse = () => readJSON(P.COURSE, {});
const loadMap = () => readJSON(P.MAP, null);
const lessons = (map) => (map && Array.isArray(map.lessons) ? map.lessons : []);
const find = (map, id) => lessons(map).find((l) => String(l.id) === String(id)) || null;

// Lesson "2.3" → skill "lesson-2-3". Skill names allow only [a-z0-9-].
function skillName(id) {
  return 'lesson-' + String(id).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}
const skillPath = (id) => path.join(P.SKILLS, skillName(id), 'SKILL.md');
const notesPath = (id) => path.join(P.NOTES, `${skillName(id)}.md`);
const relNotesPath = (id) => path.relative(P.ROOT, notesPath(id)).split(path.sep).join('/');

function moduleTitle(map, lesson) {
  if (!lesson || lesson.module == null || !map || !Array.isArray(map.modules)) return null;
  const m = map.modules.find((x) => String(x.id) === String(lesson.module));
  return m ? m.title : null;
}

function label(lesson) {
  return lesson ? `${lesson.id} — ${lesson.title}` : '(none)';
}

// --- Markdown helpers for lesson skills -------------------------------------

function frontmatter(md) {
  const m = /^---\r?\n([\s\S]*?)\r?\n---/.exec(md || '');
  if (!m) return null;
  const out = {};
  for (const line of m[1].split(/\r?\n/)) {
    const kv = /^([A-Za-z0-9_-]+):\s*(.*)$/.exec(line);
    if (kv) out[kv[1]] = kv[2].trim();
  }
  return out;
}

// Body of "## <heading>" up to the next "## " heading. Case-insensitive.
function section(md, heading) {
  if (!md) return null;
  const lines = md.split(/\r?\n/);
  const start = lines.findIndex((l) => new RegExp(`^##\\s+${heading}\\s*$`, 'i').test(l.trim()));
  if (start < 0) return null;
  const body = [];
  for (let i = start + 1; i < lines.length; i++) {
    if (/^##\s+/.test(lines[i])) break;
    body.push(lines[i]);
  }
  return body.join('\n').trim();
}

// Milestone ids are the backticked ids that open each bullet of "## Milestones".
function milestoneIds(md) {
  const body = section(md, 'Milestones');
  if (!body) return [];
  const ids = [];
  for (const line of body.split(/\r?\n/)) {
    const m = /^\s*[-*]\s+`([a-z0-9][a-z0-9-]*)`/.exec(line);
    if (m) ids.push(m[1]);
  }
  return ids;
}

const readSkill = (id) => readText(skillPath(id));
const skillExists = (id) => fs.existsSync(skillPath(id));

module.exports = {
  loadCourse, loadMap, lessons, find, skillName, skillPath, notesPath, relNotesPath,
  moduleTitle, label, frontmatter, section, milestoneIds, readSkill, skillExists,
};
