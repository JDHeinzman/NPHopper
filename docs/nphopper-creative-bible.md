# NPHopper Creative Bible

The entry point for everyone working on NPHopper, human or agent. If two documents disagree, this one wins, except that a park's **review flag** in the matrix overrides everything.

**Status:** v0.1, PROPOSED. Nothing is final until a human marks it LOCKED in the decision log (section 2).

## Where everything lives

| # | Section | Document |
|---|---|---|
| 1 | Creative north star | this file |
| 2 | Shared-agent workflow | this file |
| 3 | Visual identity | this file |
| 4 | Badge design system | this file |
| 5 | Animation system | `nphopper-animation-system.md` |
| 6 | Celebration system | `nphopper-animation-system.md` |
| 7 | Passport UX | `nphopper-product-rules.md` |
| 8 | Location check-in behavior | `nphopper-product-rules.md` |
| 9 | Asset-production rules | `nphopper-asset-spec.md` |
| 10 | 65-park matrix | `nphopper-park-matrix.md` |
| 11 | Prototype recommendation | this file |
| 12 | Risks and consistency problems | this file |
| 13 | Production workflow | this file |
| – | **Yellowstone animation storyboard, current** | `yellowstone-storyboard.md` |
| – | Visual direction options, kept for history | `nphopper-visual-directions.md` |

---

## 1. Creative north star

> **Somewhere there is a small natural-history hall with 65 empty hooks on its longest wall. Every park you visit hangs its own portrait there.**

Never show the building, a gift shop, a tourist attraction or a showman. We only ever see the wall.

That is the whole idea. The user does not "collect a badge"; a portrait of the park builds itself in front of them and takes its place on their wall. We call the wall **the Long Wall**.

### What the tone means in practice

| Word | What we do | What we do not do |
|---|---|---|
| Hand-crafted | Visible brush edges, slightly uneven lines, characters animated at 12 frames per second | Clean vector gloss, 3D renders, app-store gradients |
| Warm | Light always has a colour: amber, peach, gold | Pure white or pure black anywhere |
| Slightly mysterious | Things are partly hidden, then revealed: fog, dark hooks, a hidden hopper | Codes, conspiracies, monsters, cults, puzzles |
| Quirky | Animals have manners and small embarrassments | Animals talking, winking, dancing or wearing sunglasses |
| Playful | One joke per ceremony, under a second | Running gags, sarcasm, jokes at the user's expense |
| Rewarding | Weight, contact, a click you can almost feel | A fade-in with confetti |

### The hidden hopper

NPHopper's signature is a tiny grasshopper hidden in every badge, like a painter's mark.

- About 40 px tall on the 1600 px master, painted in the park's own palette. It never glows, moves or gets mentioned during the ceremony.
- Tapping it when viewing an earned badge makes it hop once and marks it found. No counters or nagging.
- Its position for each park is in the matrix.
- Original design: a plain green-brown grasshopper with a small bedroll on its back. No face beyond an eye. No hat.

### Voice

Short, dry and kind; a museum label written by someone who loves the place.

- Unlock messages: 60 characters at most, no exclamation marks, at most one joke.
- Facts: 120 characters at most, one checkable claim, no joke.
- Never use "Congratulations", "Awesome", "Achievement unlocked" or "Adventure awaits".

### Staying clear of Gravity Falls

The brief allows shared feelings, never shared pictures. These are banned from prompts, art and code names:

- The show's title, characters or creators' names in any AI prompt, even as "in the style of"
- Triangles with eyes, ciphers, runes, coded text, or hands with six fingers
- A red or maroon journal with a gold emblem or numbered cover
- A ramshackle A-frame gift shop, or a missing letter on a sign
- Pine-tree caps, fezzes, question marks as decoration, plaid-shirt sidekicks
- Its lettering, title-sequence compositions or colour-graded forest-sunset look

If a reviewer says "this looks like that show", the asset fails. No debate needed.

---

## 2. Shared-agent workflow

### Who does what

