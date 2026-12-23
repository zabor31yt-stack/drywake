# Drywake

An original online isometric RPG set in a scrap town on a dry seabed. Hex movement, action points, cursor aiming, several players in one world.

## Two parts
1. **The game**: `game/`, an online RPG in the browser.
2. **The library**: `library/`, a page that compares our figures, cursors, keys and sounds with the original. See `library/README.md`.

## What is here
- `prototype/`: browser prototype. Open `index.html`. It is the reference for look and controls. Enemies are separate for each player.
- `game/`: the current game on the engine. Scripts, map, art and the tools that bake art and hexes from the prototype. Copy scripts, content, maps and art into the engine example `MinimalMultiplayer` patched with `engine-trial/changes.patch`, then bake and package.
- `engine-trial/`: proof that FOnline Engine runs Drywake's kind of game online in a browser. `changes.patch` applies to engine revision `5469504a5f1f513cad441760cbfeba78654034b1`.
- `engine-trial/server/`: installer and page server used on the test machine. Built files are not stored here.

## Rules
Working rules for assistants: `AGENTS.md`. Current review task: `REVIEW.md`.
- The world, characters, art, names, maps and texts are our own. Nothing from Fallout goes into this repository.
- The interface is English first.
- FOnline Engine and FOnline: The Life After code is MIT licensed. Keep the license text with any code taken from it.
- No keys, passwords or server addresses in the repository.

## Versions
- `main`: the accepted version. Commit `3559684` is the first town on the engine, before the new map.
- `claude/...`: work in progress by Claude, one pull request per change.

## Works now
Headland map with a shelter, a village, a bar and a trader. Seven heroes, two kinds of scorpions, a raider. Searching bodies and chests, a bag, beer, bandages. Walking and running for action points, one person per hex, two slots (pistol and fists), aimed attacks at eight parts, death and the healer. The camera moves at the screen edges and does not follow the hero. Touch stick, full screen, reconnect.

## Where things are
- `game/scripts/`: server and client rules. `game/maps/DrywakeTown2.fomap`: the current map.
- `game/art2/`: current pictures. `game/art/`: pictures of the old town, kept for history.
- `game/art-src/`: C programs that render figures and scenery. `game/tools/map2.py` lays out the map, `pack2.py` packs figures. Paths inside the tools point at the build machine.
- `game/page/cursors.js`: cursors, drawn by the page. `game/page/sound.js`: sounds, unpacked in the browser from the player's own `fo_sound.zip`.
- `game/page/look.js`: the art switch. It reads files the player picks on their own computer and shows them only in that browser. The repository has the file reader with its colour table and a list of file names, no Fallout pictures.
- `library/`: library of character frames. `docs/SCALE.md`: sizes and frame counts everything must keep to.

## Next
1. Two people on the new map, a real phone, the big scorpion and chests.
2. Scenery that is still ours in both views: cliffs, huts, tents, fences, the bar.
3. Characters that survive a server restart, accounts.
4. Our own sounds, phone app, Windows and macOS installers.
