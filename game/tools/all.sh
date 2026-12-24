cd /home/claude/port; bash go.sh | grep -v "warning" ; bash ship.sh >/tmp/ship.log 2>&1; grep -c "Complete" /tmp/ship.log; bash asm.sh 2>/dev/null; bash /tmp/up.sh
