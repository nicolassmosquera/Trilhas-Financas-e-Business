# Writing a unit skill

You are writing the skill the tutor loads to teach **one unit** of this course. The tutor already knows *how* to teach (the `tutor` skill: Socratic method, question types, milestones, fluency judged by a second Claude, summary, closing). Your skill tells it **what** to teach in this unit, **where the learner will go wrong**, and **how the learner proves they can transfer it**. Read `.claude/skills/tutor/SKILL.md` once before you start, so you write for that tutor and don't repeat it.

The quality of the course is decided here. A generic unit — a chapter summary with questions bolted on — produces a generic tutor. What makes a unit good is the knowledge a great teacher has and a textbook doesn't write down: the order in which the idea should be *derived*, where students' intuitions break, which example opens the door, which counterexample closes it.

## Two rules that reviews keep catching

1. **Language.** Everything inside the skill is in the course's **authoring language** (`course.json` → `authoring_language`; the builder also names it when it spawns you) — even when this guide, the template and your own reasoning are in English. Only the fixed section headings stay in English.
2. **No leaks.** The exercise that proves transfer must reach the learner unsolved. So:
   - the unit's own fluency task is **never solved, worked through or hinted at** anywhere else in the skill: not in the background, not as a milestone question, not as an example — and not a near-copy with the numbers changed;
   - an exercise that belongs to **another** unit (its fluency, or a practice unit's set) is never used here at all. The plan's `exercise_allocation` says which exercise belongs to which unit; if an exercise you want to use is allocated elsewhere, pick another or ask the builder.

## Before writing

1. Read the unit's map entry, the course.json (audience, prerequisites, own-knowledge and exercise policies), the plan's decisions, and the titles and scope of the previous and next units (so you know what is already known and what is out of scope).
2. **Read the sources.** The extracts (`materials/extracted/<slug>.md`), at the cited pages — never the PDFs whole. Read the primary source whole for this unit (a slide deck is short); read secondary sources at the relevant sections. When a passage in the extract is incoherent — garbled formula, symbols out of order, a statement that doesn't parse, an example that doesn't compute — or the catalog notes flag the page, **look at the original page** (`Read` the PDF file with `pages: "N"`, one page at a time) and trust what you see. Then **write what you read back into the extract**: replace that page's text with a faithful transcription (source notation, LaTeX math) starting with `<!-- transcribed from page image -->`, so the reviewer and the tutor never pay for that image again. Pages already marked that way are faithful: don't reopen them. If a cited page isn't in the extract at all (outside `extracted_pages`), report it instead of reading the book around it. Note every page you had to read visually: report them.
3. **Check the mathematics** (or the technical content) yourself. Materials have errors. If a definition, example or exercise answer is wrong, the skill must say so to the tutor, with the correction.

## The skill

Use `.builder/templates/lesson-SKILL.md`. Section headings are **fixed and in English** (the CLI and the judge parse them: `## Goal`, `## Sources`, `## Background for the tutor`, `## Milestones`, `## Fluency`, `## Out of scope`, `## Next`). Everything inside them is in the course's **authoring language**. Write to the tutor, in second person ("you"), in prose; lists only for milestones and sources.

### Frontmatter

```yaml
---
name: lesson-2-3
description: Unit 2.3, <title>. <One line of what it covers.> Load only when the course state says this unit is current.
user-invocable: false
---
```

### `## Goal`

What the learner can **do** at the end, observably — not "understands X". "Decides whether a sum of subspaces is direct, by the intersection or by dimensions, and proves it in a new case" is a goal. One short paragraph. Then one line: whether the unit has a fluency task.

### `## Sources`

The citations the tutor will open, each with its role:

```
- [aula03 pp.1-22] — the slides of this class: primary; definitions and notation come from here.
- [apostila pp.31-38] — the handout: full proofs of the theorems on slides 10–14.
- [lima pp.40-44] — alternative treatment, good for the dimension formula.
- [lista04 p.1] — exercises 1–6 are about this unit.
```

Format exactly `[slug p.N]` or `[slug pp.N-M]`, slugs from `materials/index.json`, N the PDF page index. `validate` rejects anything else. Add a line about pages the tutor should read visually ("p.4: the extract scrambles the chain of direct sums; read the original").

### `## Background for the tutor`

This is the content, written for a tutor who will *derive it with the learner*, not recite it. It is the longest section. Cover, in prose:

- **The spine:** the logical order of the unit — what is defined, what is proved, what each result is *for*. The order in which the tutor should make the learner discover things, which is not always the material's order of presentation (say so when you deviate, and why).
- **Exact statements** of the definitions and theorems, in the material's notation, with citations. The tutor will need the precise wording; paraphrase loses hypotheses.
- **The key steps** of the important proofs/derivations: which step is the idea (where the tutor pauses and asks), which steps are routine.
- **Examples and counterexamples:** the material's, with citations, plus the ones that teach best. Especially *non-examples* that show why each hypothesis is there.
- **Misconceptions:** where learners go wrong here, concretely. "Thinks U ∪ W is a subspace"; "confuses U ⊕ W = V with U ∩ W = {0}"; "believes a set of vectors spanning V must be a basis". Each with how to surface it (a question or a case that makes the misconception produce a wrong prediction). This is the most valuable paragraph of the skill; generic skills don't have it.
- **Analogies that work**, and where they break. The tutor will pick from the learner's background; give it material to work with.
- **Errata and traps in the material:** wrong statements, typos in formulas, notation that changes between sources ("the handout writes ⟨u,v⟩, the book (u|v)"; "the slides use K for the field").
- **What's from you:** if you add anything beyond the materials (a classic example, an intuition, a connection), flag it with a short marker like *(fora do material)* / *(beyond the material)* so the tutor can say so.

Length: as long as the content needs and no longer. A typical unit: 400–1200 words here. Don't restate the tutor skill's method.

### `## Milestones`

Three to six, in teaching order. The intro line gives the command:

```
`node .claude/scripts/course.js milestone 2.3 <id>`:

- `soma-de-subespacos`: the learner knows why U ∪ W fails and U + W is the smallest subspace containing both. *Prediction, before:* is U ∪ W a subspace? Hunts: the belief that union preserves the structure.
- `soma-direta`: … *Concept, after:* … Hunts: …
- `formula-das-dimensoes`: …
- `aplicacao`: … *Application:* … Hunts: …
```

Each milestone: the id (lowercase, hyphens; same ids, same order as map.json), what the learner has when it closes (one sentence), and — on some of them, not all — **one marked question**: its type (*Prediction, before* / *Concept, after* / *Application*), the question or the scenario, and what it hunts (the misconception). At most one prediction per unit, and only where the learner has a prior intuition. Two or three marked questions per unit is typical; the tutor asks others when it reads confusion.

Avoid recitation questions ("define X", "state the theorem"). Good questions make the learner *produce*: a consequence, a counterexample when a hypothesis is dropped, the next step of a derivation, a decision in a new case.

### `## Fluency` (when the map says fluency: true)

The transfer task, done by the learner alone, judged by a second Claude that reads the transcript. Write it for both readers: the tutor who gives it, and the judge who applies the condition.

```
<The task: what the tutor gives the learner. Concrete. A NEW case, not one from the lesson or the slides' worked examples. If the exercise policy says "an exercise from the list", name it: [lista04 p.1], exercise 5 — and give its statement here so the tutor doesn't depend on reading it.>

<How it's done: on paper with a photo, typed, both. What the tutor may and may not give as help.>

**Passes if:** <the condition, as a list of parts the judge can check one by one. Each part observable in the transcript.>

**Doesn't pass if:** <the common ways an attempt looks right and isn't: a proof by example; a correct answer with an unjustified step; the definition recited instead of applied.>

**Expected answer:** <the solution, or its key points, for the tutor and the judge. For proofs: the essential steps and the one that carries the idea. Mark acceptable alternative routes.>
```

The condition is the standard the judge applies, so it must be **precise and fair**: everything it requires was taught in the unit; nothing it requires is a matter of taste; partial credit isn't a thing (each part met or not). Prefer two to four parts. If the exercise policy allows the tutor to pick another exercise when the learner wants a second attempt, say how to choose it ("another from [lista04 p.1], exercises 5–8").

Practice units: the fluency is usually one exercise of the set solved without help; say which and why.

### `## Animations` (when the map says visuals: true)

Write the animations first, per `.builder/guide/visuals.md`. Then list them here, one line each, in scroll order: `` `id` `` — the milestone it serves, `open` or `confirm`, and when exactly to bring it in ("after they predict whether the right sum also converges"). The spec (`media/lesson-<id>/visuals.json`) holds the rest; the tutor reads it. Don't repeat the tutor's rules for using them.

### `## Out of scope`

One or two lines: what belongs to other units (with their ids), so the tutor doesn't drift into it, and what the learner might ask that should be parked.

### `## Next`

The next unit's id and title, and one question to leave with the learner — something this unit raises and the next answers.

## references.md (optional)

Only if there is something genuinely worth it beyond the course's own materials: a specific chapter of a classic book, a short video that shows what the slides can't, an interactive visualization. Use `.builder/templates/references.md`. **Never include a URL you haven't verified** in this session (opened and checked that it is what you say). Without verification, cite the book chapter without a link, or leave it out. Fewer, better references.

## Report back

When done, report to the builder in **at most three lines**: (1) files written, and the animations rendered and checked, if any; (2) pages read visually, and errors found in the material — with the corrections in the skill itself, not in the report; (3) open questions for the creator (including anything that would not render), or "none". The builder's context is shared by every unit of the course: a long report there costs more than the details are worth.
