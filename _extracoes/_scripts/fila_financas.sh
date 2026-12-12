#!/usr/bin/env bash
# Overnight queue: one clean MinerU (capped at 7 GB) and the F1/F2 books in priority order.
# Resumable: rerun it and cached chunks are skipped.
S=/home/nicolas-mosquera/Trilhas-Financas-e-Business/_extracoes/_scripts
LOG=/home/nicolas-mosquera/Trilhas-Financas-e-Business/_extracoes/overnight.log
# Default (no args): tonight's list, the formula-heavy core. Support books stay out on purpose.
[ $# -eq 0 ] && set -- matfin-treinamento matfin-aula01 matfin-aula02 matfin-aula03 matfin-aula05 matfin-aula06 matfin-aula07 guia-payout guia-roe-roic guia-sotp guia-tir-real damodaran-cost-of-capital damodaran-cost-of-equity damodaran-multiples-private damodaran-relative-valuation poli-finance ps-2025-1 marion berk top-derivativos hull bkm fabozzi
echo "$(date '+%F %T') QUEUE start: $*" >> "$LOG"
"$S/mineru_safe_restart.sh"
python3 -I "$S/mineru_financas.py" "$@" >> "$LOG" 2>&1
echo "$(date '+%F %T') QUEUE FINISHED" >> "$LOG"
mineru server stop > /dev/null 2>&1
systemctl --user stop mineru-capped.scope > /dev/null 2>&1
