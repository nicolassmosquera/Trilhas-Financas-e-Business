'use strict';
// Mechanical checks on a built course: course.json, map.json, the lesson
// skills and the material citations must agree with each other. The builder
// runs this until it is clean; `finalize` refuses to run while it has errors.
const fs = require('fs');
const path = require('path');
const P = require('./paths');
const S = require('./syllabus');
const { readJSON } = require('./util');

const KINDS = ['onboarding', 'lesson', 'practice', 'review'];
const MID = /^[a-z0-9][a-z0-9-]*$/;
const CITE = /\[([a-z0-9][a-z0-9-]*)\s+pp?\.\s*(\d+)(?:\s*[-–]\s*(\d+))?\]/g;

// "1-12, 40-88, 95" → [[1,12],[40,88],[95,95]]; "all" or missing → null (no limit).
function extractedRanges(m) {
  const spec = m.extracted_pages;
  if (spec == null || spec === 'all' || spec === '') return null;
  const out = [];
  for (const part of String(spec).split(',')) {
    const r = /^\s*(\d+)\s*(?:[-–]\s*(\d+))?\s*$/.exec(part);
    if (r) out.push([Number(r[1]), Number(r[2] || r[1])]);
  }
  return out.length ? out : null;
}

function validate() {
  const errors = [];
  const warnings = [];
  const err = (m) => errors.push(m);
  const warn = (m) => warnings.push(m);

  // --- course.json
  let course = {};
  try { course = readJSON(P.COURSE); } catch (e) { err(`course/course.json: ${e.message}`); }
  if (!course.title) err('course.json: "title" is empty');
  if (!Array.isArray(course.languages) || !course.languages.length) err('course.json: "languages" must list at least one language code');
  if (!course.authoring_language) warn('course.json: "authoring_language" is empty (the language the lesson skills are written in)');

  // --- materials/index.json
  let materials = [];
  try { materials = readJSON(P.MATERIALS_INDEX, []); } catch (e) { err(`materials/index.json: ${e.message}`); }
  const bySlug = new Map();
  for (const m of Array.isArray(materials) ? materials : []) {
    if (!m.slug) { err('materials/index.json: an entry has no "slug"'); continue; }
    if (bySlug.has(m.slug)) err(`materials/index.json: duplicate slug "${m.slug}"`);
    bySlug.set(m.slug, m);
    if (m.file && !fs.existsSync(path.join(P.ROOT, m.file))) warn(`materials: "${m.slug}" points to missing file ${m.file}`);
    if (m.extracted && !fs.existsSync(path.join(P.ROOT, m.extracted))) err(`materials: "${m.slug}" points to missing extract ${m.extracted}`);
    if (m.extracted_pages != null && m.extracted_pages !== 'all' && !extractedRanges(m)) err(`materials: "${m.slug}" has an unreadable "extracted_pages" (${m.extracted_pages}); use e.g. "1-12, 40-88" or "all"`);
  }

  // --- map.json
  let map = null;
  try { map = S.loadMap(); } catch (e) { err(`course/map.json: ${e.message}`); }
  const L = S.lessons(map);
  if (!map) err('course/map.json is missing');
  else if (!L.length) err('course/map.json has no lessons');

  const moduleIds = new Set((map && Array.isArray(map.modules) ? map.modules : []).map((m) => String(m.id)));
  const seen = new Set();
  const seenSkills = new Set();
  L.forEach((l, i) => {
    const where = `map lesson #${i + 1} (${l.id})`;
    if (l.id == null || String(l.id).trim() === '') { err(`${where}: missing "id"`); return; }
    const id = String(l.id);
    if (seen.has(id)) err(`${where}: duplicate id`);
    seen.add(id);
    const sk = S.skillName(id);
    if (seenSkills.has(sk)) err(`${where}: id maps to the same skill name as another lesson (${sk})`);
    seenSkills.add(sk);
    if (!l.title) err(`${where}: missing "title"`);
    if (l.kind && !KINDS.includes(l.kind)) err(`${where}: kind "${l.kind}" is not one of ${KINDS.join(', ')}`);
    if (l.module != null && moduleIds.size && !moduleIds.has(String(l.module))) err(`${where}: module "${l.module}" is not in map.modules`);
    if (typeof l.fluency !== 'boolean') err(`${where}: "fluency" must be true or false`);
    const ms = Array.isArray(l.milestones) ? l.milestones : null;
    if (!ms) err(`${where}: "milestones" must be an array`);
    else {
      if (!ms.length) warn(`${where}: no milestones`);
      for (const m of ms) if (!MID.test(String(m))) err(`${where}: milestone id "${m}" must be lowercase letters, digits, hyphens`);
      if (new Set(ms).size !== ms.length) err(`${where}: duplicate milestone ids`);
    }

    // --- the lesson skill
    const md = S.readSkill(id);
    if (!md) { err(`${where}: skill missing at .claude/skills/${sk}/SKILL.md`); return; }
    const fm = S.frontmatter(md);
    if (!fm) err(`${sk}: no YAML frontmatter`);
    else {
      if (fm.name !== sk) err(`${sk}: frontmatter name is "${fm.name}", expected "${sk}"`);
      if (!fm.description) err(`${sk}: frontmatter has no description`);
      if (fm['user-invocable'] !== 'false') warn(`${sk}: add "user-invocable: false" so lessons don't clutter the / menu`);
    }
    if (!S.section(md, 'Goal')) err(`${sk}: no "## Goal" section`);
    const skillMs = S.milestoneIds(md);
    if (ms) {
      const missing = ms.filter((m) => !skillMs.includes(m));
      const extra = skillMs.filter((m) => !ms.includes(m));
      if (missing.length) err(`${sk}: milestones in map but not in skill: ${missing.join(', ')}`);
      if (extra.length) err(`${sk}: milestones in skill but not in map: ${extra.join(', ')}`);
      if (!missing.length && !extra.length && ms.join() !== skillMs.join()) warn(`${sk}: milestone order differs between map and skill`);
    }
    const flu = S.section(md, 'Fluency');
    if (l.fluency === true) {
      if (!flu) err(`${sk}: map says fluency=true but the skill has no "## Fluency" section`);
      else if (!/\*\*Passes if:\*\*/.test(flu)) err(`${sk}: the Fluency section has no "**Passes if:**" line (the judge needs it)`);
    } else if (l.fluency === false && flu) {
      warn(`${sk}: has a Fluency section but map says fluency=false`);
    }
    if (i < L.length - 1 && l.kind !== 'onboarding' && !S.section(md, 'Next')) warn(`${sk}: no "## Next" section`);

    // --- animations
    checkVisuals(l, id, sk, ms, md, err, warn);

    // --- material citations
    let c;
    CITE.lastIndex = 0;
    while ((c = CITE.exec(md))) {
      const [, slug, a, b] = c;
      const m = bySlug.get(slug);
      if (!m) { err(`${sk}: cites unknown material "${slug}" (${c[0]})`); continue; }
      const pages = Number(m.pages) || null;
      const hi = Number(b || a);
      if (pages && hi > pages) err(`${sk}: ${c[0]} is past the end of "${slug}" (${pages} pages)`);
      if (b && Number(b) < Number(a)) err(`${sk}: ${c[0]} has a reversed page range`);
      // Books are extracted only where the syllabus cites them: a citation
      // outside those pages means the tutor would have no text there.
      const got = extractedRanges(m);
      if (got) {
        const lo = Number(a);
        const outside = [];
        for (let n = lo; n <= hi; n++) if (!got.some(([x, y]) => n >= x && n <= y)) outside.push(n);
        if (outside.length) warn(`${sk}: ${c[0]} cites page(s) of "${slug}" that were not extracted (${outside.length === hi - lo + 1 ? 'all of them' : outside.slice(0, 6).join(', ') + (outside.length > 6 ? '…' : '')}); extend the extract (build.js text/local --pages) or fix the citation`);
      }
    }
  });

  if (L.length && !(String(L[0].id) === '0' && L[0].kind === 'onboarding')) {
    warn('the first unit is not lesson "0" of kind "onboarding" (the static onboarding lesson)');
  }

  // Lesson skills nobody points to.
  try {
    for (const dir of fs.readdirSync(P.SKILLS)) {
      if (dir.startsWith('lesson-') && !seenSkills.has(dir)) warn(`.claude/skills/${dir} is not referenced by map.json`);
    }
  } catch { /* no skills dir */ }
  try {
    for (const dir of fs.readdirSync(P.MEDIA)) {
      if (dir.startsWith('lesson-') && !seenSkills.has(dir)) warn(`media/${dir} is not referenced by map.json`);
    }
  } catch { /* no media dir */ }

  return { errors, warnings, lessons: L.length };
}

