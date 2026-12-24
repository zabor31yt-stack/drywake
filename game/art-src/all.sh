cd /home/claude/figures; rm -f done
printf '%s\n' "./fig 0 -1 0" "./fig 1 -1 0" "./fig 2 -1 0" "./fig 3 -1 0" "./fig 0 -1 1" "./fig 0 -1 2" "./fig 0 -1 3" "./fig 1 -1 1" "./fig 2 -1 1" "./fig 3 -1 1" "./scorp 1.15 1 big" "./scorp .62 0 small" | xargs -P2 -I{} sh -c "{}"
touch done
