# <Course title>

<Two or three sentences: what this course covers, built on which materials, for whom.>

A Socratic course that runs inside [Claude Code](https://code.claude.com). Claude is the tutor: it teaches unit by unit, asking more than telling, keeps track of your progress, and remembers how you learn.

## Start

1. Install [Node.js](https://nodejs.org) 20+ and Claude Code.
2. Open this folder in Claude Code (`claude` in a terminal inside it, or the desktop app).
3. Say hello. The first time, the tutor asks which language you want (Portuguese or English) and runs a short onboarding.

## How it works

- **One unit per chat.** When a unit ends, open a new chat (or type `/clear`) and say hello: the next unit starts. You can stop any time; the next chat resumes where you stopped.
- **You do the thinking.** The tutor asks before it explains, because what you produce is what you keep. Whenever you want a straight answer, say "just tell me".
- **Paper is welcome.** Solve on paper and paste a photo into the chat.
- **Animations** <keep only if the course has them>. Some units have animations. In the Claude desktop app the tutor opens them in the side panel at the right moment: scroll to play them forward and back. In the terminal they are skipped. Nothing to install: the animations come ready in the course (no Python, manim or LaTeX needed).
- **Fluency tasks.** Most units end with a short task you do alone. A second Claude, which did not teach the lesson, judges it against a fixed condition. Not passing never blocks the course.
- **Summaries.** Each unit leaves a summary in `notes/`, with where you stumbled and what to review.
- **Commands:** `/language` switches language; `/revisit` rebuilds a past unit from memory, weakest first.
- **Your data stays here.** Progress (`course/state.json`), the tutor's notes about you (`course/learner.md`) and your summaries (`notes/`) are local and not committed.

## Units

<Table: id · title · what it covers — one line each, grouped by module.>

## Materials

<List of the sources the course is built on (title, author/professor, kind), from materials/index.json.>

## Changing the course

The course files are read-only during lessons. To change the course (new material, a weak unit), type `! node .claude/scripts/course.js mode build` in Claude Code and open a new chat: the builder takes over. Other learner-only commands: `! node .claude/scripts/course.js reset --yes` restarts your progress (with a backup).

---

Built with [trail-creator](<template repo URL, if any>).
