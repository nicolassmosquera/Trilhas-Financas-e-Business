---
name: language
description: Switch the language the course is taught in (Portuguese or English). Use when the learner types /language or asks to change the language of the lessons.
---

# /language

The learner wants to change the language of the course.

1. If they said which one (an argument, or a clear sentence), use it. Otherwise ask in one bilingual line: "Português ou inglês? / Portuguese or English?"
2. Run `node .claude/scripts/course.js language <pt|en>`.
3. From your next sentence on, speak that language, including the summary and notes you write from here. Confirm in one line in the new language and continue the lesson exactly where it was. Don't restart anything.

Only `pt` and `en` exist. If they ask for another, say so in one line and keep the current one.
