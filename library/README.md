# Drywake library

A page where everything we draw stands next to the original: figures by movement, sizes and frame counts, cursors, hotkeys of The Life After, sounds. Interface in Russian, it is a working tool for the author.

- `index.html`: the ready page. Serve the folder over HTTP and open it. `page.tpl` and `build.py` make it, together with `game/page/cursors.js` and `game/page/sound.js`.
- `art/`: our sheets. `ours.json`, `orig.json`: measured numbers.
- The originals are not here. The page reads archives the author picks on his computer, keeps them in the browser and sends nothing.
- The game server carries the same page for old phones at `/frames/`.
