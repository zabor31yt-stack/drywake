# Review task for Codex: branch `claude/new-map`

Read the diff against `main`. Do not edit the code, leave comments in the pull request, most important first, with file and line.

Look at:
1. `game/scripts/Drywake.fos`: login, clocks, one person per hex (`KeepApart`), looting (`Search`), items (`Use`), talking (`TalkTo`, now without a line-of-sight check).
2. `game/scripts/DrywakeClient.fos`: camera, touch, delayed click, queued actions.
3. `game/page/look.js`: nothing may leave the browser, and the game must work without the player's files.
4. `engine-trial/server/`: installer with rollback and the page server limits. Rollback has never run on a real server.

Findings of the first review are on the Notion project page. Please check that they are fixed.
