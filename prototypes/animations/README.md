# Ceremony player

One player for all 64 badge ceremonies. Parks are data; only Yellowstone has its own drawing code.

**Where things stand:** [`../../docs/animation-status.md`](../../docs/animation-status.md).

## See it

Start NPHopper (`npm start`, or the start file for your computer), then open `http://localhost:8064/prototypes/animations/`. Opening the file directly will not work.

## What is here

| Path | What |
|---|---|
| `player/ceremony.js` | Arrival, frame, landing, glint, nameplate, message, reduced motion |
| `player/rigs.js` | Ten build styles: carve, stack, rise, unfold, drift, pour, grow, freeze, drip, stitch |
| `player/layers.js` | Runs a park's own scene from `scene.json` |
| `player/print.js` | Gives plain drawn shapes the print's grain and rough edge |
| `player/particles.js`, `player/sound.js` | Shared celebration pieces and sounds. All sound is generated, so there is nothing to license |
| `parks.json` | All 64 parks. Built by a script, so do not edit it by hand |
| `<park>/still.webp` | Phone-sized still, also the fallback picture |
| `<park>/before.webp`, other pieces | The still with its feature held back, and the parts that move |
| `player/rest.js` | The quiet movement once the badge has landed: bends the approved still a few pixels, nothing more |
| `rest.json`, `<park>/rest.webp` | What moves at rest in each park, and where. Written by `tools/animations/rest.py`, so edit the plan there. `LIVELY` in that file turns all the movement up or down at once |
| `<park>/scene.json` or `scene.js` | The park's own story. Written by `cut.py`, so edit the plan in `tools/animations/scenes/` |
| `review/` | One contact sheet per region |

## Add a park

1. Put the still at `assets/parks/<slug>/source/approved-still.png`.
2. `python3 tools/animations/intake.py <slug>` checks the frame, size and blank nameplate.
3. `python3 tools/animations/build_parks.py`. The badge now has **base motion**.
4. Describe the park's story in `tools/animations/scenes/<region>.py`: what to cut out, what to hold back, and how the pieces move. Then run `python3 tools/animations/cut.py <slug>`, which writes the pieces, `before.webp` and `scene.json`. It never changes the still. It needs `pip install opencv-contrib-python-headless`. Times use the shared clock: silly moment 4.4–6.4, landing 6.64, held-back feature 7.0–7.65; the finished still takes over at 7.7. If the silly moment is too small to read on a phone, add `focus` to lean in (about 1.2, never above 1.3): `focus=[start,(time,x,y,closeness),…,end]`, ending by 6.4. Run step 3 again.
5. Give it something small to do at rest in `tools/animations/rest.py`, run `python3 tools/animations/rest.py <slug>`, then `node tools/animations/check_rest.js`.
6. `node tools/animations/check.js` draws the regional sheets, then `python3 tools/animations/status.py` updates the report.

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
| `node tools/animations/check_rest.js` | The movement at rest in all 64 parks: starts on the still, stays inside the picture, off in reduced motion. Draws `review/rest.jpg` |
| `node tools/animations/check_player.js` | Live play, skip, phone sizes, missing art, layered scenes |
| `node tools/animations/check_app.js` | The whole app: the location gate, locked parks, check-in, replays, living portraits on the wall, offline use, reduced motion, seven screen sizes, and all 64 ceremonies |
