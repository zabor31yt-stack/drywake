# Drywake library

A page where everything we draw stands next to the original: figures by movement, sizes and frame counts, cursors, hotkeys of The Life After, sounds. Interface in Russian, it is a working tool for the author.

- `index.html`: the ready page. Serve the folder over HTTP and open it. `page.tpl` and `build.py` make it, together with `game/page/cursors.js` and `game/page/sound.js`.
- `art/`: our sheets. `ours.json`, `orig.json`: measured numbers.
- The originals are not here and must not be added. `remote.js` asks for single pictures straight from the public TLA repository, by the offsets in `ranges.json` (pinned revision, checksum, browser cache). Other sets and sounds are picked by hand and stay in the browser.
- Without `ranges.json` or network the page falls back to archives picked by hand.
- The game server carries a copy for old phones at `/frames/`, made by `game/tools/frames.py`. It never loads originals by itself: that server is public.
- `phone/`: the ready copy for the game server and its checksums. After a change of the page run `game/tools/frames.py`, put the result here and refresh `files.sha256`. `engine-trial/server/update-library.sh COMMIT` puts it on the server without stopping the game.