| Role | Owns | May not |
|---|---|---|
| **Human** | Approval, LOCKED status, cultural and legal calls | – |
| **Claude** | The five docs, park briefs, copy, creative review | Mark its own work approved |
| **Codex** | Asset generation, manifests, frontend code | Change a brief to match what was generated |
| **Antigravity** | Batch runs, browser tests, contact sheets, visual QA reports | Fix failing art silently; it reports instead |

### Rules for handing work over

1. **The repo is the memory.** A decision made in chat does not exist until it is in `docs/`.
2. **One park, one folder, one branch.** Use `park/<slug>` for park work and `system/<topic>` for shared pieces. Two agents never work in the same park folder at once.
3. **State lives beside the asset.** Each park folder has a `review.json` with its status (see the asset spec).
4. **Status moves in one direction:** `brief` → `emblem` → `layers` → `motion` → `qa` → `approved`. A failed check sends it back one step with a written reason.
5. **End each session with a handoff note** in the commit or PR description: what changed, what is unfinished, what the next agent should do first.
6. **Shared pieces are protected.** Frame, plate, fonts, easings and rigs change only through a `system/` branch, followed by a fresh contact sheet of every finished park.

### Decision log

Append only. Supersede a decision with a new row; do not edit old ones.

| ID | Decision | Status |
|---|---|---|
| D-001 | The product metaphor is the Long Wall: framed portraits on hooks | PROPOSED |
| D-002 | Badge master is 5:8 portrait, 1600 × 2560 px | PROPOSED |
| D-003 | One frame body with nine crest variations | PROPOSED |
| D-004 | Badge numbers follow date of establishment as a national park and never change | PROPOSED |
| D-005 | Ceremony is six phases with three fixed lengths: 7.6, 8.6 and 9.6 s | PROPOSED |
| D-006 | The passport is a grid grouped by region; the map comes later | PROPOSED |
| D-007 | The ceremony starts only when the user taps, never on arrival by itself | PROPOSED |
| D-008 | The badge is saved before the animation starts | PROPOSED |
| D-009 | Names and frames are never drawn by AI image generation | PROPOSED |
| D-010 | Yellowstone is the prototype, followed by a four-park proof set | PROPOSED |
| D-011 | No photo uploads in v1 | LOCKED by the original brief |
| D-012 | Visual direction for Yellowstone: the relic, built as a miniature painted theater. Options and reasoning in `nphopper-visual-directions.md` | PROPOSED |
| D-013 | Yellowstone badge art is final: flat vintage screen print in a warm carved walnut and brass frame with an empty nameplate. See `reference/yellowstone-badge-approved.png`. Replaces D-002 (5:8 ratio) and D-012 (layered theater look). The approved frame also has no emblem medallion or number oval | LOCKED by the human |
| D-014 | Setting is a small natural-history hall. Never show a building, gift shop, tourist attraction or showman | LOCKED by the human |
| D-015 | The "alive" detail stays subtle: one tiny figure or animal shifts slightly when a badge is reopened | LOCKED by the human |
| D-016 | The hidden grasshopper is the signature on every badge | LOCKED by the human |
| D-017 | The bison sneeze is Yellowstone's gag, and it straightens the crooked badge | LOCKED by the human |
| D-018 | Yellowstone motion follows `yellowstone-storyboard.md`: the geyser is held back and completes the badge at the end, with one small early hint (now steam only, see D-022) | LOCKED by the human |
| D-019 | The badge fills roughly two-thirds of a standard phone screen. The unlock message appears beneath it after lock-in and never shrinks it | LOCKED by the human |
| D-020 | Yellowstone story and timing approved for the rough prototype, with a 0.40 s bison look. Artwork and bison motion are not yet production-ready | LOCKED by the human |
| D-022 | The Yellowstone water bead is removed because it read as a bubble. The only early hint is a thin wisp of steam attached to the vent | LOCKED by the human |
| D-026 | All 64 parks are storyboarded. The next step for each is one finished still; no animation until the human asks | LOCKED by the human |
| D-023 | One frame outline for every park, exactly as approved for Yellowstone. Only the carved ornament and sprigs change. Replaces the nine crest shapes in D-003 | LOCKED by the human |
| D-024 | Every park holds back one feature that completes the badge after the landing. Storyboards live in `storyboards/`, in regional batches | LOCKED by the human |
| D-025 | Claude storyboards, Codex makes production prompts and assets, Antigravity batch-tests | LOCKED by the human |
| D-027 | The interface is part of the same room as the badges: green block-printed wallpaper, walnut, brass, parchment and vermilion enamel. Locked parks are empty hooks with the pale impression of a frame; Similar mood to the frames, not a copy of them | PROPOSED |
| D-028 | At setup, each person is asked once which parks they visited before NPHopper. Those portraits hang from the start. After that only a check-in fills a hook, unless the whole wall is started over. When a national park is added later, everyone already set up is asked once about that park alone. A wall can be saved to a file and loaded elsewhere; loading only adds | LOCKED by the human |
| D-030 | № 65 Ocmulgee Mounds shows the Great Temple Mound, calm and untouched by the joke, and joins the parks awaiting cultural review. Picture and animation approved by the human, and added to the app, on December 31, 2026 | Mound chosen by the human; the rest PROPOSED |
| D-029 | Check-in uses the parks' real boundaries, from National Park Service files, instead of one circle per park. The whole circle of uncertainty must fit inside, with 250 m to spare | PROPOSED |
| D-021 | Yellowstone motion is final. Ready for Codex to reproduce with final artwork and sound, following `yellowstone-codex-handoff.md`. Nothing may float free above the vent before the eruption. Replaces the motion part of D-020 | LOCKED by the human |

