# Yellowstone rough animation

A motion test for judging the story and timing. It is **not** app code and not final art.

- Easiest: watch `yellowstone-rough.mp4`, or download and open `yellowstone-standalone.html`, which is one file and needs no sign-in or connection.
- Working version: `index.html`, which loads the pieces in `art/`. Rebuild the standalone file after changing it.
- Controls: tap to play, half speed, step through, sound, reduced motion. `window.seek(5.8)` in the console jumps to any moment, for screenshots.
- `art/` holds pieces cut from the approved badge. Hidden areas were filled in automatically, and the front-facing bison heads are rough drawings. All of these need proper artwork.
- `tools/` holds the scripts that made the pieces, kept for reference. They expect a scratch folder and are not a build step.

## Status

**Approved by the human:** story, timing and motion.

**Not final:** the artwork and sound. See `../../docs/yellowstone-codex-handoff.md`. In short:

1. Repaint the areas filled in by script: sky behind the geyser, middle of the tree line, steam edges, right side of the hot spring, ground behind the bison, wood under the nameplate and carvings.
2. Draw the front-facing bison heads (C, D, E, F, G, H) properly, to match the approved bison.
3. Draw a proper walk. The current one swings four legs cut from the still picture.
4. Replace the generated placeholder sounds.