// A unit's animations (media/lesson-<id>/): the spec, the rendered files and
// the skill must agree. See .builder/guide/visuals.md.
const MOMENTS = ['open', 'confirm'];
function checkVisuals(l, id, sk, ms, md, err, warn) {
  const dir = path.join(P.MEDIA, sk);
  const specFile = path.join(dir, 'visuals.json');
  const rel = `media/${sk}`;
  const has = fs.existsSync(specFile);
  if (l.visuals === true && !has) { err(`${rel}/visuals.json missing (map says visuals=true for unit ${id})`); return; }
  if (!has) return;
  if (l.visuals !== true) warn(`${rel}/visuals.json exists but map doesn't say "visuals": true for unit ${id}`);

  let spec;
  try { spec = readJSON(specFile); } catch (e) { err(`${rel}/visuals.json: ${e.message}`); return; }
  const segs = Array.isArray(spec.segments) ? spec.segments : [];
  if (!segs.length) err(`${rel}/visuals.json: no animations in "segments"`);
  if (!fs.existsSync(path.join(P.MEDIA, 'lib', 'aula.js'))) err('media/lib/aula.js missing (the animation runtime)');
  if (!fs.existsSync(path.join(dir, 'index.html'))) err(`${rel}/index.html missing (render_manim.py writes it)`);

  const ids = new Set();
  const block = S.section(md, 'Animations');
  if (!block) err(`${sk}: unit has animations but the skill has no "## Animations" section`);
  for (const s of segs) {
    const w = `${rel}: animation "${s.id}"`;
    if (!s.id || !MID.test(String(s.id))) { err(`${rel}: animation id "${s.id}" must be lowercase letters, digits, hyphens`); continue; }
    if (ids.has(s.id)) err(`${w}: duplicate id`);
    ids.add(s.id);
    if (!s.title) err(`${w}: no "title" (the mini-map label)`);
    if (!s.video || !fs.existsSync(path.join(dir, s.video))) err(`${w}: video "${s.video}" missing — render it`);
    if (!s.source || !fs.existsSync(path.join(dir, s.source))) err(`${w}: scene source "${s.source}" missing`);
    if (!s.scene) err(`${w}: no "scene" (the manim class)`);
    if (ms && !ms.includes(s.milestone)) err(`${w}: milestone "${s.milestone}" is not one of unit ${id}'s`);
    if (!MOMENTS.includes(s.moment)) err(`${w}: "moment" must be ${MOMENTS.join(' or ')}`);
    if (s.moment === 'confirm' && !s.show_after) warn(`${w}: moment "confirm" without "show_after" (the prediction to ask first)`);
    if (!s.tutor_after) warn(`${w}: no "tutor_after" question`);
    const ch = Array.isArray(s.chapters) ? s.chapters : [];
    if (!ch.length) err(`${w}: no chapters`);
    if (typeof s.duration !== 'number' || ch.some((c) => typeof c.t !== 'number')) err(`${w}: not rendered (no duration / chapter times) — run render_manim.py`);
    if (block && !block.includes('`' + s.id + '`')) warn(`${sk}: "## Animations" doesn't list \`${s.id}\``);
  }
}

module.exports = { validate };