### Open questions for the human

1. **Parks visited before the app existed.** Answered by D-028.
2. **Native app or website?** Arrival detection while the phone is in a pocket needs a native app. A website can only check when it is open. The product rules work for both.
3. **The word "passport".** See risk R2.
4. **Cultural review budget.** Several parks need outside reviewers, and American Samoa may need a commissioned artist.

---

## 3. Visual identity

> **Partly out of date.** The approved Yellowstone art (D-013) changed the look. Where this section disagrees with `reference/yellowstone-badge-approved.png` or `yellowstone-storyboard.md`, follow those. **The nine crest shapes, emblem medallion, region inlay and number boss described here are retired** (D-013, D-023). Per-park direction is in `storyboards/`.

### Ingredients

| Borrowed from | What we take |
|---|---|
| Vintage park posters | Flat layered shapes, limited colours, big quiet skies |
| Natural history plates | Accurate animals and plants |
| Old museum displays | Brass plates, catalog numbers, picture lights, labels on the back of frames |
| Hand-painted signs | Slab lettering with a slight brush wobble |
| Camp patches | Bold emblems that survive at thumbnail size |

Do not copy specific historic posters, including the WPA park series. Take the method, not the pictures.

### Core colours

These belong to the frame and app. Park palettes sit inside the window.

| Name | Hex | Use |
|---|---|---|
| Lodge Ink | `#2B2118` | Text on light, outlines |
| Walnut | `#5A3A22` | Frame body |
| Walnut Shadow | `#38230F` | Frame recesses |
| Brass | `#C9973B` | Fillet, number boss, hooks |
| Brass Light | `#F0CE7F` | Highlights only, never text on light |
| Parchment | `#F4E7C8` | Nameplate, day background |
| Night Pine | `#14231F` | Ceremony backdrop, dark theme |
| Signal Vermilion | `#C8402A` | Primary button, "new" marker. Use sparingly |

### Typography

| Role | Typeface | Rules |
|---|---|---|
| Plates and big headings | **Bevan** | Capitals, tracking +20. Never below 20 px in the app |
| Everything else | **Bitter** | Body 16 px or more, weight 400 to 700 |

Both are free under the SIL Open Font License, and self-hosted. No third typeface and no fake handwriting.

