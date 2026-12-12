# trail-creator

A skeleton that turns course materials into a **Socratic course that runs inside Claude Code**. You bring the materials (a professor's slides, books, handouts, exercise lists), you talk with the builder about how the course should work, and the builder writes the course. Then you open the folder, say hello, and Claude teaches you, one unit per chat, asking more than telling, remembering how you learn, and with a second Claude judging whether you can transfer what you learned.

## Make a course

```bash
git clone <this repo> my-course
cd my-course
claude
```

Then say hello. The repository starts in **build mode**: `CLAUDE.md` holds the builder's instructions. The builder will:

1. **Survey** your materials: where they are, what kind each file is, how they're organized.
2. **Talk it through with you** (the creation chat): follow the existing lesson structure or design one from a book, what each source is for, how exercises and fluency checks work for this subject, languages, how far Claude's own knowledge may go beyond the materials. You approve the syllabus before anything gets written.
3. **Ingest** the materials into Markdown with page anchors, using whatever extraction tool you prefer (or Claude Code's own PDF reading as the universal fallback). It checks extraction quality and reads the real page wherever the extracted text is doubtful.
4. **Write one skill per unit** with subagents (goal, sources, the spine to derive, misconceptions, milestones with targeted questions, a judged fluency task), then **review** each one with a fresh subagent.
5. **Validate and finalize**: the repository turns into a classroom.

Open a new chat and say hello: unit 0 (onboarding) starts.

## What's in the skeleton

The **engine** is fixed and tested. The builder doesn't rewrite it:

| Path | Role |
|---|---|
| `.claude/hooks/session-start.js` | Injects the course state (classroom) or the build progress (build) into every new chat. |
| `.claude/hooks/prompt.js` | Safety net: registers a reopened chat the client didn't announce. |
| `.claude/hooks/guard.js` | In classroom mode, keeps a lesson chat from rewriting the course. |
| `.claude/scripts/course.js` | The progress CLI: milestones, notes, fluency judging, conclude, validate, finalize, modes. |
| `.claude/evaluator/rubric.md` | Instructions for the fluency judge, a separate `claude -p` run that never saw the lesson. |
| `.claude/skills/tutor/` | How the tutor teaches: Socratic method, question types, giving in when asked, closing. |
| `.claude/skills/lesson-0/` | Onboarding: maps the learner's background, goals and preferred style into the learner notes. |
| `.claude/skills/unit-summary/` | The end-of-unit summary the learner keeps. |
| `.claude/skills/language/`, `revisit/` | `/language` (pt/en) and `/revisit` (spaced reconstruction of past units). |

The **builder** lives in `CLAUDE.md` (build mode) and `.builder/`:

| Path | Role |
|---|---|
| `CLAUDE.md` | The builder's protocol: phases, the creation chat's decisions, rules. |
| `.builder/guide/ingestion.md` | The extraction contract (page anchors, catalog), the routes (local GPU extractor → text layer → vision in small batches) and quality checks. |
| `.builder/scripts/build.js` | Builder tools that spend no tokens: PDF outlines for the survey, text-layer extraction, mechanical extract checks (KaTeX, ligatures, torn formulas), the local-extractor probe/installer, and a token-usage report from the session logs. |
| `.builder/extractor/` | The optional local GPU extractor: model registry (`models.json`, no model chosen yet) and the runner contract. |
| `.claude/agents/` | Builder subagents, all on Sonnet: `transcriber`, `lesson-writer`, `reviewer` (two or three units per review), `animation-writer` (designs one unit's animations) and `animator` (renders them). The first chat, the orchestrator/builder, is the only Opus run: it decides with the creator, checks coherence and delegates to them. |
| `.builder/guide/syllabus.md` | `course.json` and `map.json` schemas, unit sizing. |
| `.builder/guide/lesson-authoring.md` | How to write a unit skill that teaches well. |
| `.builder/guide/review.md` | The reviewer's checklist. |
| `.builder/guide/plan.md` | `plan.json`, the builder's memory across chats. |
| `.builder/templates/` | Unit skill, references, classroom `CLAUDE.md`, course README. |

The **content** the builder generates: `course/course.json`, `course/map.json`, `materials/` (raw files, extracts, `index.json`), `.claude/skills/lesson-<id>/`, the course `README.md`, and `.builder/plan.json`.

## Modes

```
build      CLAUDE.md = builder        guard off        course is being written
classroom  CLAUDE.md = tutor          guard on         course is being taught
```

`course.js finalize` goes from build to classroom (only if `validate` passes). To change a finished course, type `! node .claude/scripts/course.js mode build` in Claude Code and open a new chat. Learner progress is kept, keyed by unit id.

## The learner's data

`course/state.json` (progress), `course/learner.md` (the tutor's notes about the learner, at most seven, readable by the learner) and `notes/` (unit summaries) are local and gitignored. Nothing is sent anywhere. The only network use is Claude Code itself and the judge's `claude -p` call.

## Requirements

- Claude Code, with `claude` on the PATH (the fluency judge calls it).
- Node.js 20+ (20.16 or newer for the builder tools).
- For building: `npm install --prefix .builder/scripts` once (pdf.js and KaTeX; the classroom needs neither).
- Optional, for building: an NVIDIA GPU with about 6 GB of VRAM runs the local extractor, which reads scanned or formula-heavy pages without spending tokens. The builder detects it and offers to install it (PyTorch + model weights, a few GB, shared by every course on the machine in `~/.trail-creator/`). Without it, pages the text layer gets wrong are transcribed by Claude in small batches.

## CLI reference

```
node .claude/scripts/course.js status [--json]
node .claude/scripts/course.js language <pt|en>  |  name "<name>"
node .claude/scripts/course.js milestone <unit> <id>
node .claude/scripts/course.js note <key> "<text>"  |  note <key> --delete
node .claude/scripts/course.js evaluate <unit> [--transcript <path>]
node .claude/scripts/course.js fluency <unit> skip
node .claude/scripts/course.js conclude <unit> [--force]
node .claude/scripts/course.js goto <unit>
node .claude/scripts/course.js validate  |  finalize
node .claude/scripts/course.js mode build|classroom      (learner only)
node .claude/scripts/course.js reset --yes               (learner only)
```

Builder tools (build mode):

```
node .builder/scripts/build.js outline <pdf>...                       structure for the survey (no tokens)
node .builder/scripts/build.js text <pdf> --slug s [--pages 1-12,40-88]   text-layer extract
node .builder/scripts/build.js check <extract.md>... [--cap 6]          flags + the visual sample
node .builder/scripts/build.js probe                                   local GPU extractor: ready | installable | no-model | unavailable
node .builder/scripts/build.js install-extractor --plan | --yes
node .builder/scripts/build.js local <pdf> --slug s [--pages …]         extract with the local model (resumable)
node .builder/scripts/build.js usage [<session.jsonl>] [--list]         where a build's tokens went
```
