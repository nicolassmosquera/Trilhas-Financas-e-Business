# Animations: how a unit gets them

Some units get **animations**: manim videos played as one immersive page per lesson, where scrolling is the timeline. The tutor opens the page in the Claude desktop app's browser pane at the right moment, scrolls it to an animation and spotlights a part of it. This guide is the contract for writing them.

A worked example lives in `.builder/examples/visuals/lesson-5/` (spec + scenes). It shows the **mechanics** — sections as chapters, regions, continuity between animations, a lesson-local `common.py`. It is **not the quality bar**: it is deliberately plain (static framing, text swaps, no camera, no formulas). Don't imitate its look. Aim for animations a great math communicator would be proud of, and use all of manim to get there (see "Craft" below).

Words: the **lesson page** is one HTML per unit. An **animation** (`segments[]` in the spec) is one manim video tied to one milestone; a unit has several, one after the other. A **chapter** is a stretch inside an animation (one `next_section`), it paces the scroll and gives the tutor anchors; the learner doesn't see chapters. A **region** is a named rectangle recorded by the scene, which the tutor can light with the **spotlight**.

## Fixed decisions

1. **One page per unit.** The learner only scrolls; they never pick "which video".
2. **The animation is the only thing visible.** Black background, full-screen video, no text in the HTML. Titles, questions and numbers live inside the video.
3. **The learner presses play, then scroll is time.** When the tutor opens an animation it stops at its first frame, paused, with a large ▶ in the middle: the learner reads the tutor's message first, then presses ▶ (or space, or clicks the video), or asks the tutor to run it (`viz.play`). It never starts on its own: text and video starting together split the learner's attention. Once played it runs at normal speed and stops at its end; then down plays forward, up rewinds; ⏸/▶ pauses or continues from the current instant and ↻ replays it. Any scroll during playback hands control to the learner. So every animation must read well **at its natural pace, watched straight through**: holds long enough to read each formula, no rushed reveals. Its **first frame is what the learner sees while deciding to press play**: it carries the scene's setting (never black), with the centre free enough that the ▶ doesn't hide the key object.
3b. **Locked until their moment.** An animation is reachable only once the tutor opened it (or its milestone is done); later ones are out of the scroll and show a lock. So the order in `segments` is the order of the lesson.
4. **Minimal navigation:** one dot per animation on the right edge, leading to its start; on hover the dots show titles.
5. **The page is fixed: nothing interactive in it.** Interactives (sliders, "what if n = 37", another function) are built by the tutor **in the chat** when the learner asks or accepts an offer; the spec keeps those ideas in `chat_offers`.
6. **manim and LaTeX run at build time, on the creator's machine** — you set them up (see "Setting up the build machine"). The learner needs only the desktop app and Node: the videos ship rendered.
7. **Desktop app only.** Without the browser pane (terminal Claude Code) the lesson goes on without animations.

## Where things live

```
media/
  lib/aula.js, aula.css     the page runtime — engine, never edit
  lesson-<id>/              same name as the unit's skill (unit 2.3 → lesson-2-3)
    visuals.json            the spec (below) — you write it, the build completes it
    index.html              written by the build
    <animation>.mp4         written by the build
    src/<animation>.py      one manim scene per animation
    src/common.py           optional: helpers shared by this unit's scenes
.builder/style/
  estilo_<course>.py        the course's visual language — you write it
.builder/tools/
  cena_base.py              LessonScene (regions, region_box), course palette, decimal()
  render_manim.py           the build
  check_frames.py           contact sheets for the visual check
```

Animation ids: kebab-case, unique in the unit; the `.py` uses underscores (`duas-regras` → `src/duas_regras.py`), the `.mp4` the id.

## visuals.json

The single source about a unit's animations: the tutor reads it, the page is built from it, the build completes it. **W** = you write it; **B** = the build writes it (overwrites).

Top level: `unit` (W, the map id), `title` (W, page title), `segments` (W, the animations **in scroll order**), `chat_offers` (W).

Each animation:

| Field | Who | What |
|---|---|---|
| `id` | W | kebab-case, unique in the unit |
| `title` | W | mini-map label, short |
| `source`, `scene` | W | `src/<file>.py` and the scene class |
| `video` | W | `<id>.mp4` |
| `milestone` | W | the milestone it serves; must be one of the unit's |
| `moment` | W | `open`: the tutor shows it **before** asking, to expose the phenomenon. `confirm`: only **after** the learner committed to a prediction |
| `show_after` | W | with `confirm`: the prediction the learner must make first |
| `goal` | W | what the learner should see, one sentence |
| `hunts` | W | the misconception it takes apart |
| `tutor_after` | W | the question the tutor asks after it — never one the animation answers by itself |
| `storyboard` | W | the key frames in sentences; what survives if the tool changes |
| `source_ref` | W | the figure/example in the material, `[slug p.N]` |
| `chapters[]` | W, B | you write `id` and `label`; the build writes `t` (start, seconds) |
| `duration` | B | seconds |
| `regions` | B | `{name: {t, x, y, w, h}}`, instant and box as fractions of the frame |

`chat_offers[]`: `{id, after, when, idea}` — `after` the animation it follows, `when` the signal in the learner that justifies offering it, `idea` what to build in the chat.

## Writing the scene

Every scene subclasses `LessonScene` (`from cena_base import LessonScene, decimal`). Rules:

1. **The first frame has content.** `self.add(...)` before the first `play` — the first frame is what the learner sees on arrival; a black frame reads as broken.
2. **Each `next_section(name)` is a chapter**, name = `chapters[].id`; the first section opens the scene. The build fails if a spec chapter has no section.
3. **End on a hold of ≥ 2 s.** The end of an animation's scroll shows its last frame: it must be still and legible.
4. **Continuity.** An animation starts in the framing where the previous one ended (same axes, same positions, same colors — put them in `src/common.py`), so the video swap reads as one animation. A deliberate cut (a new topic) starts from black with a title.
5. **Regions:** `self.region("name", mobject)` **right after** the animation that reveals the object. Name by content, not position (`difference-n64`, not `top-right`). Mark what the tutor has a reason to light — the quantity to watch, the step where the idea turns — not every object.
6. **Safe area:** keep the right ~6% free (the mini-map sits there on 16:9 screens); nothing important touches the edges.
7. **Layers:** curves and labels in front of filled areas (`set_z_index`).
8. **Text and formulas.** `Text` for words; `MathTex`/`Tex` for **all mathematics**, in the material's notation. LaTeX is part of the build setup (below) — install it rather than falling back to plain text formulas. Text is in the authoring language; the videos are not translated (one render per language is future work).
9. **Length:** whatever the idea needs. A very long animation is better split into several, so the mini-map gives the learner useful places to come back to.
10. No audio.

## Craft

The mechanics above are the only hard constraints. Everything else is yours, and the bar is high: the learner sees the animation full screen, and it should feel like a short piece by a great math communicator, not a slide with movement.

- **Motion carries the idea.** A quantity that changes is a `ValueTracker` with `always_redraw` objects bound to it, moving continuously, not a sequence of snapshots. One thing becoming another is a `Transform` / `TransformMatchingTex` / `TransformMatchingShapes`, so the eye follows it. A derivation is written step by step with the changing term highlighted, not shown finished.
- **Direct attention.** Move and zoom the camera (`MovingCameraScene`; `ThreeDScene` with camera orbits for space) toward what matters now. Dim what doesn't matter (`set_opacity`), use `Indicate`/`Circumscribe`/`Flash` sparingly, and `LaggedStart` instead of everything appearing at once.
- **Composition.** Few objects on screen, generous spacing, clear hierarchy of size and color, the course `PALETTE` from `cena_base` (or extend it for the course). Mathematical objects that look right: smooth curves, proper axes, aligned equations.
- **Pacing.** Holds where the learner should look and think; quick moves where nothing new happens. Smooth rate functions.
- **Any manim feature is fair game**: 3D surfaces and parametric curves, vector fields, number planes with `apply_function`/`apply_matrix`, graphs, tables, custom shapes. If the material has a figure, recreate it properly rather than copying it, and then go further than the static figure could.
- **Iterate on the frames.** Render, look at the contact sheets, ask honestly whether it is beautiful and clear, improve, render again.