**ʻOkina warning.** Bevan has no ʻokina (U+02BB) glyph; this was checked against the font files. On plates, draw it once from Bevan's left single quote (U+2018) and reuse that shape. In live text always use the real U+02BB character and set the word in Bitter, which has it. Bevan does include Ā and the en dash. "Hawaiʻi" and "Haleakalā" are never simplified on badges.

### Drawing style

- **Shapes:** flat, gouache-like, three to five tonal steps per object. No airbrush gradients except skies and glow.
- **Line:** Deep colour from the park palette, never black; 6 to 10 px on the master, slightly uneven. Used on foreground objects only.
- **Texture:** one shared paper grain, multiplied at 12%. Never baked in per park.
- **Light:** always from the upper left at about 10 o'clock, on frame and art alike. If the sun is visible elsewhere in the scene, the art follows its sun and the frame does not change.
- **Depth:** far layers are lighter and closer to Sky; near layers are closer to Deep.
- **Animals:** accurate anatomy, simplified shapes. Comedy comes from timing, not from human faces.
- **People:** tiny, faceless hikers under 5% of window height, in varied skin tones and clothing. Never identifiable, never in traditional dress.

---

## 4. Badge design system

> **Partly out of date.** The approved Yellowstone art (D-013) changed the look. Where this section disagrees with `reference/yellowstone-badge-approved.png` or `yellowstone-storyboard.md`, follow those. **The nine crest shapes, emblem medallion, region inlay and number boss described here are retired** (D-013, D-023). Per-park direction is in `storyboards/`.

### Anatomy

All coordinates are on the **1600 × 2560 px** master, origin top left.

```text
        ______( emblem )______          crest zone        y   40 –  400
       |  ________________  |
       | |                | |
       | |     window     | |          window            x 180 – 1420
       | |    1240 wide   | |                            y  400 – 1940
       | |                | |
       | |________________| |
       |  [   nameplate  ]  |          nameplate         x 140 – 1460, y 1980 – 2400
       |______( № 01 )______|          number boss       y 2400 – 2510
```

| Part | Specification | Varies by park? |
|---|---|---|
| Frame body | Outer edge x 40–1560, y 40–2520. Painted walnut with carved grain, lower corners clipped at 45° by 60 px | No |
| Crest | Top profile, y 40–400. One of nine shapes. The window may rise into it as far as y 300, never behind the medallion | Chosen from nine |
| Emblem medallion | Brass disc, 260 px, centred at (800, 230). Primary motif as a one-colour relief of at most 12 shapes | Yes |
| Brass fillet | 14 px inner line between wood and window | No |
| Region inlay | 36 px painted band on both side rails, in the region colour | By region |
| Window | The illustration | Yes |
| Nameplate | Parchment enamel on brass, two screws, Lodge Ink text | Text only |
| Number boss | Brass oval, 320 × 110 px, centred, "№ 01" in Bevan | Number only |
| Picture light | Warm pool of light from above, over the finished badge | No |

Wood, light, plate and boss are identical on every badge. That sameness is what makes it a family; everything inside the window is free to be different.

### Crests

| Crest | Profile | Suits |
|---|---|---|
| `gable` | Steep pitched roof | Big ranges |
| `arch` | Clean half round | Arches, bridges, canyons, geysers |
| `mesa` | Flat top with two steps each side | Layered rock |
| `wave` | Three soft scallops | Coast and islands |
| `grotto` | Uneven hanging curve, stalactite teeth on the inner edge | Caves |
| `canopy` | Pointed double curve with leaf-cut edge | Forest, swamp |
| `caldera` | Cone with its top scooped out | Volcanoes |
| `horizon` | Very low, wide curve | Deserts, prairie |
| `facet` | Asymmetric cut-gem angles | Ice, sharp rock |

Outer width, height and corner clips never change, so all badges align in the grid.

### Region inlay colours

