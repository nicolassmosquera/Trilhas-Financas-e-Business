#!/usr/bin/env bash
# Restart MinerU safely: stop it, kill by PID anything left (a plain 'server restart'
# once left the old doclib alive -> two copies -> the machine froze, 2026-11-26 10:46),
# then start it again inside a systemd scope with a hard memory cap: if MinerU leaks
# past the cap, the kernel kills MinerU only, never the rest of the machine.
mineru server stop > /dev/null 2>&1
sleep 3
for p in $(pgrep -f "mineru[.]doclib[.]app|mineru[.]parser[.]api_server"); do kill -9 "$p" 2>/dev/null; done
systemctl --user stop mineru-capped.scope > /dev/null 2>&1
sleep 2
systemd-run --user --scope --unit=mineru-capped -p MemoryMax=7G -p MemorySwapMax=0 \
  mineru server start > /dev/null 2>&1 &
sleep 60
