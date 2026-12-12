# .builder/plan.json — the builder's memory

Write it after the survey and update it after every decision and every unit. `exercise_allocation` assigns every list exercise used as fluency or in a practice unit to exactly one unit, decided before writing starts (writers and reviewers check it to avoid leaks). `vision_pages` lists, per source, the pages that were read or transcribed from the image (a running total: it is how the creator sees what the build spent its tokens on). It must let a builder in a fresh chat, with no memory of this one, continue the job without asking the creator anything already answered. It is committed with the course: it is also the record of why the course is the way it is.

```json
{
  "phase": "survey | creation-chat | ingestion | syllabus | writing | review | animations | finalize | finalized",
  "updated_at": "2026-11-03T21:00:00Z",
  "creator_source_dir": "/path/where/the/creator/keeps/the/materials",
  "decisions": {
    "structure": "follow-materials | design-from-book | hybrid — and the details in one or two sentences",
    "source_roles": { "aula01..aula18": "primary", "apostila": "secondary", "lima": "reference", "lista02..lista13": "exercises" },
    "exercises": "The exercise and fluency policy, as agreed.",
    "practice_units": "Where practice units go, if any.",
    "exercise_allocation": { "lista04 ex.5": "unit 7 fluency", "lista04 ex.1-4,6": "unit P2", "lista04 ex.7-8": "unit 7 fluency (second attempt)" },
    "languages": ["pt", "en"],
    "authoring_language": "pt",
    "own_knowledge": "moderate",
    "extraction": { "probe": "ready | installable | no-model | unavailable — and the reason", "install_offer": "accepted | declined | not offered", "routes": "Which route produced which source (local, text layer, transcribed pages) and why." },
    "models": { "orchestrator": "opus (this chat; the only Opus run)", "transcriber": "sonnet", "lesson_writer": "sonnet", "reviewer": "sonnet", "animation_writer": "sonnet", "animator": "sonnet", "mechanical": "haiku" },
    "judge": { "model": "opus", "effort": null },
    "animations": "none | where-motion-helps | heavy — plus whether LaTeX is available on the build machine.",
    "audience_and_scope": "…",
    "other": ["Any other instruction from the creator, in their words."]
  },
  "syllabus_approved_at": "Set when the creator approves the syllabus — before ingestion starts.",
  "vision_pages": { "aula03": "4, 9", "lima": "41-44" },
  "open_questions": ["Questions for the creator not yet answered."],
  "lessons": [
    { "id": "1", "title": "…", "status": "planned | written | reviewed", "animations": "none | written | rendered | checked", "notes": "Report of the writer/reviewer in one or two lines." }
  ],
  "known_issues": ["Material problems the creator should know about (errata, missing pages, illegible scans)."]
}
```
