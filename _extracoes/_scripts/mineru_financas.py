#!/usr/bin/env python3
"""Extract the formula-heavy books of trails F1 and F2 with MinerU 4 (local server),
whole, into _extracoes/<trilha>/<slug>.md with '## Page N' anchors (N = PDF page index).

Adapted from references-ai-course/_extracoes/_scripts/mineru_extract.py (same chunking,
retry and leak handling). Resumable: each 10-page chunk is cached in
_extracoes/<trilha>/_mineru-chunks/<slug>/<a>-<b>.md and skipped when present.

usage: mineru_financas.py            (every book, in priority order)
       mineru_financas.py slug ...   (only these)
"""
import re, subprocess, sys, pathlib, time

BASE = pathlib.Path("/home/nicolas-mosquera/Trilhas-Financas-e-Business")
EXT = BASE / "_extracoes"
F1 = "Trilha-F1-Fundamentos-de-Financas"
F2 = "Trilha-F2-Mercados-e-Investimentos"
B1 = "Trilha-B1-Como-Funcionam-os-Negocios"

# Priority order: short formula material and the principal books first, support books last.
BOOKS = [
    (F1, "matfin-treinamento", "21_TREINAMENTO_ITA-Finance-2026_Matematica-Financeira-Basica.pdf"),
    (F1, "matfin-lista", "21_TREINAMENTO_ITA-Finance-2026_Lista-Matematica-Financeira.pdf"),
    (F1, "matfin-aula01", "25_APOIO_Matematica-Financeira-Basico_aula01.pdf"),
    (F1, "matfin-aula02", "25_APOIO_Matematica-Financeira-Basico_aula02.pdf"),
    (F1, "matfin-aula03", "25_APOIO_Matematica-Financeira-Basico_aula03.pdf"),
    (F1, "matfin-aula05", "25_APOIO_Matematica-Financeira-Basico_aula05.pdf"),
    (F1, "matfin-aula06", "25_APOIO_Matematica-Financeira-Basico_aula06.pdf"),
    (F1, "matfin-aula07", "25_APOIO_Matematica-Financeira-Basico_aula07.pdf"),
    (F1, "guia-payout", "35_GUIA_ITA-Finance_Guia-Payout.pdf"),
    (F1, "guia-roe-roic", "35_GUIA_ITA-Finance_ROE-e-ROIC.pdf"),
    (F1, "guia-sotp", "35_GUIA_ITA-Finance_Sum-of-the-Parts-SOTP.pdf"),
    (F1, "guia-tir-real", "35_GUIA_ITA-Finance_TIR-Real-e-Spread-vs-NTN-B.pdf"),
    (F1, "damodaran-cost-of-capital", "36_APOIO_Damodaran_Cost-of-Capital.pdf"),
    (F1, "damodaran-cost-of-equity", "36_APOIO_Damodaran_Cost-of-Equity-CoK.pdf"),
    (F1, "damodaran-multiples-private", "36_APOIO_Damodaran_Multiples-and-Private-Companies.pdf"),
    (F1, "damodaran-relative-valuation", "36_APOIO_Damodaran_Relative-Valuation.pdf"),
    (F1, "poli-finance", "40_APOSTILA_Poli-Finance_Curso-2022-1.pdf"),
    (F1, "ps-2025-1", "41_APOSTILA_ITA-Finance_Material-de-Estudo-PS-2025-1.pdf"),
    (F1, "marion", "02_PRINCIPAL-CONTAB_Marion_Contabilidade-Basica-10ed.pdf"),
    (F1, "berk", "01_PRINCIPAL_Berk-DeMarzo_Corporate-Finance.pdf"),
    (F2, "top-derivativos", "21_APOIO_BM&F_Livro-TOP-Derivativos.pdf"),
    (F2, "hull", "20_PRINCIPAL-DERIV_Hull_Opcoes-Futuros-e-Outros-Derivativos-2016-PT.pdf"),
    (F2, "bkm", "01_PRINCIPAL_Bodie-Kane-Marcus_Investments.pdf"),
    (F2, "fabozzi", "10_PRINCIPAL-RF_Fabozzi_CFA-L1-Fixed-Income-Analysis.pdf"),
    (F2, "fabozzi-workbook", "11_EXERCICIOS_Fabozzi_CFA-L1-Fixed-Income-Workbook.pdf"),
    (F1, "mckinsey", "30_PRINCIPAL-VALUATION_McKinsey_Valuation.pdf"),
    (F1, "rosenbaum", "33_APOIO_Rosenbaum_Investment-Banking.pdf"),
    (F1, "damodaran-investment-valuation", "31_APOIO_Damodaran_Investment-Valuation.pdf"),
    (F1, "damodaran-applied-cf", "32_APOIO_Damodaran_Applied-Corporate-Finance.pdf"),
    (F2, "gatto", "14_APOIO_Gatto_Credit-Investors-Handbook.pdf"),
    (F2, "blanchard", "42_APOIO_Blanchard_Macroeconomia.pdf"),
    # scanned (no text layer): MinerU OCR replaces the empty text-layer extract
    (B1, "morgan-stanley-mercado-livre", "20_CASO-RESEARCH_Morgan-Stanley_Mercado-Livre.pdf"),
]

