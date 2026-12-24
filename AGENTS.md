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
11. New versions reach the server through GitHub releases: `engine-trial/server/release.sh v13 <package> "What changed"`. The server installs the latest release by itself within a few minutes, and `/version.txt` on the server shows the result. Publish only after the author said yes to that version. The package must be built with the same channel key as before, otherwise the server refuses it.