| Region | Hex | Region | Hex |
|---|---|---|---|
| Alaska | `#6FA8BF` | Colorado Plateau | `#C65A35` |
| Pacific Islands | `#D9566E` | Desert Southwest | `#D98E3F` |
| Pacific Northwest | `#4F7F5B` | Plains & Great Lakes | `#B9A44C` |
| California | `#E0B040` | Appalachia & the East | `#7C6FA3` |
| Rockies & Great Basin | `#5F7FB0` | South Florida & Caribbean | `#2FA39A` |

Colour is never the only cue: the region name always appears as text.

### Nameplate rules

The plate has three centred lines: **eyebrow** (state or territory, 50 px Bitter bold capitals), **name** (Bevan) and **subline** ("NATIONAL PARK", 50 px Bitter bold capitals). Text must fit 1200 px of width.

| Class | Lines | Name size | Parks |
|---|---|---|---|
| S1 | 1 | 184 px | 12 |
| M1 | 1 | 140 px | 15 |
| L1 | 1 | 112 px | 19 |
| T2 | 2 | 120 px, line height 1.05 | 17 |
| X2 | 2 | 104 px, line height 1.05 | 1: Black Canyon of the Gunnison |

- Classes come from measured Bevan widths and are listed per park in the matrix.
- **Never** stretch, squeeze, curve, abbreviate, hyphenate or re-break a name. "St. Elias" is the only abbreviation, because it is official.
- A short name such as ZION sits in its class size with space around it. Do not enlarge it.
- "& Preserve" is left off the plate and appears in full on the back label and in alt text.
- **One exception:** American Samoa reads eyebrow "NATIONAL PARK OF", name "AMERICAN SAMOA", no subline.

### Number system

- № follows the date of establishment as a national park, ties alphabetical, always two digits. Yellowstone is № 01 and Ocmulgee Mounds is № 65.
- Numbers are permanent. A 65th park becomes № 65. If a park loses its status, its number retires and existing owners keep the badge.

### Why it feels official

Brass, a catalog number, a formal nameplate, exact symmetry, and a label on the back. **Not** through government marks: no NPS arrowhead, no "U.S. Department of the Interior", no uniform badge shapes, no words such as "official" or "certified".

### The back of the frame

Real museum paintings carry their history on the back, so ours do too. Tapping an earned badge flips it over to a paper label with live text: full official name, first visit date, each later visit, the park fact, and the official NPS link. The front never carries dates, so all fronts stay clean.

### Passport tile

A tile is **redrawn, not shrunk**. Small versions of the full badge turn to mush.

- 480 × 600 px (4:5), shown at about 112 × 140.
- Same crest silhouette, frame rails cut to 28 px, no plate, no medallion.
- Primary motif enlarged to fill at least 60% of the window, at most 5 colours and 3 depth layers.
- Name and № sit below as live text.
- **Test:** at 96 px wide and in greyscale, someone who knows the parks can name it without the caption.

### Same family, different park

| Always the same | Always different |
|---|---|
| Frame body, plate, boss, fillet, fonts, light on frame, grain | Primary motif, palette, landscape language, gag, celebration kit |
| Six-phase order, easings, lock-in | Construction choreography inside a shared rig |

Two parks that share both a crest and a rig must have clearly different Sky colours and different motif directions, for example vertical against horizontal.

---

## 11. Prototype recommendation: Yellowstone (№ 01)

> **Partly out of date.** The approved Yellowstone art (D-013) changed the look. Where this section disagrees with `reference/yellowstone-badge-approved.png` or `yellowstone-storyboard.md`, follow those. **The nine crest shapes, emblem medallion, region inlay and number boss described here are retired** (D-013, D-023). Per-park direction is in `storyboards/`.

### Why this park

- **A geyser is already a reward animation:** rumble, wait, eruption. It proves the timing idea honestly.
- **It avoids the lazy default.** No mountains at all.
- **It tests the hard parts:** steam, strong colour, an animal gag, a radial build and a long single-line name.
- **It is medium difficulty** (Tier 2), so what we learn applies to the 42 parks in that tier.
- **It suits № 01,** and nearly everyone can judge whether it "feels like Yellowstone".

