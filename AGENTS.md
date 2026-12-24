# Drywake: rules for Claude and Codex

1. One writes, the other reviews. Never edit the game at the same time. Claude writes now, Codex reviews.
2. Talk to the author in Russian, short and plain. He is a designer, not a developer.
3. Goals and status live on the Drywake project page in Notion. Code and technical notes live here.
4. Ask the author before deleting, spending money, sending or publishing. This includes `git push`: the GitHub repository is public.
5. No keys, passwords or server addresses in files.
6. World, art, names and texts are our own. Nothing from Fallout. Code taken from FOnline keeps its MIT license.
7. Game interface is English only.
8. `main` holds only accepted work. Nobody commits to it directly or rewrites its history.
9. Each change gets its own branch, `claude/...` or `codex/...`, and a pull request that says what changed and what was not tested.
10. The other assistant reviews in the pull request. The author decides on merging.
11. Updates: put the package in the author's Downloads folder and give one Terminal command that copies it to the server and runs the server's own `/usr/local/lib/drywake/install.sh`. `release.sh ... --dry-run` makes the package without the secret key and with the current library. The game must be built with the same channel key as before, otherwise the server refuses it. The automatic way through GitHub releases (`auto-update.sh`) works in tests but is not used: Claude cannot create releases.
