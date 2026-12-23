# Review task for Codex: branch `claude/new-map`

Do not edit the code. Answer in the pull request. Every finding: file and line, what is wrong, how The Life After does it (file and line there), how serious it is.

## 1. Main question: do we follow The Life After?
The reference is https://github.com/cvet/fonline-tla and the engine guides in https://github.com/cvet/fonline (`Docs/en`). Compare with our `game/scripts/` and `game/page/`, and list what matches, what differs and what is missing:
- cursors and what the default cursor does: there `Cursor.fogui`, `FixedDropMenu.fos`, `DropMenuHandler.fos`, `GuiScreensExt.fos`; here `Target`, `Click`, `DrawCursor` in `DrywakeClient.fos`, and `cursors.js`;
- hotkeys: there `InputHandler.fos` and the help text; here `OnKeyDown`;
- walking and running speed, frames per step, one critter per hex, the route: see `docs/SCALE.md`, `Foot` in `Drywake.fos`, `DrawMan`;
- map scrolling and centring: `MoveCamera`, `FindEdge`;
- action points, chance to hit, aimed shots, reloading, looting: `Drywake.fos`;
- sounds: there `Sounds.fos`, `Effects.fos`; here `sound.js`, `Hear`.
Left out on purpose for now: explosions, wear, poison, critical hits, injuries, character builds, misses hitting neighbours, weapon jams, hold-button menu.

## 2. The game itself
Login, clocks, `KeepApart`, `Search`, `Use`, `TalkTo` in `Drywake.fos`; delayed clicks, touch and the six-way stick in `DrywakeClient.fos`; one fixed pixel density in `game/tools/asm.sh`; installer with rollback in `engine-trial/server/`. Are the findings of the first review fixed?

## 3. The library, `library/`
Do its numbers in `orig.json` and `ours.json` and its tables of movements, cursors and keys agree with the code and with The Life After? Is the page itself sound?

## 4. The player's files
`look.js`, `sound.js`, `library/index.html`: nothing may leave the browser, a broken archive must not break the game, the game must work without files.
