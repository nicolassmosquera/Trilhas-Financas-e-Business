#!/usr/bin/env bash
# MinerU's parse api_server leaks RAM (650 MB -> 2.9 GB in 1 h; at 4.2 GB the kernel OOM-killed it at 05:39).
# Every 60 s: if it is above LIMIT_MB, restart the server. A chunk in flight fails and
# mineru_extract.py retries it after its own restart, so nothing is lost.
# Exits by itself when the extraction queue (arg 1, default overnight_all.sh) is gone.
LOG=/home/nicolas-mosquera/Trilhas-Financas-e-Business/_extracoes/overnight.log
LIMIT_MB=6000
QUEUE=${1:-[f]ila_financas.sh}   # queue script to watch
while pgrep -f "$QUEUE" > /dev/null; do
  rss=$(ps -eo rss,args | awk '/mineru.parser.api_server|mineru.doclib.app/ && !/awk/ {s+=$1} END {print int(s/1024)}')
  if [ "${rss:-0}" -gt "$LIMIT_MB" ]; then
    echo "$(date '+%F %T') WATCHDOG: mineru (api_server+doclib) at ${rss} MB > ${LIMIT_MB} MB, restarting mineru server" >> "$LOG"
    /home/nicolas-mosquera/Trilhas-Financas-e-Business/_extracoes/_scripts/mineru_safe_restart.sh
    sleep 120
  fi
  sleep 60
done
echo "$(date '+%F %T') WATCHDOG: queue gone, exiting" >> "$LOG"
