# Review task: Drywake on the engine

Version: branch `main`, commit titled "Forbid shooting from inside the town". Review only, change no files.

There are two versions on the author's Mac. This folder is the FOnline engine version. `~/Projects/drywake` is a separate version with a Node.js server, stage 1 of its `PLAN.md`. Do not mix or edit them. Use its owner decisions as requirements here too.

## Read
- `game/scripts/Drywake.fos`: rules shared by both sides, and the whole server (AngelScript)
- `game/scripts/DrywakeClient.fos`: drawing, input, panel
- `engine-trial/server/web-server.py`, `install.sh`, `game/page/`: web page, WebSocket proxy, reconnect, installer
- `engine-trial/changes.patch`: small changes to the engine
- `game/tools/map.py`: turns the painted town into blocked hexes

Skip `prototype/`, `game/art/`, `game/tools/bake.html`. They are the old prototype and generated pictures.
Engine API source: https://github.com/cvet/fonline at `5469504a5f1f513cad441760cbfeba78654034b1`, folder `Source/Scripting`.

## Expected behaviour
- One hex holds one person. 10 or more players share one map and the same enemies.
- 10 action points, full refill in about 7 s. Running costs 0.33 AP per hex. A shot costs 3, an aimed one 4, reloading 2.
- The client only asks. The server decides movement speed, hits, damage, ammo and death.
- Nobody can shoot from inside the town (owner decision, added last, only the outside case was tested).
- Enemies ignore players inside the town. A dead player wakes up in the clinic after 4.5 s.
- A player who leaves disappears from the map. A lost connection reloads the page.

## Check, most important first
1. Cheating: can a modified client run free, shoot too often or through walls, heal, get rivets, crash the server or fill its memory?
2. Remote calls: missing login, dead player, odd or huge values, calls sent very often, calling `EnterWorld` twice.
3. Critter life: objects destroyed inside loops or events, leaving while dead or in a fight, respawn when hexes are busy.
4. `web-server.py` on a public address: stuck connections, thread growth, reading files outside the web folder.
5. `Clock` is a 32-bit count of milliseconds. What breaks after weeks without a restart?
6. Client: touch and mouse mixed, held stick when the window loses focus, cost of `DrawTown` on an old phone.
7. Distance from Fallout rules worth fixing first: hit chance, AP costs, speeds.

8. Compare with stages 2 to 8 of `~/Projects/drywake/PLAN.md`: what does this version already cover, what is missing? Which version should be continued, and why?

## Already known, no need to report
Characters are not saved. No inventory, loot crates, sound or night. No phone chat. No HTTPS. No login or passwords. Players cannot hurt each other.

## Not tested yet
Real phone, the author's Mac, ten real people, days of uptime.

## Answer
In Russian, from serious to minor. For each finding: file and line, what breaks and when, how to fix. Say plainly if a part has no problems. List what you could not check. The engine cannot be built from this folder alone, so mark findings that need a running game.
Write the result into the section "Ревью Codex" of the Drywake page in Notion. If Notion is not available, answer in the current chat.
