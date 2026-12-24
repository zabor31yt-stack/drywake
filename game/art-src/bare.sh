cd /home/claude/figures
printf '%s\n' "./fig 0 -3 0" "./fig 1 -3 0" "./fig 2 -3 0" "./fig 3 -3 0" "./fig 0 -3 1" "./fig 0 -3 2" "./fig 1 -3 1" | xargs -P2 -I{} sh -c "{}"
touch bdone
