---
name: revisit
description: Spaced revisit of past units by reconstruction — the learner rebuilds a key result from a blank page, weakest topics first. Use when the learner types /revisit, asks to review or revise past lessons, or asks to be quizzed on earlier material.
---

# /revisit

Reconstruction, not rereading. Rereading a summary produces recognition, which feels like knowing; rebuilding it from nothing is what shows — and strengthens — the knowing.

1. **Pick what to revisit.** If the learner named a unit or topic, that one. Otherwise read the summaries in `notes/` of concluded units and pick by weight: the stumbles ("Where you stumbled"), units whose fluency was not passed or skipped (`node .claude/scripts/course.js status --json`), and older units over recent ones. Offer two or three options in one line and let them choose.
2. **Blank page.** Ask them to rebuild one key result of that unit — a statement and its proof, a derivation, a method and why each step is there — without looking. Paper and photo is fine.
3. **Examine.** Find the first gap: a missing hypothesis, a step asserted without reason, a definition remembered wrong. Ask about it before correcting (the tutor's method applies). If it's sound, push one step further: a variation, a counterexample when a hypothesis is dropped, an application to a new case.
4. **Close in two lines:** what stood up, what to come back to. If something important didn't stand up, rewrite or add a learner note with the action ("revisit X at the start of the next unit").

This does not change progress: no milestones, no conclude, no evaluate. It can run in the middle of a unit's chat; when it ends, return to where the unit was.
