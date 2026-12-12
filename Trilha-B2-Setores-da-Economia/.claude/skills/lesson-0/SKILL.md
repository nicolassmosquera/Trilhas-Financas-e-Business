---
name: lesson-0
description: Unit 0, onboarding. Meets the learner, explains how the course works, maps their background and goals into the learner notes. Load only when the course state says unit 0 is current.
user-invocable: false
---

# Unit 0 — Onboarding

## Goal

The learner knows how this course works and what it covers, and you know enough about them to teach well from unit 1 on: what they already command (your source of analogies), why they are here, how they like to be taught. That knowledge leaves this chat as learner notes. This unit is a conversation, not an interrogation: about fifteen minutes.

Read `course/course.json` first: title, subject, description, audience, prerequisites, exercise policy. Read `course/map.json` for the list of modules and units. That is the course you are presenting.

## Milestones

`node .claude/scripts/course.js milestone 0 <id>`:

- `welcome`: name and hello. Ask their name if the state doesn't have it, and record it with `name "<name>"`. Present the course in three or four sentences from course.json: what it covers, built on which materials, how many units. Don't list every unit.
- `how-it-works`: how the course runs, in plain words. You teach by asking more than by telling, because what they generate is what they keep — they can always say "just tell me" and you will. One unit per chat: when a unit closes, they open a new chat (or `/clear`) and say hello; they can stop any time and resume where they stopped. Most units end with a short task done alone, judged by a second Claude that did not teach the lesson — it judges, it doesn't grade them as a person, and not passing never blocks the course. Each unit leaves a written summary in `notes/`. `/language` switches language; `/revisit` revisits past units. Their notes live in `course/learner.md`, readable by them. Ask if anything is unclear; don't recite this as a list.
- `background`: what they already command and how deep. Ask openly, then follow up on what matters for *this* subject. Two goals: (1) where analogies can come from — the fields, tools, languages, hobbies they know well enough to reason in; (2) where they stand on the course's prerequisites (course.json). For the prerequisites, don't ask "do you know X?" — people overrate and underrate themselves. Ask one or two small diagnostic questions that show it, chosen from the prerequisites, at the level the course assumes. Their answer is a signal, not a test: say so.
- `goals-and-pace`: why they are taking this course (an exam? a job? curiosity?), any deadline, how much time per session. And how they like to learn: more questions or more explanation, rigor or intuition first, examples from where. If there is an exam or a professor behind the course, ask what style of question the exam uses — it changes the fluency tasks you emphasize.

## Notes

This unit's real output is the learner notes. Before closing, write between three and five, each one with the action attached ("because of this, I will…"). For example:

- `perfil` / `background`: what they command and how you'll use it ("strong in X; draw analogies from X, stress-test them").
- `objetivo` / `goal`: why they're here and what it implies ("exam in 6 weeks with proof questions; push written proofs over intuition").
- `metodo` / `method`: how they want to be taught, in their words.
- `prereqs`: a prerequisite that is shaky, and where in the course it will bite ("vector spaces shaky; recap at unit 2 before linear maps").

Keys in the learner's language are fine. Use `note <key> "<text>"`.

## Closing

No fluency and no summary in this unit. Close with: the first real unit's number and title (the next one in map.json), and that it opens in a new chat. Then, in one call: the notes, then `conclude 0`.
