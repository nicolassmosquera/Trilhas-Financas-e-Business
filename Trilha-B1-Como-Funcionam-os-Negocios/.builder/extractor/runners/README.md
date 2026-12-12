# Runner contract (local GPU extractor)

A runner is one Python script that wraps one model. The Node side (`node .builder/scripts/build.js local …`) calls it with the venv's Python and only ever talks to it through this contract, so models can be swapped without touching the builder.

```
python <runner>.py --pdf <file.pdf> --pages <ranges> --out <dir> [--dpi 200]   # born-digital pages: the runner renders them
python <runner>.py --images <dir> --out <dir>                                    # scanned pages, already cut by the builder
python <runner>.py --download        # fetch the weights (called once by install-extractor)
python <runner>.py --selftest        # load the model, run one tiny page, exit 0 if OK
```

Scanned pages are never rendered by the runner: the builder (`build.js render`) extracts the scan image, puts it upright at its native resolution and cuts two-page spreads at the gutter. `--images <dir>` holds `p<N>.png` (one page) or `p<N>-left.png` + `p<N>-right.png` (a spread). For a spread the runner reads each half separately and writes **one** `page-N.md` with both, in order, under `### Left page` and `### Right page` (citations stay per PDF page).

- `--pages` uses the builder's range syntax: `1-12,40-88,95`, 1-based PDF page indices.
- For each page N it writes `<dir>/page-N.md` (no zero padding): Markdown, mathematics as LaTeX in `$…$` / `$$…$$`, figures as one bracketed line (`[figure: …]`), nothing else. Never "fix" the notation.
- It **skips pages whose output file already exists**, so a run cut short by a timeout resumes where it stopped.
- It prints one line per page to stdout (`page N ok` / `page N error <message>`) and exits non-zero only if the model could not run at all.
- Optional: `<dir>/page-N.json` with layout boxes (`[{type, bbox:[x0,y0,x1,y1], text}]`, page-image pixels at the given dpi). The builder uses it later to crop only the failing formula for a visual check.
- It never reads or writes anything outside `--pdf` and `--out`, and never uses the network except for `--download`.
