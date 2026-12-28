# NPHopper Animation System

Sections 5 and 6 of the creative system: how a park becomes a badge, and how we celebrate it. Needs `nphopper-creative-bible.md` for anatomy and terms.

**Status:** v0.1, PROPOSED.

---

## 5. Animation system

### Three principles

1. **Things arrive with weight.** Objects slide, drop, pour, grow or click. Nothing in the badge simply fades in.
2. **The picture makes the frame.** Whatever built the landscape also builds the badge: poured parks pour their brass, stacked parks stack their rails.
3. **The joke is the last push.** Wherever it makes sense, the silly moment causes the lock-in. A bear bumps it straight. A sneeze knocks it level.

### The six phases

Three fixed lengths, set by the park's tier. Times are start to end in seconds.

| Phase | Allowed length | Tier 1 (7.6 s) | Tier 2 (8.6 s) | Tier 3 (9.6 s) |
|---|---|---|---|---|
| 1 Arrival signal | 0.8–1.2 | 0.0–1.0 | 0.0–1.1 | 0.0–1.2 |
| 2 Environmental build | 2.0–2.6 | 1.0–3.0 | 1.1–3.4 | 1.2–3.8 |
| 3 Badge construction | 2.0–2.5 | 3.0–5.0 | 3.4–5.6 | 3.8–6.2 |
| 4 Silly moment | 0.7–1.1 | 5.0–5.8 | 5.6–6.5 | 6.2–7.2 |
| 5 Final lock-in | 0.5–0.8 | 5.8–6.4 | 6.5–7.2 | 7.2–8.0 |
| 6 Celebration | 1.2–1.8 | 6.4–7.6 | 7.2–8.6 | 8.0–9.6 |

Use the tier times by default. A park may move a boundary inside the allowed range, but its total must match its tier within 50 ms. After the timeline ends, the finished badge rests on screen until the user acts.

### What must happen in each phase

| Phase | Every park | Different per park |
|---|---|---|
| 1 Arrival | Screen dims to Night Pine, an empty hook swings once in a pool of light, a cue from the park enters from an edge | The cue: a drip, a feather, a gust, a rumble |
| 2 Build | Three or more depth layers enter back to front. At least one covers another. The primary motif is recognisable by the end | Motifs, atmosphere, direction |
| 3 Construction | Rails, crest, fillet, plate, boss, in that order. At least four separate contact moments. Ends hanging 2–4° crooked or 8–12 px off | The rig |
| 4 Silly | One actor, one action, one reaction. Everything else holds still. Includes a pause of 150 ms or more | The gag |
| 5 Lock-in | Badge squares up, one strong contact, brass glint travels left to right. **Identical timing in all parks** | Only what causes it |
| 6 Celebration | See section 6 | Particle kit |

The unlock message appears 200 ms after celebration starts, below the badge.

### Easings

| Token | Curve | Use |
|---|---|---|
| `settle` | `cubic-bezier(0.16, 1, 0.3, 1)` | Landscape layers arriving |
| `drop` | `cubic-bezier(0.55, 0, 1, 0.45)` | Anything falling, always followed by contact |
| `pop` | `cubic-bezier(0.34, 1.56, 0.64, 1)` | Small things: sprouts, screws, critters. Never the whole badge |
| `breathe` | `cubic-bezier(0.37, 0, 0.63, 1)` | Fog, water, idle loops |
| `lock` | 90 ms `drop`, then 6 px overshoot, then 160 ms `settle` | Lock-in only |
| `twos` | Stepped at 12 frames per second | Characters and critters |

**Signature look:** critters move on `twos` while the landscape and camera move smoothly. That contrast reads as hand-made. Do not smooth the critters.

### Construction rigs

A rig is a reusable timeline for phases 2 and 3. Parks supply art and one twist, described in the matrix. Building ten rigs well is what makes 64 ceremonies affordable.

| Rig | Action | How the frame forms | Main technique | Parks |
|---|---|---|---|---|
| `carve` | Material removed from a solid block | Chips fall and leave rails behind | Stepped mask reveal | 11 |
| `stack` | Pieces drop and pile up | Rails arrive as stacked planks | Staggered drops with small wobble | 8 |
| `rise` | Things come up through a surface | Rails are pushed up from below | Upward move behind a horizon mask | 7 |
| `unfold` | Flat paper hinges into depth | Rails unfold from behind the picture | 3D rotation around a hinge | 7 |
| `drift` | Wind or water lays down layers | Rails are swept into place and brushed clean | Sideways travelling mask | 7 |
| `pour` | Liquid fills the window | Brass pours round the fillet and sets | Rising or radial mask with a wobbling edge | 6 |
| `grow` | Shoots and branches extend | Rails grow as timber, then square off | Path or scale growth from a base | 6 |
| `freeze` | Material hardens or crystallises | Frost or crystal races along the rails | Faceted mask, bright leading edge | 4 |
| `drip` | Drops fall and build where they land | Drips harden into crest, then rails | Drop, splash, scale up | 4 |
| `stitch` | Thread pulls pieces together | Rails are sewn on and pulled tight | Dashed path reveal, then pull together | 4 |

`stitch` means camp-patch sewing or riveting. It must never imitate Native weaving, basketry or beadwork.

### Camera

