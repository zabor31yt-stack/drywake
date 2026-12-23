D=/home/claude/fo/engine/Examples/MinimalMultiplayer
cp /home/claude/port/src/*.fos $D/Scripts/; rsync -a --delete --exclude='*.ttf' /home/claude/port/art2/ $D/Art/Town/ 2>/dev/null || { find $D/Art/Town -type f ! -name '*.ttf' -delete; cp /home/claude/port/art2/* $D/Art/Town/; }
cp /home/claude/port/DrywakeTown2.fomap $D/Maps/DrywakeTown.fomap; bash /home/claude/port/bake.sh
