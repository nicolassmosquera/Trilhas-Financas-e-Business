# Reviewing a unit skill

You did not write these units. You are usually given **two or three units** (neighbours in the same module): review each one as the tutor who will have to teach from it tomorrow, and as the judge who will apply its fluency condition. Read `.builder/guide/lesson-authoring.md` (the standard) and `.claude/skills/tutor/SKILL.md` (the tutor they are written for) once; then, per unit, its skill and references, its map entry, and its sources at the cited pages.

Report, per unit: a verdict — **pass** (no problem that would hurt a lesson) or **fix** — and, for **fix** only, the problems, one line each: section · what's wrong · the fix. Nothing else: no summary of the unit, no praise. Don't rewrite the skills yourself.

**Re-review after a fix** is a diff check, not a full review: you get the earlier problem list and the changed sections; check that each problem is gone and that the change broke nothing around it (mathematics, milestone ids, the leak rule). Verdict as above.

## Checklist

**Faithful to the material**
- Definitions and theorems match the sources, with every hypothesis. Spot-check at least three statements against the cited pages of the extract; look at the original page only when the extract is doubtful there (flagged in the catalog notes, or not parsing). A page marked `<!-- transcribed from page image -->` is already the faithful version.
- Notation is the primary source's.
- Citations point to the right pages (spot-check two).
- Anything beyond the materials is flagged as such.
- The mathematics / technical content is correct: check the examples, the expected answer, and any claimed errata.

**Teachable (Socratic)**
- The background gives a *spine* to derive, not a list of facts; it says where to pause for the key step.
- There are concrete misconceptions, each with a way to surface it. Missing or generic misconceptions ("students may find this hard") → fix.
- Marked questions make the learner produce something; none is recitation; at most one prediction, placed where a prior intuition exists.
- Milestones are three to six, in teaching order, ids identical to map.json.
- Scope is right for one chat (45–90 minutes of dialogue) and doesn't trespass on neighboring units.

**Language and leaks** (the two most common failures — check them first)
- Everything inside the skill is in the authoring language (`course.json`); only the fixed section headings are in English.
- The fluency task is not solved, worked, hinted at or near-copied anywhere in the unit (background, milestone questions, examples).
- No exercise allocated to another unit (plan → `exercise_allocation`) is used; and across the units you were given, no two share an exercise.

**Fluency (if present)**
- The task is a *new* case — not a worked example from the lesson or the slides.
- The exercise policy from course.json is respected.
- "Passes if" splits into parts the judge can check one by one in a transcript; every part was taught in the unit; nothing is a matter of taste.
- "Doesn't pass if" names the realistic false positives.
- The expected answer is correct and complete enough for the judge to verify a different valid route.

**Animations (if the map says visuals: true)**
- Read `.builder/guide/visuals.md`. Look at every contact sheet in `.builder/work/frames/lesson-<id>/` (run `check_frames.py` if they are missing or older than the videos): nothing cut off at the edges, no overlaps, curves in front of fills, no black first frame, every region box on its object.
- The mathematics on screen is correct and uses the material's notation.
- Each animation serves its milestone; `moment` is right (`confirm` when a prediction should come first); `tutor_after` is a real question the animation does not answer by itself.
- It is worth animating (motion carries the idea) and it looks good: say so plainly if it is clumsy, crowded or static.
- The skill's `## Animations` section lists every animation id in the spec.

**Form**
- Fixed English section headings; content in the authoring language; frontmatter name `lesson-<id>`, `user-invocable: false`.
- `references.md` (if any): every link plausible and verified by the writer (if in doubt, open it); no filler references.
- `## Next` names the right next unit.