CHUNK = 10          # small chunks: a hang costs little and the worker stays small
WAIT = 300          # seconds per chunk (normal: about 1 min for 10 pages)
RESTART_MB = 5000   # proactive restart (hard cap 7 GB in mineru_safe_restart.sh)
PAGE_WAIT = 300
RESTART = pathlib.Path(__file__).with_name("mineru_safe_restart.sh")


def pages_of(pdf):
    out = subprocess.run(["pdfinfo", str(pdf)], capture_output=True, text=True).stdout
    return int(re.search(r"Pages:\s+(\d+)", out).group(1))


def restart_server():
    print("    restarting mineru server ...", flush=True)
    subprocess.run([str(RESTART)], capture_output=True, text=True)
    time.sleep(30)


def server_mb():
    ps = subprocess.run(["ps", "-eo", "rss,args"], capture_output=True, text=True).stdout
    return sum(int(l.split()[0]) for l in ps.splitlines()
               if "mineru.parser.api_server" in l or "mineru.doclib.app" in l) // 1024


def cached_pages(work):
    got = set()
    if work.exists():
        for f in work.glob("[0-9][0-9][0-9][0-9]-[0-9][0-9][0-9][0-9].md"):
            a, b = (int(x) for x in f.stem.split("-"))
            got.update(range(a, b + 1))
    return got


def try_parse(slug, pdf, work, a, b, wait):
    out = work / f"{a:04d}-{b:04d}.md"
    work.mkdir(parents=True, exist_ok=True)
    tmp = out.with_suffix(".tmp.md")
    tmp.unlink(missing_ok=True)
    cmd = ["mineru", "parse", str(pdf), "-p", f"{a}-{b}", "--wait", str(wait), "-o", str(tmp)]
    try:
        r = subprocess.run(cmd, capture_output=True, text=True, timeout=wait + 120)
        ok = r.returncode == 0 and tmp.exists() and "<!-- page" in tmp.read_text()
        msg = (r.stdout[-200:] + " " + r.stderr[-200:]).strip()
    except subprocess.TimeoutExpired:
        ok, msg = False, "client timeout"
    if ok:
        tmp.rename(out)
        return True
    print(f"[{slug}] failed pp.{a}-{b}: {msg}", flush=True)
    restart_server()
    return False


def parse_chunk(slug, pdf, work, a, b):
    if set(range(a, b + 1)) <= cached_pages(work):
        return
    if server_mb() > RESTART_MB:  # the server leaks RAM: restart between chunks, not mid-job
        print(f"    server at {server_mb()} MB, proactive restart", flush=True)
        restart_server()
    print(f"[{slug}] parsing pp.{a}-{b} ...", flush=True)
    for _ in range(2):
        if try_parse(slug, pdf, work, a, b, WAIT):
            return
    print(f"[{slug}] splitting pp.{a}-{b} into single pages", flush=True)
    for n in range(a, b + 1):
        if n in cached_pages(work):
            continue
        if not (try_parse(slug, pdf, work, n, n, PAGE_WAIT) or try_parse(slug, pdf, work, n, n, PAGE_WAIT)):
            print(f"[{slug}] GAVE UP p.{n} (placeholder; rerun to retry)", flush=True)


def assemble(slug, trail, fname, pdf, work, total):
    got = {}
    for f in sorted(work.glob("[0-9][0-9][0-9][0-9]-[0-9][0-9][0-9][0-9].md")):
        parts = re.split(r"<!-- page (\d+) of \d+ -->", f.read_text())
        for i in range(1, len(parts), 2):
            got[int(parts[i])] = parts[i + 1].strip()
    lines = ["---", f"slug: {slug}", f"source: materials/raw/{fname}", f"pages: {total}",
             f"extracted_pages: 1-{total}", "extracted_with: MinerU 4.2.3 local (tier standard), outside build.js",
             "quality: unchecked", "---", ""]
    for n in range(1, total + 1):
        lines += [f"## Page {n}", "", got.get(n) or "[no text extracted on this page]", ""]
    out = EXT / trail / f"{slug}.md"
    out.write_text("\n".join(lines))
    print(f"[{slug}] wrote {out} ({total} pages, {len(got)} extracted)", flush=True)


def main():
    want = set(sys.argv[1:])
    for trail, slug, fname in BOOKS:
        if want and slug not in want:
            continue
        pdf = BASE / trail / "materials/raw" / fname
        work = EXT / trail / "_mineru-chunks" / slug
        total = pages_of(pdf)
        s = 1
        while s <= total:
            e = min(s + CHUNK - 1, total)
            parse_chunk(slug, pdf, work, s, e)
            s = e + 1
        assemble(slug, trail, fname, pdf, work, total)
    print("ALL DONE", flush=True)


if __name__ == "__main__":
    main()
