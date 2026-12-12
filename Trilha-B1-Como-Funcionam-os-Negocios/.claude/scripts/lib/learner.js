'use strict';
// course/learner.md: the tutor's memory of this learner between lessons.
// At most MAX notes, each one something that changes how the tutor teaches.
// The learner can read the file and ask for any note to be fixed or removed.
const fs = require('fs');
const P = require('./paths');
const { readText } = require('./util');

const MAX = 7;
const KEY = /^[a-z0-9][a-z0-9-]{0,29}$/;

const HEADER = {
  pt: `# O que o seu tutor anotou sobre você

Esta é a memória do tutor entre as aulas. Fica só no seu computador. Serve para
ele lembrar quem você é e ajustar como ensina. Cabem no máximo ${MAX} anotações:
para escrever uma nova, ele apaga uma antiga. Se algo aqui estiver errado ou já
não valer, diga na próxima aula e ele corrige.
`,
  en: `# What your tutor noted about you

This is the tutor's memory between lessons. It stays on your computer. It exists
so the tutor remembers who you are and adapts how it teaches. It holds at most
${MAX} notes: to write a new one, it deletes an old one. If something here is
wrong or no longer true, say so in the next lesson and it will be fixed.
`,
};

// Each note: "## key", then "*where · date*", then the text.
function parse() {
  const md = readText(P.LEARNER, '') || '';
  const notes = [];
  let cur = null;
  for (const line of md.split(/\r?\n/)) {
    const h = /^##\s+([a-z0-9][a-z0-9-]*)\s*$/.exec(line);
    if (h) { cur = { key: h[1], meta: '', body: [] }; notes.push(cur); continue; }
    if (!cur) continue;
    if (!cur.meta && /^\*.*\*$/.test(line.trim())) { cur.meta = line.trim(); continue; }
    cur.body.push(line);
  }
  return notes.map((n) => ({ key: n.key, meta: n.meta, text: n.body.join('\n').trim() }));
}

function write(notes, language) {
  const head = HEADER[language] || HEADER.en;
  const body = notes.map((n) => `## ${n.key}\n${n.meta}\n\n${n.text}\n`).join('\n');
  fs.writeFileSync(P.LEARNER, `${head}\n${body}`);
}

function setNote(key, text, { where, language }) {
  if (!KEY.test(key)) throw new Error(`invalid key "${key}": use lowercase letters, digits and hyphens (max 30)`);
  const clean = String(text || '').trim();
  if (!clean) throw new Error('empty note');
  const notes = parse();
  const date = new Date().toISOString().slice(0, 10);
  const meta = `*${where || '—'} · ${date}*`;
  const existing = notes.find((n) => n.key === key);
  if (existing) {
    existing.meta = meta;
    existing.text = clean;
  } else {
    if (notes.length >= MAX) {
      const list = notes.map((n) => `  - ${n.key}: ${n.text.split('\n')[0].slice(0, 90)}`).join('\n');
      throw new Error(`learner notes are full (${MAX}). Delete the one that matters least now with \`note <key> --delete\`, or rewrite one under its key:\n${list}`);
    }
    notes.push({ key, meta, text: clean });
  }
  write(notes, language);
  return { replaced: !!existing, count: notes.length };
}

function deleteNote(key, language) {
  const notes = parse();
  const kept = notes.filter((n) => n.key !== key);
  if (kept.length === notes.length) throw new Error(`no note "${key}". Existing: ${notes.map((n) => n.key).join(', ') || '(none)'}`);
  write(kept, language);
  return kept.length;
}

module.exports = { MAX, parse, setNote, deleteNote };
