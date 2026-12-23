# Drywake

An original online isometric RPG set in a scrap town on a dry seabed. Hex movement, action points, cursor aiming, several players in one world.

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

## Works now
Shared town, walking and running for action points, one person per hex, cursor shooting with hit chance and aimed body shots, enemies shared by everyone, death and return to the clinic, chat, touch stick.

## Next
1. Inventory, loot crates, the water quest and the harpoon rifle from the prototype.
2. Characters that survive a server restart, accounts.
3. Sound, day and night light.
4. Phone app and Windows or macOS installer builds.
