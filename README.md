# Drywake

An original online isometric RPG set in a scrap town on a dry seabed. Hex movement, action points, cursor aiming, several players in one world.

## What is here
- `prototype/`: browser prototype. Open `index.html`. It is the reference for look and controls. Enemies are separate for each player.
- `engine-trial/`: proof that FOnline Engine runs Drywake's kind of game online in a browser. `changes.patch` applies to engine revision `5469504a5f1f513cad441760cbfeba78654034b1`.
- `engine-trial/server/`: installer and page server used on the test machine. Built files are not stored here.

## Rules
- The world, characters, art, names, maps and texts are our own. Nothing from Fallout goes into this repository.
- The interface is English first.
- FOnline Engine and FOnline: The Life After code is MIT licensed. Keep the license text with any code taken from it.
- No keys, passwords or server addresses in the repository.

## Next
1. Move the Drywake town and characters onto the engine.
2. Cursor aiming with hit chance, enemies shared by everyone, death and loot.
3. Characters that survive a server restart.
