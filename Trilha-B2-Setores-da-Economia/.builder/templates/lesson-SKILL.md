---
name: lesson-<id-with-hyphens>
description: Unit <id>, <title>. <One line of what it covers.> Load only when the course state says this unit is current.
user-invocable: false
---

# Unit <id> — <title>

## Goal

<What the learner can DO at the end, observably. One short paragraph.>

<Fluency: yes — a transfer task judged at the end. | Fluency: no.>

## Sources

- [<slug> pp.<a>-<b>] — <role: primary / full proofs / alternative / exercises>.
- [<slug> p.<n>] — <…>.

<Pages to read visually, if any: "p.N: the extract garbles X; read the original page.">

## Background for the tutor

<The spine: what is defined, what is proved, what each result is for, and the order in which to make the learner derive it.>

<Exact statements in the material's notation, with citations.>

<The key step of each important proof/derivation — where to pause and ask.>

<Examples, and the non-examples that show why each hypothesis is there.>

<Misconceptions: concrete, each with how to surface it.>

<Analogies that work, and where they break.>

<Errata and traps in the material; notation differences between sources.>

<Anything beyond the materials, flagged.>

## Milestones

`node .claude/scripts/course.js milestone <id> <milestone-id>`:

- `<milestone-id>`: <what the learner has when it closes>. *<Prediction, before | Concept, after | Application>:* <the question or scenario>. Hunts: <the misconception>.
- `<milestone-id>`: <…>.
- `<milestone-id>`: <…>. *<type>:* <…>. Hunts: <…>.

## Fluency

<The task, concrete, a NEW case. Its statement in full if it comes from a list.>

<How it is done (paper + photo / typed) and what help the tutor may give.>

**Passes if:** <parts the judge checks one by one:>
1. <…>
2. <…>

**Doesn't pass if:** <realistic false positives.>

**Expected answer:** <solution or key points; acceptable alternative routes.>

<For a second attempt: how to pick a new task.>

## Animations

<Only when the map says visuals: true; otherwise delete this section.>

Spec: `media/lesson-<id-with-hyphens>/visuals.json`.

- `<animation-id>` — milestone `<milestone-id>`, <open | confirm>: <when to bring it in>.

## Out of scope

<What belongs to other units (by id) and should be parked.>

## Next

Unit <next id> — <next title>. Leave the learner with: <one question this unit raises and the next answers>.
