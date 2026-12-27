# Ceremony player

One player for all 64 badge ceremonies. Parks are data; only Yellowstone has its own drawing code.

**Where things stand:** [`../../docs/animation-status.md`](../../docs/animation-status.md).

## See it

From the repository root run `python3 -m http.server`, then open `http://localhost:8000/prototypes/animations/`. Opening the file directly will not work.

## What is here

| Path | What |
|---|---|
| `player/ceremony.js` | Arrival, frame, landing, glint, nameplate, message, reduced motion |
| `player/rigs.js` | Ten build styles: carve, stack, rise, unfold, drift, pour, grow, freeze, drip, stitch |
| `player/layers.js` | Runs a park's own scene from `scene.json` |
| `player/particles.js`, `player/sound.js` | Shared celebration pieces and sounds. All sound is generated, so there is nothing to license |
| `parks.json` | All 64 parks. Built by a script, so do not edit it by hand |
| `<park>/still.webp` | Phone-sized still, also the fallback picture |
| `<park>/scene.json` or `scene.js` | The park's own story, once its art is cut |

## Add a park

1. Put the still at `assets/parks/<slug>/source/approved-still.png`.
2. `python3 tools/animations/intake.py <slug>` checks the frame, size and blank nameplate.
3. `python3 tools/animations/build_parks.py`. The badge now has **base motion**.
4. Cut the actor and the held-back feature, repaint what was behind them, and write `<slug>/scene.json` (format at the top of `layers.js`). Times use the shared clock: silly moment 5.3–6.4, landing 6.64, held-back feature 7.0–7.6. Keep the layers until 7.7, when the finished still takes over. Run step 3 again.
5. `node tools/animations/check.js` draws the regional sheets, then `python3 tools/animations/status.py` updates the report.

Never change the landing. It is the same in every park, except Mesa Verde, which settles quietly.

## Use it in the app

```js
import { createCeremony } from './player/ceremony.js';
const c = await createCeremony(canvas, { park, base: '/animations/', sound: true, onLanded, onDone });
c.play();   // also: skip(), finish(), seek(seconds), resize(), destroy()
```

- **Save the visit before calling `play()`.** An interrupted animation must never cost someone a badge.
- `c.status` is `ceremony`, `still-only` or `missing-art`. With `missing-art`, `play()` returns `false`.
- If `createCeremony` fails, show `<park>/still.webp` with the name and message as text.
- Announce the name and message to screen readers in `onDone`. The canvas is invisible to them.
- The phone's reduced-motion setting is followed automatically: three still pictures over three seconds.

## Checks

| Command | Proves |
|---|---|
| `node tools/animations/compare_yellowstone.js` | Yellowstone still matches the approved motion. The only intended change is after 8.2 s, when leftover pieces now fade out |
| `node tools/animations/check.js` | Every park with art runs, ends steadily, and is loudest at the landing |
| `node tools/animations/check_player.js` | Live play, skip, phone sizes, missing art, layered scenes |