- One virtual camera moves the scene. The frame never appears to be filmed by a second one.
- Phase 1 at scale 1.00. Phases 2–3 make one slow push to 1.08, with 1.12 as the maximum.
- Phase 4 holds completely still so the joke can land. **Exception, `focus`:** where the joke is too small to read on a phone, the viewer leans in slowly, about 1.2 times and never more than 1.3, with the park's name always on screen, and is back before the badge lifts at cue 6.4. Used only for Yosemite, Zion, White Sands, Kobuk Valley, Lake Clark and Cuyahoga Valley. It is off in reduced motion.
- Phase 5 returns to 1.00 and may shake once: 6 px at most, 200 ms at most.
- Layers move by depth: far 0.2, mid 0.5, near 1.0 and foreground 1.2 times the camera movement.
- No rotation, whip pans or zooms through the screen.

### Entry and exit

- **Entry:** the passport dims and slides back over 300 ms, before time zero.
- **Rest:** after the ceremony the finished picture stays quietly alive for as long as it is open. Each park has two to four small movements of its own: wind, water, a drifting cloud, a critter looking up and back. Loops run from about 2 to 14 s at different lengths, so the whole never visibly repeats. It should be noticed without looking for it, and never compete with the picture: clouds move about 12 px each way on a phone, heads turn about 3 to 14 degrees, and wind crosses grass and leaves in gusts. Nothing new enters or leaves, and solid things stay solid. It fades in from the approved still, stays inside the frame, has no sound, and is off in reduced motion. The still itself is never repainted.
- **Exit:** the badge shrinks and flies to its own hook on the wall over 600 ms, turns into its tile halfway, and swings once. The wall is already scrolled to the right place.

### Skipping, replay and interruption

| Situation | Behavior |
|---|---|
| Tap during the ceremony | Shows a Skip button. A second tap, or Skip, jumps to the lock-in. The lock-in always plays |
| Replay | "Hang it again", available on every earned badge. Plays in full, never counts as a visit |
| Call, lock screen or app switch | On return, show the finished badge with an offer to replay. Never resume halfway |
| Crash or closed app | The badge was saved before the animation, so it is on the wall |
| Low power, or below 40 fps in phase 1 | Drop particles by half and turn off parallax. Length does not change |

### Reduced motion

Used when the system asks for reduced motion or the user turns it on in settings. It is a designed experience and not a missing one.

| Time | What shows |
|---|---|
| 0.0–0.8 s | Still 1: landscape inside a bare outline |
| 0.8–1.6 s | Still 2: the frame complete, with the gag as a single drawing |
| 1.6–3.0 s | Still 3: finished badge, printed confetti in the margins, unlock message |

Stills cross-fade over 300 ms. No movement, scale, shake, parallax or particles. Screen-reader announcement: "Yellowstone, badge 1, added to your wall," then the unlock message.

### Flash and comfort limits

- Never more than three flashes in any second.
- No full-screen change in brightness faster than 200 ms.
- Lightning, lava and fireflies use soft pulses of 300 ms or more.

### Sound

Not needed for the first prototype, but leave hooks for it. Off by default, follows the phone's silent switch, and never carries information alone.

| Phase | Sound |
|---|---|
| 1 | Hook squeak and one park cue |
| 2 | Quiet natural bed: wind, water, insects |
| 3 | Real material: wood, brass, stone, screws |
| 4 | A short silence, then one dry comic sound |
| 5 | The same low wooden clunk in every park. This is the brand sound |
| 6 | Three-note motif on a park-appropriate instrument. No traditional or ceremonial music without a commissioned musician |

Vibration: a light tick for each contact in phase 3, one firm tap at lock-in. Follows system settings.

### Quiet mode parks

Mesa Verde uses quiet mode: no comic sound, no lock-in shake, half the particles, and warm light in place of ribbons. Any park may be moved to quiet mode by its cultural reviewer.

### Silly moment rules

- Readable without sound and without knowing the park.
- Finished in 1.1 s or less.
- Never covers the nameplate.
- No one is hurt, frightened or mocked. Animals keep their dignity, mostly.
- Never shows people touching, feeding or approaching wildlife, leaving a boardwalk, or standing on an arch or cliff edge.
- Never involves sacred places, stories, historic dwellings or historical suffering.

---

## 6. Celebration system

One shared celebration called **the Hurrah**. Parks change what flies, not how it flies.

### Choreography

Times start at the beginning of phase 6. Tier 1 ends at 1.2 s, so its last step is shorter.

| Time | What happens |
|---|---|
| 0.00 | Two bursts from behind the lower frame corners, fanning up and out at 60–80° |
| 0.10 | Glint reaches the medallion, which flares softly for 300 ms |
| 0.20 | Unlock message rises 12 px into place |
| 0.40 | Ribbons cross *behind* the crest |
| 0.60 | Particles are falling only outside the badge |
| 1.0 to end | Last pieces settle and fade. One stays resting on the top of the frame |

That last resting piece (a leaf, a feather, a snow puff) remains while the badge is on screen.

### Limits

| Rule | Value |
|---|---|
| Particles on screen | 60 maximum, 30 on low power |
| Park-specific share | At least 70%; the rest are small brass stars |
| Size | 12–36 px on a phone |
| Badge area covered | 10% at most, and none after 0.6 s |
| Nameplate and message covered | Never |
| Colours | Park palette and Brass only. No rainbow confetti |

Gravity depends on the material: leaves and feathers drift, stone chips drop, bubbles and embers rise, snow wanders.

### Milestones

These play **after** a normal ceremony and never lengthen it.

| Milestone | Moment | Length |
|---|---|---|
| First badge | The museum lights come on along the empty wall, one lamp at a time | 2 s |
| Region complete | Brass picture lights above that region switch on permanently | 2 s |
| 10, 25 and 50 parks | A small brass plaque is screwed under the wall's title | 1.5 s |
| All parks | See "Full collection" in the product rules | 12 s, skippable |

Revisits do not play the ceremony. A brass tack taps into the frame in 0.8 s.