## The quality bar — checked on every contact sheet

The craft above, as a checklist. Every frame of every sheet passes all of it before an animation counts as done (the sheet's label strip sits above each frame, so what you see in the frame is exactly what the learner sees):

1. **Composition.** The physical/mathematical figure is the hero: at least half the frame height, where the eye lands. No small drawing in a corner with black around it. At most ~6 labelled things at once; dim context (opacity ~0.3), remove what is done.
2. **Readable at a glance.** Sizes from the course style module (below), never smaller than its smallest. Thick arrows, at least ~0.6 units long; when vectors crowd, move the camera in or scale the figure, never shrink the arrows. **No label overlaps another label, an arrow or a curve.**
3. **Formulas** in the material's notation; at most 2–3 lines visible; derivations transform step by step, the old line fades or moves away.
4. **Motion carries the idea**: ValueTrackers + `always_redraw`, Transforms the eye can follow.
5. **3D when the object is 3D**: `class X(LessonScene, ThreeDScene)`, a camera angle with depth, slow ambient rotation during holds, fixed-in-frame labels, regions via `region_box`.
6. **Opening**: content on the first frame; the title card shrinks to a corner or fades within ~3 s.
7. **Pacing for playback**: 35–80 s; key motions 2–4 s; a 1.5–2.5 s hold after every new formula or reveal; final hold ≥ 2.5 s on a clean frame.
8. **Safe area**: right ~6% free (mini-map), bottom-right corner free (the ⏸/▶ and ↻ buttons, ~110×60 px), nothing on the edges.
9. **No spoilers**: an `open` animation never answers its `tutor_after`; no animation solves or hints the unit's fluency task.
10. **Continuity** inside the unit (shared `src/common.py`); a new topic gets its own title card.
11. **At least two render rounds per animation**: on the second, ask what would make it clearer or more beautiful, and do it.
12. **Zero edge warnings.** `check_frames.py` flags (red border + printed warning) every frame whose content enters the outer band, the mini-map band or the bottom edge. Fix until it prints none.
13. **The physics is right.** Check every arrow's direction and every sign against the material: force on a negative charge, the sense of 𝔯 (source → point), cross-product orientations, signs of induced quantities. A beautiful animation with a wrong sign teaches the wrong thing.
14. **Crowded point → camera in.** Where several vectors meet (a sum at a point, components at P), zoom the camera ~2× onto that point for the step, labels at full size, then pull back.
15. **Sized for the side pane.** The learner watches in the app's browser pane, about 700 px wide — close to a contact-sheet cell (640 px). **Text you can't read comfortably in the sheet is too small for the learner**; judge sizes in the sheet, not in your head.
16. **No type 1 and no type 2 errors** (the creator's names; the most frequent complaint in the first course built with this guide):
    - **Type 1 — something shows before its time.** It appears at full opacity and then fades in again; it flashes over another label; a new title fades in while the previous one is still there; a graph shows already varying and is then traced again; a label or formula pops in one frame with no fade/write/create.
    - **Type 2 — something teleports.** An object, a label, a dashed line, a set of loops changes position from one frame to the next instead of moving; the scene jumps on its first frames or between chapters.
    How to write scenes so they never happen:
    - Never `self.add(x)`, `painel(x)` or `add_fixed_in_frame_mobjects(x)` before the `FadeIn`/`Write`/`Create` that introduces x — the add shows it at once and the fade restarts from zero. In 3D register it with `cena3d`'s `fixar(x)` and let the animation add it.
    - An `always_redraw` object redraws at full opacity every frame: introduce it through an opacity tracker, not with `FadeIn` after adding it.
    - One thing per place: the old label leaves before (or as) the new one enters, or the new one goes to a free spot. Chapter N+1's title never appears before chapter N's has gone.
    - Graphs are built in order: axes drawn, labels in, then the curve traced as the quantity changes — never shown finished and re-traced.
    - Never `tracker.set_value(...)` outside `play` while something bound to it is visible; animate it, or fade those objects out first. No `self.remove`/`self.add` of visible things: fade them.
    - Objects driven by a clock keep moving through fades (one continuous clock); they don't freeze and restart.
    - The first frame already has everything in its starting place (in 3D: anchor and camera set before building labels — `ANC_TELA` before `iniciar3d`); a chapter starts where the previous ended; camera rotation starts as an animated tracker, not with `begin_ambient_camera_rotation` mid-scene.
    - Live numbers in 3D: `cena3d`'s `fixar_vivo()`, or a digit that appears later floats in the scene.
    Fades run at their natural speed (about 0.5–1 s, default rate function). Instantaneous changes that are physically or visually right stay instantaneous: a counter's digits, a switch closing, a deliberate `Flash`/`Indicate`. The creator checks the videos for these errors; contact sheets don't show them, so write the scene right rather than relying on a check.
17. **Use the space.** The frame has room: use it. No text touches an arrow, a line or a figure — keep a visible gap (≥ 0.3 units). Sentences and captions go **below the figure or in a free column**, never on top of it. The corner title sits high, with clear space to the figure; nothing passes through it. A title card is shown on black **before** the figure enters, never over it. Every text fits inside the frame with margin. "Why overwrite things when the screen has space?" — the creator's most repeated complaint, in units 1–9 of the first course.
18. **Things enter and leave properly.** Nothing is placed without a fade/write/create and nothing leaves without a fade (it can be fast, 0.3–0.5 s). The objects of a step leave **together**, in one `play` (`FadeOut(*group)`), never one by one, and nothing is left behind (stray charges, labels) for the next chapter. Something that goes somewhere **travels** there (a charge dq moves to the plate and joins it; it doesn't vanish on one side and appear on the other). A text that will shrink into the corner: the corner is empty until it arrives. Values come **after** their label, in the label's place and font size — never rising over another text on their way. A formula never morphs into a different formula (`Transform` between unlike formulas is an unreadable blur): fade the old one out, then write the new one; `TransformMatchingTex` only where the parts really match. A series is written term by term in space reserved for the whole series from the start; indices, `= 1` and coefficients never arrive before their term.
19. **Geometric truth in every frame.** A field line starts and ends on a charge (or leaves the frame) — it never stops midway or vanishes by itself, and in an image construction every line has its mirror. A tangent touches the curve at one point. A tip-to-tail vector sum ends exactly at the drawn resultant's tip, at the same scale, for every value of the parameter. Curves being compared (1/r, 1/r², 1/r³) start from the same normalisation point. A reference line doesn't slide along with another or disappear unannounced. A symbol inside a sentence sits on the sentence's baseline (write the sentence as one `Tex`/`MathTex`).
20. **Ambition — free of errors is not good enough.** An animation can pass items 1–19 and still be poor: a sparse figure with formulas listed beside it, charges that simply appear one by one, a counter ticking, a static graph. That is a slide, not an animation. The creator's verdict on such a unit (4b of the first course): "bem ruim, muito simples, sem nada que a diferencie, clichê". Before writing a scene, name its **one moment that only motion can show** and build the animation around it:
    - The physics acting: a charge pushed in from infinity against a force arrow that grows as it approaches.
    - A quantity accumulating visibly: the work filling the area under F(r); the energy density glowing where E is strong and summed shell by shell.
    - A field reshaping as the source changes.
    - The camera travelling to where the idea lives.

    Ask honestly: would a teacher at a whiteboard show this just as well? If yes, redesign it. Use what manim offers — 3D, camera moves, continuous ValueTracker-driven physics, colour that carries magnitude, a magnifier, a split screen comparing two cases — whenever it carries the idea. Every animation should have at least one moment the learner would remember.
21. **Every value on screen is an equality.** A reading is a mathematical statement and is written as one, on one line, in `MathTex`: `\frac{\text{área}}{A_0} = 1{,}000`, `\oint \vec F\cdot d\vec r = 6{,}2832`, `W \approx 5{,}4979`, `\omega = -0{,}50`. Never a label with its number floating below or beside it without the sign (the MAT-36 creator: "É matemática!! Isso aqui deve ter igualdades ao invés de ter os números voando"). The label and `=` stay fixed and the live digits sit right after the `=`, updating in place. Stacked readouts align on the `=`. A bar or gauge may accompany a value, but its number is still written as an equality. Build one helper for this in `src/common.py` (a static `MathTex` for `label =` plus live digits placed after it) and use it for every reading.
22. **Graphs are honest about their origin.** Axes cross at the true origin (both zeros at the crossing) unless the scale is deliberately offset and labelled as such. Each axis covers the whole range the curve uses, negatives included, so the curve never starts outside the axes' corner or runs past an axis end. Tick labels sit clear of the curve. A curve that should pass through the origin visibly does. (MAT-36, unit 8: an axis drawn at D ≈ −0,8 and another at y ≈ −1,5 made a curve through the origin look as if it started elsewhere.)
23. **Arrows keep their heads.** A live arrow (`always_redraw`) that fades through an opacity helper must change opacity with `set_stroke(..., family=False)` / `set_fill(..., family=False)` on each sub-mobject. The default `family=True` on the arrow's body zeroes its tip's fill, and the arrow renders as a bare segment. Check arrow tips on the contact sheets. (MAT-36, unit 1: secant, γ′ and velocity arrows came out headless.)
24. **No lesson exercise's answer on screen.** Besides the fluency task (item 9), an animation must not display the numeric answer of an exercise the learner still has to do in the lesson. When the idea needs the value (e.g. "this integral doesn't change as the axis turns"), show an invariant that carries the idea without the answer: a ratio such as `I_L(\alpha)/I_L(0) = 1{,}000`, a normalised value, or a difference.

## The course's visual language

Before the first scene, write a **style module** for the course in `.builder/style/estilo_<course>.py` (the build puts that folder on the import path; a physics example is `.builder/examples/visuals/estilo_exemplo_fisica.py`): one color per meaning across all units (in physics: E, B, +q, −q, force, current, velocity, potential…), minimum sizes for titles, text, formulas and labels, and the glyphs every unit repeats (a charge, a thick 2D/3D arrow, a label next to an object, the title card). Scenes import it (`from estilo_<course> import *`). A learner who met a color in unit 2 must read it the same way in unit 15 without a legend. Pick **one typography**: `Text` (a serif by default) next to `MathTex` (Computer Modern) in the same frame looks like two fonts; set the style module's `Text` font to match the math, or write labels in `Tex`. Field and flow lines are part of the language too: **few** (6–8, in one plane through the axis, not a 3D bundle), **computed** from the real field (a single loop's field is dipole-like; straight parallel lines only inside a long solenoid or a core), and **bright only where they carry the idea** (the lines threading the surface whose flux is counted), the rest dim.

## Working at scale

The orchestrator (the builder chat, the only Opus run) writes the style module and the cross-unit conventions (`.builder/work/animation-conventions.md`) and agrees them with the creator. Animations are made **only after every unit is written and reviewed** (phase 7 of the builder): a roteiro designed from a skill that review later changes goes stale, and re-rendering is the most expensive work in the build. Then, per unit: an **`animation-writer`** subagent (Sonnet, `.claude/agents/animation-writer.md`) designs the unit's animations in a roteiro (`.builder/work/roteiros/lesson-<id>.md`: per animation the id, milestone, moment, the one idea, **the one moment only motion can show** (quality bar item 20), chapters, the misconception it takes apart, verified numbers); the orchestrator checks it for coherence (conventions, continuity with neighbours, fluency, math, ambition); then one **`animator`** subagent (Sonnet, `.claude/agents/animator.md`) reads this guide, the conventions, the roteiro, the style module, the unit skill and the material, and renders and checks until the bar is met. Run a **pilot** of one or two units first and check their sheets yourself before launching the rest.

Lessons from the first full build (79 animations, 18 units) — they cost a day of rework; don't repeat them:
- **Machine and concurrency.** At most **2 animators at once, 2 manim processes each** — 23 processes froze a 14 GB machine, and the creator's PC is the limit. Give each agent unique log names; agents leave no background polling loops behind.
- **Never ask animators to save tokens.** Told to be economical, agents stopped re-reading their final sheets and quality dropped visibly. Every animation's final sheet is re-read after its last render.
- **A report is not proof.** Look at the sheets yourself — at least the 3D ones and those with vectors — and spot-check every claim that something flagged or odd is "correct". Agents rationalised real defects more than once.
- **Late extra requests go to a fresh agent.** An add-on sent to an agent near the end of its work came back rushed and was rejected.
- **A fix round is the review.** It fixes the creator's findings and every weak point already noted for that unit (the agents' own "still weak" lines included) — nothing is parked for a later review. Keep a review list (`.builder/work/revisao-animacoes.md` style) with every weak point per animation as reports arrive.
- **3D where the object is 3D**, by default (rings, loops, coils, magnets, rotating loops); but a 3D scene that can't be made continuous goes back to 2D.
- **Geometry from one source.** Fills, regions and highlights are built from the same constants as the outline they belong to (a flux fill centred at y = 0 while the rails were centred elsewhere stuck out of the loop).
- **Units 1–9 needed a second fix round** after the creator watched them: text over arrows and over other text, values rising before their labels, unlike formulas morphed into a blur, a formula lying flat in 3D, a vector sum that didn't close, field lines that vanished, things leaving one by one. None of it showed on contact sheets. That is why the audit and the filmstrip are mandatory, and why items 17–19 exist.
- **One plan for every unit is too far from each lesson.** In the MAT-36 build the builder wrote all units' storyboards in one document and the animators followed them: the results were correct and timid (small figure, formulas beside it, little that only motion shows), and the creator called them weak. Per-unit `animation-writer`s, each studying one lesson and brainstorming before choosing, produced far more ambitious roteiros. The orchestrator keeps the coherence; the writer owns the ideas.
- **Correct is not the same as good.** Unit 4b had almost no errors and was still rejected as simple and clichê. The animation plan names, for every animation, its one moment that only motion can show (quality bar item 20). The builder judges each pilot sheet for **ambition**, not only for errors, and sends back a flat animation the same way it sends back a wrong arrow.
- **Concurrency, revised.** Three animators at once is fine with **2 manim processes each** (six 1080p processes on 14 GB).
- **Before stopping a running agent**, check whether it already wrote files and tell the creator; never revert its work silently.

## What deserves an animation

Where motion carries the idea and a static figure can't: a limit being approached, a transformation acting on space, a quantity changing with a parameter, a construction built step by step, a figure from the material that only makes sense in motion. Not: a definition, a list, decoration. As many per unit as its ideas deserve; zero is a fine answer for a unit where motion adds nothing. Read the unit's figures (the catalog notes and the extract's `[figure: …]` lines point to them; look at those pages, not at every page).

## Who needs what

| | Needs | Why |
|---|---|---|
| **The learner** (takes the course) | Only the Claude desktop app and Node.js (which the course already requires) | The videos are rendered at build time and committed with the course. No manim, no Python, no LaTeX. |
| **The creator's machine** (where you, the builder, run) | uv, a manim project, manim's system libraries, and **LaTeX** | You render the animations here. |

## Setting up the build machine — you do it

Don't ask the creator to install things by hand: check, then install yourself, telling them what you are installing and why. Do it as soon as the creator chooses animations (creation chat), so rendering never stalls later.

1. **Check:** `uv run --project ~/manimations manim checkhealth`. All lines PASSED (manim, latex, dvisvgm) → done.
2. **uv** (if `command -v uv` fails): `curl -LsSf https://astral.sh/uv/install.sh | sh` (macOS/Linux) or `powershell -c "irm https://astral.sh/uv/install.ps1 | iex"` (Windows).
3. **System libraries and LaTeX** (these need admin rights):
   - Debian/Ubuntu: `sudo apt install -y build-essential python3-dev libcairo2-dev libpango1.0-dev texlive texlive-latex-extra texlive-fonts-recommended cm-super dvisvgm` (~250 MB download). Never `texlive-full` (~6 GB).
   - macOS: `brew install cairo pango pkg-config` and `brew install --cask basictex`, then `sudo tlmgr update --self && sudo tlmgr install standalone preview doublestroke relsize fundus-calligra wasysym physics dvisvgm rsfs wasy cm-super` (if `checkhealth` or a render still complains, install the package it names).
   - Windows: `winget install MiKTeX.MiKTeX` (packages install on first use); manim's other dependencies come as wheels.
   A command with `sudo` asks for the creator's password, and **you never type a password**. Run it in the creator's terminal panel (`run_in_terminal`) and tell them to type their password there; then read the panel (`read_terminal`) until it finishes, including any `[Y/n]` prompt they must answer.
4. **The manim project**, Python 3.12 pinned (newer versions lack prebuilt wheels and the install fails):
   `uv init --python 3.12 ~/manimations && cd ~/manimations && uv add manim`
5. **Check again** (step 1) and record the result in the plan.

## Build and check

Per unit, from the course root:

```bash
uv run --project ~/manimations python .builder/tools/render_manim.py media/lesson-<id>
uv run --project ~/manimations python .builder/tools/check_frames.py media/lesson-<id>
```

The first renders each animation (1080p30, re-encoded with a keyframe every 10 frames so scrolling doesn't stutter), fills `t`, `duration` and `regions` in the spec and writes `index.html`. The second writes one contact sheet per animation to `.builder/work/frames/lesson-<id>/` — the first frame, the end of every chapter, every region with its box. **Look at every sheet** (`Read` the PNG): text cut off at an edge, overlapping labels, a curve hidden behind a fill, a black first frame, a box that misses its object. Fix the scene and render again until the sheets are clean. This check is mandatory; nothing else catches these.

Two more checks are **mandatory**, because the contact sheet shows only chapter ends and every complaint the creator made about units 1–9 of the first course happened between them:

- **The audit** (`.builder/tools/auditoria.py`). It runs inside every render once the course style module ends with `import auditoria` (the example style module does). It checks the screen ten times a second during every `play` and writes `.builder/work/frames/lesson-<id>/auditoria/<scene-file>.txt`, one time interval per line:
  - `SOBREPOSICAO`: text over text.
  - `SOBRE_DESENHO`: a stroke runs through a text.
  - `FORA_DO_QUADRO`: text off the frame or at its edge.
  - `REAPARECE`: the same text vanishes and returns within 2.5 s (type 1).
  - `DEITADO`: a 3D text that is not fixed in frame.

  The target is an empty report. A short label hugging the object it names may stay, with a one-line reason; nothing else.
- **The filmstrip** (`uv run --project ~/manimations python .builder/tools/filme.py media/lesson-<id>/<anim>.mp4 [--de s --ate s --passo s]`). It writes 3×3 sheets with one frame every 0.5 s and the time printed on each frame, to `.builder/work/frames/lesson-<id>/filme/`. **Read every sheet of every animation after its final render.** It is where you see what the audit can't judge: a value that arrives before its label, an arrow that shrinks oddly, a vector sum that doesn't close, a line that vanishes, things that leave one by one.

An agent's report lists the filmstrip sheets it read after the final render. The builder spot-checks frames at the moments that matter, because agents that skipped the final re-read left errors the creator then found.

Optional diagnostic: when the creator reports a jump you can't find, `uv run --project ~/manimations python .builder/tools/check_motion.py media/lesson-<id> <animation-id>` lists the frames where many pixels change at once and saves a strip per moment in `.builder/work/frames/lesson-<id>/motion/`. It is a locator, not a target: it also flags correct things (counters, fast thin lines, deliberate emphasis). Never change an animation to silence it — no slowed fades, no softened events.

To see the page itself: `preview_start` with the name `course-media` (from `.claude/launch.json`), then open `http://localhost:8765/lesson-<id>/` and scroll. In the page, `viz.spotlight('<region>', 'test')` and `viz.state()` work from the browser tools' JavaScript.

## In the unit skill

A unit with animations has a `## Animations` section in its skill (see the template), listing each animation as `` `id` `` — milestone, moment, one line of when to bring it in (after which question or prediction) and what to ask after. Since later animations stay locked until the tutor opens them, the order of this list is the order of the lesson. Math inside sentences in Unicode (λ, ε₀, dφ), never inline `$…$`. The tutor's detailed rules are in the `tutor` skill; don't repeat them.

**Render time is the bottleneck, not CPU.** Manim's renderer uses one core; the machine has many. Render the unit's animations **in parallel, a few at a time** — each 1080p manim process takes ~0.5–1 GB of RAM, and 23 at once froze a 14 GB machine; keep it to about 4–6 processes in total across everything running (e.g. `render_manim.py media/lesson-<id> <a> &` for two or three ids at once, then `wait`; one id per process, since each run rewrites the spec at its end — run `render_manim.py` once more without ids afterwards only if a spec field is missing). Skip medium-quality test renders of whole animations: iterate on stills (`manim -ql -s`) and render the real thing. **3D is expensive**: never rebuild a `Surface` inside `always_redraw` every frame; build surfaces once (modest resolution, e.g. 24×24) and move/transform them; prefer `Circle`/`ParametricFunction` in 3D over surfaces where they say the same thing. Use `.builder/tools/cena3d.py`: `seta3` (fast 3D arrow; Arrow3D crawls), `CamSemDuplo` (fixes manim moving fixed-in-frame labels when the camera center moves) and the `Cena3D` mixin (figure anchored on screen while the camera orbits, crisp labels glued to 3D points, regions from 3D points). A test render that runs over ~10 minutes means the scene is too heavy — simplify it, don't wait.

## Known pitfalls (already handled — don't undo)

- `file://` blocks fetching `visuals.json` → the page is served by `.claude/scripts/serve-media.js`.
- Seeking a video without HTTP Range support resets it to 0 → `aula.js` loads whole clips as blobs.
- Default manim keyframes (~every 40 frames) make scrolling stutter → the build re-encodes.
- `requestAnimationFrame` pauses when the pane is hidden → `aula.js` is driven by scroll events.
- Python 3.15 → no manimpango wheels → pin 3.12.
- A screenshot of a hidden pane may show a stale frame → trust `viz.state()`.
- **3D screen-fixed text.** `add_fixed_in_frame_mobjects` (and `cena3d`'s `painel`) ADDS the mobject, visible at once: followed by `FadeIn`/`Write` it flashes, vanishes and fades in again. Use `fixar()` (register only) and let the animation introduce it.
- **3D live numbers.** Text rebuilt each frame (`always_redraw`, `become`) creates new glyphs that are not fixed in frame: when the digit count changes, a digit floats in the 3D scene. Use `cena3d`'s `fixar_vivo()`.
- **Headless arrows.** An opacity helper that calls `set_stroke`/`set_fill` with the default `family=True` on an arrow zeroes its tip's fill → use `family=False` on each sub-mobject (quality bar item 23).
- **Resetting a tracker** (`tracker.set_value(...)` outside `play`) teleports everything bound to it at the next frame: animate it, or hide the objects first.
- Playback (started by the learner's ▶ or the tutor's `viz.play`; opening never autoplays) is driven by the video's own playback plus a 100 ms timer that moves the scroll after it (not `requestAnimationFrame`); a hidden pane delays the start until it has a size.
- Rewriting a button's content on every scroll event swallows real mouse clicks (the element under the pointer changes between press and release) → `aula.js` updates the ⏸/▶ icon only when its state changes.
- The learner never asked for the pane in a good lesson → the tutor calls `show_pane` "preview" itself every time it opens an animation.
- Inline `$…$` in the desktop chat often renders as raw dollars → Unicode inline, display math on its own line.
