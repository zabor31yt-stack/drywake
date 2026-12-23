# Scale and frames

Author's decision, 23 December 2026: everything we draw is checked against the original for size and number of frames. This includes houses, rocks, trees and items, which come later.

- Hex 32 x 12 pixels. A standing person is 64 tall and 24 wide, the great scorpion 82 x 96, the small one 41 x 48. Our sheets are drawn at 1.5 of that.
- Walking: 8 frames over 2 hexes, 80 pixels a second. Running: 10 frames over 4 hexes, twice as fast.
- The foot stays in place inside a frame, the figure moves on with the next frame. See `DrawMan` in `DrywakeClient.fos` and the engine guide `sprite-root-motion.md`.
- Frame counts: stand 12, walk 8, run 10, raise the gun 4, shoot 5, lower it 3, hit 6, search 9, open 11, fall 11, punch 11 (10 or 11 in the original).
- `library/orig.json` holds the measured numbers, `ours.json` the sizes of our sheets. The page `library/index.html` compares both.