Its limits: it is bright, one line, and has no major name or art sensitivity beyond the many tribes connected to the land. So a **proof set** follows before any batch work:

| Proof park | What it tests |
|---|---|
| Carlsbad Caverns | Very dark art, two-line name, Tier 3 |
| Gateway Arch | A built landscape, difficult history |
| National Park of American Samoa | Plate exception, underwater art, cultural review |
| White Sands | Almost no contrast, Tier 1, must still read as a tile |

### Badge concept

A geyser rises on the centre line and a rainbow-ringed hot spring spreads in ellipses at its foot. A bison stands in profile at lower right, beard frosted, looking faintly unimpressed. A flat dark line of lodgepole pine closes the back. The geyser's plume rises into the arch crest and stops just short of the medallion.

- **Frame:** `arch` crest, walnut body, Rockies blue inlay `#5F7FB0`. Condensation beads on the brass appear only during the ceremony.
- **Emblem:** a geyser plume over three nested rings.
- **Palette:** Sky `#BFE0E2`, Light `#FFF3D6`, Mid `#E88B2E`, Deep `#2D2A32`, Pop `#1F9AA6`. Pool rings run Pop, Light, Mid, then Deep-tinted rust.
- **Plate:** WYOMING · MONTANA · IDAHO / YELLOWSTONE / NATIONAL PARK, class L1.
- **Hidden hopper:** on the bison's hump.

### Beat sheet, 8.6 seconds

| Time | Phase | Picture | Sound if enabled |
|---|---|---|---|
| 0.0–1.1 | 1 Arrival | App dims to Night Pine. A hook swings under a small pool of light. Low rumble; one water bead trembles and rises | Rumble, hook squeak |
| 1.1–1.9 | 2 Build | Steam rolls in from below and the pine line slides up behind it | Hiss, wind |
| 1.9–3.4 | 2 Build | Pool colours pour outward from the centre: teal, cream, orange, rust. The bison walks in from the right on twos | Wet pouring, hoof steps |
| 3.4–4.6 | 3 Construction | The ground lifts. Wooden rails rise with the pool's edge and swing upright around it; the arch crest drops on | Wood knocks |
| 4.6–5.6 | 3 Construction | Brass pours along the fillet, the plate slides in, screws turn, № 01 presses in. The badge hangs 3° crooked | Metal, two screw clicks |
| 5.6–6.5 | 4 Silly | The geyser should go off. It makes one tiny "pff". The bison looks at it, looks at the user, and sneezes | "Pff", pause, sneeze |
| 6.5–7.2 | 5 Lock-in | The sneeze knocks the badge straight. Heavy click, 6 px settle, warm glint crosses the brass | Deep wooden clunk |
| 7.2–8.6 | 6 Celebration | The geyser erupts properly behind the frame. Steam rings, water beads and ring ribbons arc down either side. Unlock message appears below | Whoosh, three-note motif |

- **Unlock message:** "You're right on time. So was the geyser. Eventually."
- **Fact, shown on the back:** Established in 1872, Yellowstone is widely regarded as the world's first national park.
- **Tile:** white plume over orange and teal rings, with a small dark bison notch at lower right. The rings carry it at small size.
- **Bison safety:** the tiny hikers in this scene, if any, stand far away. Nothing shows people near wildlife or off the boardwalk.

### Assets needed

| Asset | Count |
|---|---|
| Shared frame kit: body, `arch` crest, fillet, plate, boss, hook, light, grain | 1 each |
| Emblem and plate text as outlined SVG | 1 each |
| Layers: sky, pine line, ground, pool (4 ring pieces), geyser plume, foreground steam | 9 |
| Bison sprite: walk (8 frames), look and sneeze (10 frames) | 2 sheets |
| Hopper | 1 |
| Particles: steam ring, water bead, ring ribbon | 3 |
| Tile art, still poster, reduced-motion stills | 1, 1 and 3 |
| `manifest.json`, `review.json` | 1 each |

### Pass or fail

The prototype passes when all of these are true:

