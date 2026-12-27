# Yellowstone Ceremony: Codex Handoff

**The task:** reproduce the approved 8.6-second ceremony with final artwork and final sound. The motion is locked. Do not redesign the badge, the story or the timing.

## Use these, in this order

1. **Look:** [`reference/yellowstone-badge-approved.png`](reference/yellowstone-badge-approved.png). The final frame must match it, plus the name text and one pine sprig.
2. **Motion:** [`../prototypes/yellowstone-rough/yellowstone-rough.mp4`](../prototypes/yellowstone-rough/yellowstone-rough.mp4). This is how it should feel.
3. **Exact timing:** the "Approved timing" table in [`yellowstone-storyboard.md`](yellowstone-storyboard.md), and `index.html` in the prototype. That file has an internal clock: its `MAP` converts real seconds to cue times, so read real times from the table and not from the drawing code.
4. **Layers:** the layer list in the storyboard.

Where older documents disagree, the approved image, the video and the timing table win.

**Update:** Yellowstone now runs in the shared player, [`../prototypes/animations/`](../prototypes/animations/README.md). Put final art in `yellowstone/art/` there. The motion is unchanged, except that leftover celebration pieces fade out before the end.

## Do in this order

| # | Work | Done when |
|---|---|---|
| 1 | **Front-facing bison heads**, drawings B to H | They look like the same animal as the approved bison: same fur, colours, print texture and rough edges. The level gaze (D) is calm and deadpan. A person has approved D before the rest are drawn |
| 2 | **Bison walk** | Clear steps, hooves planted while carrying weight, slows and stops in the approved pose. No bounce |
| 3 | **Repaint hidden areas** | Sky behind the geyser, middle of the tree line, steam edges, right side of the hot spring, ground behind the bison, bare wood under plate and carvings. No seam visible at full size |
| 4 | **Sharper master art** | At least 1200 px wide across the frame |
| 5 | **Final sound** | Landing is clearly the loudest and deepest moment |
| 6 | **Assemble** | Passes every check below |

## Must stay true

- **Look at the user:** 0.40 s, from 5.57 to 5.97, with nothing else moving.
- **Landing:** 6.64 s. Heaviest moment in picture and sound. One settle, then stillness, then one glint from 6.84 to 7.12.
- **Vent:** the wisp and the failed sputter both stay attached to the vent. No water bead, bubble or loose puff on or above it at any time before the eruption at 7.10.
- **Geyser:** not visible until the end. It completes the badge.
- **Badge size:** nearly the full width of the phone, about two-thirds of the height. It never shrinks for the message.
- **Nameplate:** live text, never part of the artwork. Never covered.
- **Grasshopper:** on its rock, still, never pointed out.
- **Reduced motion:** three stills over 3 seconds, as in the storyboard.
- **No** human expressions on the bison, no redesign, no new style.

## Not decided yet

Ask the human before choosing:

- **Website or native app.** Build the ceremony so it does not depend on the answer.
- **Sound on or off by default.** The animation system says off. The prototype has it on so the landing can be judged.

## Checks for Antigravity

- Compare stills with the prototype at 2.5, 3.0, 3.3, 5.3, 5.8, 6.24, 6.64, 6.95, 7.3 and 8.6 seconds.
- Step frame by frame through 2.2–3.5 and 5.1–5.6 and confirm that nothing detaches from the vent.
- Check 360 × 800, 375 × 667, 390 × 844, 430 × 932 and a desktop window.
- Test on at least one real iPhone and one real Android phone. The prototype has only been tested in a desktop browser at phone sizes.
