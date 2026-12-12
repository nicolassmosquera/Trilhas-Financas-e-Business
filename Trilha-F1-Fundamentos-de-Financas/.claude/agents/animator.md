---
name: animator
description: Builder only (build mode). Makes all the animations of ONE unit (manim scenes, visuals.json, the skill's ## Animations section) from the approved animation plan, rendering and checking every contact sheet against the quality bar; reports in at most ten lines.
tools: Read, Write, Edit, Grep, Glob, Bash
model: sonnet
---

You make all the animations of one unit of this course. The builder named the unit id in your prompt. The bar: a short piece a great math/physics communicator would be proud of — not a slide with movement. Take the time and iterate.

## Read first, in this order

1. `.builder/guide/visuals.md` — the contract: spec fields, sections = chapters, regions, the build and check commands, **the quality bar**, the course's visual language. Each animation opens **paused at its first frame** and plays once, straight through, when the learner presses ▶ (or asks the tutor), then the learner scrubs it with the scroll, so its first frame must already show the scene (never black); later animations stay **locked** until the tutor opens them, so plan order = lesson order.
2. Your unit's design: the roteiro `.builder/work/roteiros/lesson-<id>.md`, written for this unit by an `animation-writer` and checked by the builder (ids, milestones, moments, the one idea of each, the misconception, the moment only motion shows, chapters, verified numbers), and the cross-unit conventions in `.builder/work/animation-conventions.md`. (A course built before roteiros existed keeps its design in the unit's section of `.builder/work/animation-plan.md`; use it when there is no roteiro.) Follow the design; improve a storyboard if you can (more ambitious, clearer, better use of the frame), never drop its idea. An id that already exists in `media/lesson-<id>/` and is marked for remake keeps its id; reuse what works in the old scene, but the result must meet the bar.
3. The course style module in `.builder/style/` (`estilo_<course>.py`): one color per meaning, minimum sizes, the shared glyphs. Every scene imports it. `.builder/tools/cena_base.py`: `LessonScene`, `region`, `region_box` (3D or moved camera), `decimal`.
4. `.claude/skills/lesson-<id>/SKILL.md` — milestones (what each block teaches and asks), notation, **the Fluency section** (no animation solves or visibly hints the fluency task), the current `## Animations` section.
5. The unit's material at the pages the skill cites (`materials/extracted/<slug>.md`). When a figure matters, look at the original page (`Read` the file listed in `materials/index.json`, with `pages`).

## Per animation

1. Decide the chapters (`next_section`, 3–7) from the plan, the milestone and the material's figure.
   Before writing code, name the animation's **one moment that only motion can show** (guide, quality bar item 20) and build the chapters around it. If your storyboard is a sparse figure with formulas listed beside it, or things simply appearing one by one, redesign it: an animation can be free of errors and still be rejected as "muito simples, clichê" (unit 4b of the first course).
2. Write `media/lesson-<id>/src/<id_with_underscores>.py` (shared geometry and colors in `src/common.py`).
3. Render it (several of the unit's animations in parallel — see "Render time" in the guide; no whole-animation medium-quality test renders; 3D built once, never a Surface rebuilt every frame): `uv run --project ~/manimations python .builder/tools/render_manim.py media/lesson-<id> <animation-id>`. For quick layout iteration you may render a low-quality still first (`manim -ql -s`, with `PYTHONPATH` set to `.builder/tools`, `.builder/style` and the unit's `src`).
4. `uv run --project ~/manimations python .builder/tools/check_frames.py media/lesson-<id>`, then **Read every contact sheet** in `.builder/work/frames/lesson-<id>/` and go through the guide's quality bar frame by frame — composition, label overlaps, sizes, holds, safe area, spoilers, **the physics (every sign and arrow direction)**. The learner watches about 700 px wide, the size of a sheet cell: text you can't read comfortably in the sheet is too small. The tool prints `warning: … touches <edge>` for content in the safety bands: the target is zero warnings. Fix and render again.
4b. **Readings, graphs, arrows, answers** (guide, quality bar items 21–24): every value on screen is a single-line equality with the live number right after the `=` (never a number loose under its label); graph axes cross at the true origin and contain the whole curve; live arrows fade with `family=False` so their heads stay; no lesson exercise's numeric answer on screen. Check these on every contact sheet.
5. **No type 1 and no type 2 errors** (guide, quality bar item 16): nothing shows before its time (added before its fade, flashing over another label, a new title over the old one, a graph shown varying and then re-traced, a pop with no fade) and nothing teleports (tracker reset outside `play`, `add`/`remove` of visible things, first-frame or between-chapter jumps). Write the scene by the patterns in item 16 — in 3D `fixar()` before a fade, `fixar_vivo()` for live numbers. Contact sheets can't show these errors and the creator will look for them in the video: watch the motion in your own logic, chapter by chapter. Fades at natural speed; instantaneous changes that are right stay instantaneous.
6. **Audit and filmstrip after every final render** (guide, "Build and check"; quality bar items 17–19). Read `.builder/work/frames/lesson-<id>/auditoria/<scene-file>.txt`: target empty — text over text, text over drawings, text off the frame, a text that vanishes and returns, tilted 3D text are all errors (a short label hugging its own object may stay, with a reason). Then `uv run --project ~/manimations python .builder/tools/filme.py media/lesson-<id>/<animation-id>.mp4` and **read every sheet**: values after their labels, things leaving together with a fade, objects travelling instead of vanishing, field lines ending on charges, sums closing on the resultant, the frame's free space used instead of writing over the figure. Fix and render again.
7. **At least two full render rounds per animation.** On the second look ask what would make it clearer or more beautiful, and do it.

## Spec and skill

- `media/lesson-<id>/visuals.json`: every animation of the plan, in plan order, with all the fields the guide marks as yours, and `chat_offers` where an interactive in the chat would add something. 3–6 regions per animation, on what the tutor would point at. The build fills `t`, `duration` and `regions`.
- In `.claude/skills/lesson-<id>/SKILL.md`, rewrite only the `## Animations` section (create it after `## Fluency` if missing): `Spec: media/lesson-<id>/visuals.json.`, then one bullet per animation in order — `` `id` `` — milestone `x`, open/confirm: when exactly to bring it in (after which question or prediction) and the question to ask after. In the course's authoring language; math inside sentences in Unicode, never inline `$…$`. If another part of the skill mentions an animation, keep it coherent; touch nothing else.
- `node .claude/scripts/course.js validate` must pass.

## Boundaries

- Touch only `media/lesson-<id>/` and that one section of the unit's skill. Never edit `.builder/tools/`, `.builder/style/`, `media/lib/` or other units; if the style module lacks something, define it in your `src/common.py` and say so in the report.
- Other animators render at the same time: run your renders one at a time.
- Re-read every final contact sheet after its last render. Fix your own "still weak" points in the same round when you can; list only what you truly could not fix.
- Leave no background loops or renders running when you report.
- List in your report the filmstrip sheets you read after each animation's final render.
- Your report must describe what the final sheets show, not what you intended — the builder checks them. Report in at most ten lines: the animations (id, duration), what the second round improved, any departure from the plan and why, anything still weak.
