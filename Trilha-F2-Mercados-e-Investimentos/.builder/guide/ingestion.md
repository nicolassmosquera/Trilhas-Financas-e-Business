# Ingestion: from files to a readable, citable catalog

The goal is that a unit writer, and later the tutor, can reach **any cited page of any source cheaply and precisely**: read the text of page 37 of the book without loading the book, and look at the real page only when the text is doubtful.

Ingestion runs **after the syllabus is approved** and covers only what the syllabus uses. Reading pages through Claude's vision is the most expensive thing a build does — every page image costs tokens, and in a long conversation it is re-sent on every later turn — so the rules below exist to keep it rare, small and fresh.

All tools are in `.builder/scripts/build.js` (run from the repository root; `node .builder/scripts/build.js` lists them). They need a one-time `npm install --prefix .builder/scripts`; if it hasn't been run, ask the creator before running it.

## The contract (what must exist at the end, whatever route produced it)

1. **`materials/raw/<original file name>`** — every source, copied in (never moved from the creator's folder). Keep original names; they are what the creator recognizes.
2. **`materials/extracted/<slug>.md`** — one per source, with this shape (the `text` and `local` tools write it for you):

   ```markdown
   ---
   slug: aula03
   source: materials/raw/aula3.pdf
   pages: 22
   extracted_pages: all
   extracted_with: pdf.js text layer (.builder/scripts)
   quality: good | fair | poor
   ---

   ## Page 1

   <text of page 1>

   ## Page 2

   ...
   ```

   - One `## Page N` heading per **extracted** page, N = the PDF's page index starting at 1 (not the printed folio). `extracted_pages` says which pages are there: `all`, or ranges (`3-6, 41-88`). A page with no text still gets its heading, with a one-line note.
   - Mathematics as the extractor gives it, or in LaTeX (`$U \oplus W$`) when transcribed from the image. Never invented, never "corrected" to other notation.
   - A page transcribed from its image starts with `<!-- transcribed from page image -->`. The tools never overwrite such a page, and readers trust it over the original's text layer.
   - Figures that matter: a one-line description in brackets (`[figure: Venn diagram of U, W and U∩W]`).
   - Non-PDF sources (pptx, docx, html, images): convert to PDF first if a tool exists (e.g. LibreOffice headless), or extract directly; the page anchors then follow slides/sections, and the notes say so.
3. **`materials/index.json`** — the catalog:

   ```json
   [
     {
       "slug": "aula03",
       "file": "materials/raw/aula3.pdf",
       "extracted": "materials/extracted/aula03.md",
       "extracted_pages": "all",
       "kind": "slides",
       "title": "Aula 3 — Soma de subespaços",
       "pages": 22,
       "language": "pt",
       "role": "primary",
       "notes": "Beamer. pp.4, 9: matrices torn apart in the text layer, transcribed from the image. Printed page = PDF page (no offset)."
     }
   ]
   ```

   - `slug`: short, lowercase, `[a-z0-9-]`, stable forever (citations depend on it). For a series, keep the numbering sortable: `aula01` … `aula18`, `lista02` … `lista13`.
   - `kind`: `slides`, `book`, `handout`, `exercises`, `solutions`, `exam`, `notes`, `other`.
   - `role`: `primary`, `secondary`, `exercises`, `reference` — as decided in the creation chat.
   - `pages`: the real page count of the file (validate checks citations against it).
   - `extracted_pages`: copied from the extract's front matter. `validate` warns about citations outside it.
   - `notes`: what a reader must know: pages that must be read visually, systematic defects, which part covers what (for books: the chapter map below), printed-page offset if any ("printed page = PDF page − 12").

## What to extract (scope)

- **Slide decks, handouts and exercise lists** that the syllabus follows: whole.
- **Books**: the table-of-contents pages, plus the page ranges the approved syllabus cites (from the chapter map), with a page or two of margin at each end. Nothing else. If a unit later needs more, extend the extract (`--pages` adds to an existing extract and keeps what is there).
- Sources the syllabus doesn't use: catalog entry only (`extracted` omitted, `notes` say why).

## Choosing the route

Check once, at the start of ingestion: `node .builder/scripts/build.js probe`. It answers for the **local GPU extractor** (a small document-reading model run on the creator's own NVIDIA GPU — no tokens):

- `ready` → use it for every page in scope: `build.js local <pdf> --slug <slug> [--pages …]`. It is resumable: if a call ends with "pages still to extract", run it again (or run it in the background) until it reports ok.
- `installable` → the machine can run it but something is missing. Run `build.js install-extractor --plan`, show the creator what it would install (size, where, risks) and **ask once**. If they agree, run `build.js install-extractor --yes` (it takes a while: run it in the background, or ask the creator to run it with `!`). If Python itself is missing, give the creator the command from the probe's note and wait; never install system software yourself. If they decline, record it and don't ask again in this build.
- `no-model` → hardware is fine but no model has been chosen for this harness yet: say so to the creator in one line, then fall back.
- `unavailable` → fall back silently.

Record the outcome in `plan.json` → `decisions.extraction` (state, reason, the creator's answer).

**Fallback, in order:**

1. **Text layer**: `build.js text <pdf> --slug <slug> [--pages …]`. Free and instant; good for prose. It repairs the lost-ligature characters of TeX fonts by itself. Mathematics comes out flattened or torn — that is what `check` finds.
2. **Vision, for the pages `check` sends you to** — never for whole sources by default. Rules:
   - Delegate to the **`transcriber`** subagent (runs on Sonnet), **at most about 10 pages per subagent**, a fresh subagent per batch. It writes the transcription into the extract and returns a few lines — never the text itself. Several batches may run in parallel.
   - Never read page images in your own (the builder's) context beyond a single page to settle a doubt.
   - **Budget:** before sending more than about 30 pages of a source to vision, tell the creator the number of pages and a rough cost (≈ 2–3k tokens per page read, plus the transcription written back) and ask. Offer the alternative: transcribe only the pages the units depend on most.

**Scanned sources.** `outline` tells you when pages are full-page images (scans). Their text layer, if any, is an old OCR: `text` leaves those pages as placeholders instead of trusting it (`--trust-ocr` only if you have checked that it is good, which for mathematics it almost never is). Without the local extractor, scanned pages can only go through vision: apply the budget rule to the pages in scope, and say so to the creator before starting.

**Two-page spreads.** Some scans hold two printed pages per PDF page. Never send a spread to a model whole — each page would get half the resolution. `build.js render <pdf> --slug s --pages …` writes each scanned page upright at the scan's resolution, spreads cut at the gutter (`.builder/work/pages/<slug>/p<N>-left.png`, `-right.png`); it prints where it cut, and says so when it could not find the gutter. The local extractor uses these images automatically; a `transcriber` reads them instead of the PDF page. In the extract, a spread stays one `## Page N` (citations are per PDF page) with `### Left page` and `### Right page` inside; record the printed numbering in the catalog notes ("PDF page N = printed pages 2N−6 and 2N−5").

## Quality check (mandatory, mechanical first)

For every extract: `node .builder/scripts/build.js check materials/extracted/<slug>.md`. It flags, per page:

- LaTeX that does not compile (KaTeX), Unicode debris (replacement, private-use or control characters), words with a lost `fi`/`fl` ligature;
- flattened mathematics (math symbols outside any LaTeX) and torn formula layout (matrices, sums and integrals scattered into rows of bare symbols) — typical of the text layer;
- empty pages and repeated lines (a known failure of small local models).

It also lists a **visual sample**: the first content page, the densest-math page, one page nobody flagged (a well-formed formula with a wrong symbol passes every mechanical check — this is the only guard against it), then the worst flagged pages, capped (`--cap`, default 6).

Then:

1. Look at the sample pages, one or two at a time, comparing with the extract. (A `transcriber` can do it for you when the sample is large.)
2. Decide per source:
   - **good** → use it as is; record systematic, harmless defects in `notes`.
   - **fair** → usable, but some pages are wrong: list them in `notes`; the pages that **units depend on** (definitions, theorems, worked examples, exercises) go to `transcriber`. Pages that only matter as background can stay flagged.
   - **poor** → a primary source must not stay poor: re-extract its pages in scope with a better route (local extractor, or `transcriber` under the budget rule).
3. Write the decision into the extract's front matter (`quality`) and the catalog `notes`.

For linear-algebra-style slides through the text layer, expect most formula-heavy slides to be flagged: matrices and big operators don't survive it. That is the case where the local extractor pays for itself; without it, transcribe only the flagged pages the units need.

## Books: map them (before the syllabus, from the outline)

The chapter map comes from the **survey**, not from ingestion: `build.js outline <pdf>` gives the bookmarks (or detected headings), the probable table-of-contents pages and the printed-page offset, at almost no token cost. If the book has neither bookmarks nor a text layer, read only its table-of-contents pages visually (one `Read` with those pages). Spot-check the offset on two or three pages (a section heading must be on the computed page).

Write in `notes` the **chapter map**: chapter/section → PDF page range, plus the printed-page offset. Unit writers cite it constantly, and for book-only courses the syllabus is designed from it.
