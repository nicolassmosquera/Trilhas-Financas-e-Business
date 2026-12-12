# Syllabus: course.json and map.json

## course/course.json

Fill every field from the creation chat. Keep `mode` as `build` — only `finalize` flips it.

```json
{
  "mode": "build",
  "title": "Álgebra Linear",
  "subject": "Linear algebra (vector spaces, linear maps, inner products, diagonalization)",
  "description": "Three to five sentences the tutor uses to present the course in unit 0: what it covers, built on which materials, for whom.",
  "audience": "Undergraduate engineering students preparing for the course exams.",
  "prerequisites": ["Matrix operations and Gaussian elimination", "Basic proof techniques: induction, contradiction"],
  "languages": ["pt", "en"],
  "authoring_language": "pt",
  "own_knowledge": "moderate",
  "exercises": "Prose: the exercise and fluency policy agreed with the creator, as the tutor should understand it.",
  "evaluator": { "model": "opus", "effort": null, "timeout_seconds": 300 },
  "harness_version": "0.1.0"
}
```

`own_knowledge`: `strict` (materials only; beyond them only to correct an error, flagged), `moderate` (materials lead; your knowledge fills gaps and gives second angles, flagged), `free` (use whatever teaches best; the materials remain the reference for notation and scope).

## course/map.json

```json
{
  "version": 1,
  "modules": [
    { "id": "1", "title": "Espaços vetoriais" },
    { "id": "2", "title": "Transformações lineares" }
  ],
  "lessons": [
    {
      "id": "0",
      "title": "Boas-vindas",
      "kind": "onboarding",
      "module": null,
      "milestones": ["welcome", "how-it-works", "background", "goals-and-pace"],
      "fluency": false
    },
    {
      "id": "1",
      "title": "Espaços vetoriais",
      "kind": "lesson",
      "module": "1",
      "milestones": ["axiomas", "exemplos-e-nao-exemplos", "consequencias-dos-axiomas"],
      "fluency": true,
      "visuals": true,
      "sources": ["aula01", "apostila pp.1-8"],
      "covers": "One line: what the unit covers. For the creator and the builder; the tutor reads the skill."
    },
    {
      "id": "P1",
      "title": "Prática — Lista 2",
      "kind": "practice",
      "module": "1",
      "milestones": ["exercicio-a", "exercicio-b"],
      "fluency": true,
      "sources": ["lista02"]
    }
  ]
}
```

- **Order** of `lessons` is the order of the course. The learner moves to the next not-yet-done unit after each `conclude`.
- **`id`**: short and stable. `"0"`, `"1"` … for lessons following numbered slides (match the material's numbering when it exists: slide deck "aula 7" → unit `"7"`); `"2.3"` for module.unit designs; `"P1"` for practices. The skill lives at `.claude/skills/lesson-<id with non-alphanumerics as hyphens, lowercase>/` (`2.3` → `lesson-2-3`, `P1` → `lesson-p1`). **Never renumber after the course is in use**: progress is keyed by id.
- **Unit 0** is always the onboarding entry exactly as above (title in the authoring language). Its skill already exists.
- **`kind`**: `onboarding` (only unit 0), `lesson` (teaches; has a summary), `practice` (solving exercises; no summary), `review` (revisits a module; has a summary).
- **`milestones`**: the ids, in order, exactly as in the skill's `## Milestones` section. Lowercase, digits, hyphens. Three to six per unit is typical.
- **`fluency`**: true if the unit ends with a judged transfer task (the skill must then have `## Fluency` with a `**Passes if:**` line).
- **`visuals`**: optional, `true` when the unit gets animations (`media/lesson-<id>/`, see `visuals.md`). Omit it otherwise. `validate` checks the two agree.
- **`sources`** and **`covers`**: informational, for planning and review. The authoritative citations are inside the skill.
- **`module`**: optional grouping, shown to the tutor. Use `null` when the course has no modules.

## Sizing units

A unit is one chat: about 45–90 minutes of Socratic dialogue, which is far less content than a 90-minute lecture — a lecture *states* things, a Socratic unit makes the learner *derive* them. Rules of thumb:

- One slide deck of a typical class (15–30 slides) → one unit, unless it is very dense; then two (`7` and `7b`, or split by milestone groups), only with the creator's agreement when following the materials 1:1.
- A book chapter → usually two to four units.
- Three to six milestones; if you need eight, it's two units.
- Practice units: three to five exercises chosen to cover the unit's methods, not the whole list.
