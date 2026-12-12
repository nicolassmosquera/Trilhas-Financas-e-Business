#!/usr/bin/env bash
# Waits for the current MinerU queue to finish, then extracts the next priority books
# (they also have text-layer extracts; MinerU overwrites them with the formula-faithful version).
S=/home/nicolas-mosquera/Trilhas-Financas-e-Business/_extracoes/_scripts
LOG=/home/nicolas-mosquera/Trilhas-Financas-e-Business/_extracoes/overnight.log
while pgrep -f "[f]ila_financas.sh" > /dev/null; do sleep 60; done
echo "$(date '+%F %T') CONTINUATION: next books" >> "$LOG"
cd "$S"
systemd-inhibit --what=sleep:idle --why="MinerU continuation" ./fila_financas.sh fabozzi-workbook mckinsey rosenbaum &
sleep 5
./mineru_watchdog.sh "[f]ila_financas.sh"
