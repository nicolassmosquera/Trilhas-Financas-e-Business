#!/usr/bin/env python3
"""Text-layer extraction (pdftotext) of every PDF of the four trails that is NOT in the
MinerU queue, into _extracoes/<trilha>/<slug>.md in the trail-creator format:
front matter + '## Page N' (N = PDF page index, 1 = first page of the file).

Fast (one pdftotext per file, pages split on form feeds). Pages with almost no text are
marked, and files that are mostly empty are listed as 'scanned' in _extracoes/texto_report.md.

usage: texto_extract.py   (idempotent: rewrites every text extract)
"""
import pathlib, re, subprocess, sys

BASE = pathlib.Path("/home/nicolas-mosquera/Trilhas-Financas-e-Business")
EXT = BASE / "_extracoes"
sys.path.insert(0, str(pathlib.Path(__file__).parent))
from mineru_financas import BOOKS  # noqa: E402

MINERU_QUEUE = {  # tonight's MinerU list (fila_financas.sh default)
    "matfin-treinamento", "matfin-lista", "matfin-aula01", "matfin-aula02", "matfin-aula03", "matfin-aula05",
    "matfin-aula06", "matfin-aula07", "guia-payout", "guia-roe-roic", "guia-sotp", "guia-tir-real",
    "damodaran-cost-of-capital", "damodaran-cost-of-equity", "damodaran-multiples-private",
    "damodaran-relative-valuation", "poli-finance", "ps-2025-1", "marion", "berk", "top-derivativos",
    "hull", "bkm", "fabozzi"}
SKIP = {fname for _, slug, fname in BOOKS if slug in MINERU_QUEUE}
SLUG_OF = {fname: slug for _, slug, fname in BOOKS}  # reuse the MinerU slugs for the support books
EMPTY = 80  # characters: below this a page counts as empty


def slugify(trail, stem):
    if trail.startswith("Trilha-B2"):
        s = stem  # sector-code_TYPE_... is already unique and meaningful
    else:
        s = re.sub(r"^\d+_[A-Z-]+_", "", stem)  # drop 'NN_ROLE_'
    return re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")[:90]


def main():
    report = ["# Extração pela camada de texto (pdftotext)", "",
              "| trilha | slug | páginas | páginas vazias | status |", "|---|---|---|---|---|"]
    seen = {}
    for trail_dir in sorted(BASE.glob("Trilha-*")):
        trail = trail_dir.name
        out_dir = EXT / trail
        out_dir.mkdir(parents=True, exist_ok=True)
        for pdf in sorted((trail_dir / "materials/raw").glob("*.pdf")):
            if pdf.name in SKIP:
                continue
            slug = SLUG_OF.get(pdf.name) or slugify(trail, pdf.stem)
            key = (trail, slug)
            if key in seen:
                slug = f"{slug}-2"
            seen[key] = pdf.name
            r = subprocess.run(["nice", "-n", "19", "pdftotext", "-layout", str(pdf), "-"],
                               capture_output=True, text=True, errors="replace")
            pages = r.stdout.split("\f")
            if pages and not pages[-1].strip():
                pages = pages[:-1]
            empty = sum(1 for p in pages if len(p.strip()) < EMPTY)
            n = len(pages)
            status = "scanned (needs OCR)" if n and empty / n > 0.5 else ("ok" if empty == 0 else "ok, some empty pages")
            lines = ["---", f"slug: {slug}", f"source: materials/raw/{pdf.name}", f"pages: {n}",
                     f"extracted_pages: 1-{n}", "extracted_with: pdftotext -layout (text layer), outside build.js",
                     f"quality: {'scanned' if status.startswith('scanned') else 'unchecked'}", "---", ""]
            for i, body in enumerate(pages, 1):
                body = body.rstrip()
                lines += [f"## Page {i}", "", body if len(body.strip()) >= EMPTY else
                          (body + "\n\n[little or no text layer on this page: check the PDF]").strip(), ""]
            (out_dir / f"{slug}.md").write_text("\n".join(lines))
            report.append(f"| {trail.split('-')[1]} | {slug} | {n} | {empty} | {status} |")
    (EXT / "texto_report.md").write_text("\n".join(report) + "\n")
    print(f"{len(report) - 4} files written; report: {EXT / 'texto_report.md'}")


if __name__ == "__main__":
    main()