1. Five people who have not seen the brief describe it with words like "earned", "made" or "collectible".
2. At least three of them smile or comment at the gag, and nobody asks what happened.
3. The tile is identified as Yellowstone at 96 px.
4. It meets the performance and accessibility limits in the asset spec.
5. Nobody mentions Gravity Falls unprompted.

---

## 12. Risks and consistency problems

| ID | Risk | What we do |
|---|---|---|
| R1 | **NPS marks.** The arrowhead is a protected service mark (36 CFR Part 11) and unauthorized use can be an offense | Never use or evoke it. Add "Not affiliated with the National Park Service" to the About page and store listing |
| R2 | **"Passport To Your National Parks"** is a registered trademark of Eastern National, whose program includes cancellation stamps | Use "passport" only as a plain description in the interface, avoid round dated ink stamps, and get legal advice before public launch. "The Long Wall" is the fallback name |
| R3 | **Resemblance to Gravity Falls** | Ban list in section 1, plus a named check in every review |
| R4 | **Cultural harm.** Generated "tribal" or "island" pattern is the most likely serious failure | Review flags; no Indigenous patterns, figures or sacred stories from AI; outside reviewers |
| R5 | **Style drift** as models and prompts change over months | Locked reference sheet, recorded prompts, contact sheet after every batch |
| R6 | **Misspelled or warped names** in generated art | Text is never generated (D-009) |
| R7 | **Six red-rock parks merge into one** | Look-alike groups in the matrix, reviewed side by side |
| R8 | **Repetition.** By badge 20 the ceremony is familiar | Ten rigs, unique gags, skip always available |
| R9 | **Wrong facts** | Fact gate in the matrix |
| R10 | **The list changes.** It grew to 64 in October 2026, and to 65 on December 30, 2026, with Ocmulgee Mounds | Permanent numbers, park count read from data and never written into copy or code |
| R11 | **Unsafe behavior.** People approaching wildlife, using the app while driving | No unsafe gags; the ceremony waits for a tap; no prompts at driving speed |
| R12 | **File size** in places with little signal | Per-park budget and early download |
| R13 | **Name disputes.** The mountain in Denali is currently Mount McKinley in federal use, while the park remains Denali | Use the park name only, and say "North America's highest peak" |

---

## 13. Recommended production workflow

### Order of work

| Stage | Output | Leads | Gate |
|---|---|---|---|
| 0 | Decisions D-001 to D-010 approved or revised | Human | Decision log updated |
| 1 | Shared kit: frame, nine crests, plate builder, colours, grain | Codex | Human approves one empty frame |
| 2 | Yellowstone still badge and tile | Codex, Claude reviews | Looks right before anything moves |
| 3 | Yellowstone ceremony | Codex, Antigravity tests | Pass criteria in section 11 |
| 4 | Style reference sheet frozen from Yellowstone | Claude | Marked LOCKED |
| 5 | Four proof parks | All | Contact sheet of five looks like one family |
| 6 | **All 64 emblems and tiles, no animation** | Codex in batches of 8 | Full wall reviewed together |
| 7 | Full badges and ceremonies in batches of 6 | Codex, Antigravity | Per-park checklist |
| 8 | Full regression run and final fact check | Antigravity, human | Release |

**Stage 6 matters most.** Emblems are cheap and they expose clashes across the whole collection before anyone pays for animation.

### Batching

- Mix crests, rigs and regions in each batch. Never do six red-rock parks in a row.
- Put at most one Tier 3 park in a batch.
- Start outside cultural reviews at stage 5, since replies take time. Do not animate a flagged park until its review is back.

### Definition of done for a park

1. Matrix block unchanged, or changed first and approved
2. Asset and manifest checks pass
3. Ceremony within 50 ms of its tier length
4. Tile passes the 96 px greyscale test
5. Reduced-motion version reviewed by a person
6. Fact and date checked on nps.gov, with the URL recorded
7. Review flag, if present, signed off by a named person
8. `review.json` set to `approved` by a human
