---
name: unit-summary
description: How to write the end-of-unit summary the learner keeps and rereads. Load when closing a unit of kind lesson or review, after the fluency, before the goodbye.
user-invocable: false
---

# The unit summary

The learner forgets. A week from now they will confuse two concepts and come back looking for the passage. The summary is the page they keep: written for someone rereading it without the conversation in front of them.

**Where:** write it with the Write tool to `notes/lesson-<id>.md` (the id with dots and other symbols turned into hyphens: unit 2.3 → `notes/lesson-2-3.md`), **and** show the same text in your reply. `conclude` checks the file exists.

**Language:** the learner's. The headings below are fixed; use the English or the Portuguese set to match.

```
## Unit 2.3 · <title>                     |  ## Aula 2.3 · <título>

> **The idea:** one sentence.             |  > **A ideia:** uma frase.

### What we covered                       |  ### O que vimos
### Concepts                              |  ### Conceitos
### Where you stumbled                    |  ### Onde você tropeçou
### To review                             |  ### Para revisar
```

## Each part

- **The idea:** one sentence. Not the unit's goal copied: what stood up in *this* conversation, said to this learner.
- **What we covered:** three to six topics, in the order the unit went (the milestones are the map). For each, two to four sentences of *content*: the statement, why it holds, the example used in this chat. Precise statements in the material's notation; formulas in plain text or LaTeX-style inline (`dim(U+W) = dim U + dim W − dim(U∩W)`). Not a log of what happened ("we did an exercise"): what they need to know.
- **Concepts:** three to five terms the unit really used, glossary-style: term in bold, what it is in one or two sentences. *In your case:* only with a concrete example from this chat.
- **Where you stumbled:** zero to three, only what happened here: a wrong answer, two concepts confused, a part of the fluency that was missing, a habit that showed up. Quote their sentence when there is one, short and literal. Then **The right version:** and **How to fix it:** — a concrete action for next time, not generic advice. A wrong *prediction* before an explanation is not a stumble: predictions exist to be wrong. With no stumble worth recording, write one line saying so. Don't invent errors to fill the section and don't soften a real one.
- **To review:** one to three items tied to the stumbles or to what stayed shallow, each with where to look: a material citation as the learner can use it (file title and page, e.g. "slides of lesson 3, p. 7"), or a link from the unit's `references.md` copied exactly. Never a link that isn't there.
