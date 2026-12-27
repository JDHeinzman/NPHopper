# NPHopper Asset Spec

Section 9 of the creative system: what files a park needs, how they are made and how they are checked. Anatomy and coordinates are in `nphopper-creative-bible.md`; timing is in `nphopper-animation-system.md`.

**Status:** v0.1, PROPOSED.

> **Partly out of date.** All parks now share the approved Yellowstone frame, and only its carving changes (D-023). Ignore the nine crests, the emblem disc, the number boss and the 1600 × 2560 (5:8) size here; use the approved image's proportions, 1122 × 1402.

---

## 9. Asset-production rules

### Folder structure

```text
assets/
  shared/
    frame/        body, 9 crests, fillet, plate, boss, hook, light
    fonts/        Bevan, Bitter, drawn ʻokina
    textures/     paper grain
    particles/    brass star
    reference/    locked style sheet
  parks/
    yellowstone/
      source/     1600 × 2560 lossless masters, prompts.md
      layers/     delivery files
      manifest.json
      review.json
```

### Names

`<slug>_<layer>_<variant>.<ext>`, lowercase, hyphens inside a part, underscores between parts.

- `yellowstone_l04-primary_geyser.webp`
- `yellowstone_sprite_bison-sneeze.webp`
- `yellowstone_tile.webp`

Slugs come from the matrix and never change. No version numbers in file names; git keeps history.

### Layers

Back to front. Every park has all required layers, even when one is nearly empty.

| ID | Layer | Required | Source |
|---|---|---|---|
| `l00-backdrop` | Night Pine and light pool | Shared | Code |
| `l01-sky` | Sky, opaque | Yes | Art |
| `l02-far` | Distant landscape | Yes | Art |
| `l03-mid` | Middle ground, secondary motif | Yes | Art |
| `l04-primary` | Primary motif. May be split into up to 4 pieces | Yes | Art |
| `l05-near` | Foreground, opaque lower edge | Yes | Art |
| `l06-atmosphere` | Fog, steam, light | Yes | Art or code |
| `l07-critter` | Sprite for the gag | Yes | Art |
| `l08-hopper` | Hidden hopper | Yes | Art |
| `l09-frame` | Body, crest, fillet, inlay | Shared | SVG or raster kit |
| `l10-emblem` | Medallion relief | Yes | SVG |
| `l11-plate` | Plate, name, number | Built from data | SVG |
| `l12-overlay` | Elements allowed to break the frame: antler, wing, leaf | Optional | Art |
| `l13-particles` | Three celebration shapes | Yes | SVG or art |

- Layers `l02` to `l05` are painted **80 px beyond the window** on every side and complete behind whatever covers them, so parallax never shows a hole.
- `l12-overlay` may cover the frame by at most 120 px and never touch the plate or medallion.
- The motion rig is written against these names. Renaming a layer breaks it.

### Sizes and formats

| Asset | Size | Format | Budget |
|---|---|---|---|
| Master layer | 1600 × 2560 | PNG with transparency, sRGB | Git LFS or outside storage |
| Delivery layer | 1200 × 1920 | WebP; opaque sky may be AVIF | 180 KB each |
| Sprite sheet | Frames up to 480 px, 12 frames at most | WebP | 150 KB each |
| Emblem, plate, crest | Vector | SVG, text as outlines | 20 KB each |
| Tile | 480 × 600 | WebP | 40 KB |
| Poster (finished badge) | 1200 × 1920 | WebP | 250 KB |
| Reduced-motion stills | 1200 × 1920, three; the third is the poster | WebP | 250 KB each |
| **Whole park** | | | **1.8 MB maximum** |

All 64 tiles together must stay under 2.6 MB.

### Responsive behavior

- Badge height is the smaller of **80% of the visible screen height** and **1.6 × 94% of the screen width**. On common phones that gives 67–80% of the height. Very tall, narrow phones may fall to about 60%; let them, rather than cropping the frame.
- On tablets and desktops the badge is at most 960 px tall. The backdrop grows and the badge does not.
- In landscape on phones, the badge sits left and the message right.
- Never crop the badge, change its 5:8 ratio or use a different layout per park.

### Light and dark backgrounds

- **Day wall:** Parchment `#F4E7C8`. **Night wall:** Night Pine `#14231F`. Follows the system setting.
- The ceremony always uses the night backdrop, like dimming the house lights.
- Frame edges carry a soft shadow by day and a thin Brass Light rim by night. Both belong to the shared kit.
- Art never fades to transparent at the window edge, so no park needs a separate dark version.
- Every tile is checked on both walls.

### Manifest

One per park. The app reads this file; no park-specific code is allowed.

```json
{
  "schema": 1,
  "slug": "yellowstone",
  "number": 1,
  "name": "Yellowstone",
  "officialName": "Yellowstone National Park",
  "plate": { "eyebrow": "WYOMING · MONTANA · IDAHO", "lines": ["YELLOWSTONE"], "subline": "NATIONAL PARK", "class": "L1" },
  "states": ["WY", "MT", "ID"],
  "region": "rockies-great-basin",
  "established": "1872-03-01",
  "palette": { "sky": "#BFE0E2", "light": "#FFF3D6", "mid": "#E88B2E", "deep": "#2D2A32", "pop": "#1F9AA6" },
  "crest": "arch",
  "rig": "pour",
  "tier": 2,
  "quietMode": false,
  "phases": [0, 1.1, 3.4, 5.6, 6.5, 7.2, 8.6],
  "gag": { "sprite": "bison-sneeze", "frames": 10, "at": [980, 1420], "causesLock": true },
  "hopper": { "at": [1010, 1385] },
  "celebration": { "particles": ["steam-ring", "water-bead", "ring-ribbon"], "gravity": "rise" },
  "copy": {
    "unlock": "You're right on time. So was the geyser. Eventually.",
    "fact": "Established in 1872, Yellowstone is widely regarded as the world's first national park.",
    "alt": "Framed badge for Yellowstone: a geyser erupts beside a rainbow-ringed hot spring while a bison looks on."
  }
}
```

`review.json`:

```json
{
  "slug": "yellowstone",
  "status": "brief",
  "factUrl": null,
  "factCheckedBy": null,
  "culturalReview": { "required": false, "reviewer": null, "outcome": null },
  "checks": {},
  "notes": [],
  "approvedBy": null
}
```

Only a human fills in `approvedBy`. `culturalReview.required` is true wherever the matrix has a cultural review flag.

### Implementation notes for Codex

- Suggested approach: a web prototype using layered images, SVG and one timeline library such as GSAP, with particles on a single canvas. Confirm this once the native or web question is settled.
- Animate only position, scale, rotation, opacity and masks. Never layout.
- Target 60 fps on a mid-range phone from the last four years, and never below 40.
- Rigs are shared modules that take a manifest. If a park needs custom code, the rig is missing a feature: extend the rig.
- Expose `seek(seconds)` on the ceremony, plus a URL form such as `?park=yellowstone&t=5.6`. Visual testing depends on it.
- Use a fixed random seed for particles in tests.

### Making AI artwork consistent

**What AI may generate:** landscape layers, critters, plants, atmosphere, particle shapes, first drafts of emblems.

**What AI must never generate:** any letters or numbers, the frame, plate or medallion disc, agency marks, or Indigenous patterns, dress, art or ceremonial objects.

**Method:**

1. **Lock the reference sheet** from the approved Yellowstone badge: one sky, rock, tree, animal, water sample and the palette. Attach it to every generation.
2. **Use one prompt frame.** Change only the bracketed parts:

   > Gouache screen-print illustration, flat layered shapes, three to five tonal steps, slightly uneven dark outline on foreground objects only, light from upper left, quiet composition. Subject: [one layer from the matrix block]. Colours limited to [five hex values] and tints of them. Isolated on a flat [key colour] background. No text, letters, signatures, borders or frames.

3. **One layer per generation.** Do not generate a full scene and cut it apart; the hidden areas will be missing.
4. **Choose a key colour** that is not in the park palette, then remove it.
5. **Map colours** to the palette and its tints after generation.
6. **Trace emblems by hand** or clean them up as vectors: 12 shapes or fewer.
7. **Record everything** in `source/prompts.md`: tool, date, full prompt, seed if there is one, and manual edits.
8. **Three tries, then change the brief or draw it.** Do not keep rolling the dice.

Never name a living artist, a studio, a show or a particular historic poster in a prompt.

### Typography safety

- Plates are built by a script from the matrix data using outlined Bevan. Nobody types a park name by hand.
- The script picks the class size, then **fails** if a line is wider than 1200 px. It must not shrink or squeeze to fit.
- A test compares every plate string with the matrix, including ʻokina, macron and en dash.
- Scale on plate text must be equal in both directions.

### Template: adding a park

1. Copy the park's matrix block into a working note. Read its review flag first.
2. Look at its look-alike group in the matrix and at finished neighbours.
3. Draw the emblem. Check it at 96 px and in one colour.
4. Draw the tile. Place it in the full contact sheet.
5. **Stop for review.** Do not continue until it is approved.
6. Generate `l01` to `l08` and assemble the still badge.
7. Fill in the manifest and run the plate script.
8. Apply the rig, then the gag, then the particles, in that order.
9. Export the poster, stills and tile.
10. Run the checks below and set the status to `qa`.

### Quality checks

**Automatic. Any failure blocks the park.**

| Check | Pass |
|---|---|
| Files and manifest | All required layers present, names valid, schema valid |
| Matrix match | Plate, number, palette, crest, rig, tier and copy equal the matrix |
| Ceremony length | Tier length ± 50 ms, and every phase within its allowed range |
| Size | Within the budgets above |
| Contrast | Light on Deep 7:1, Pop on Deep 3:1 |
| Family difference | Parks sharing both crest and rig have Sky colours at least 15 apart (ΔE 76). All 64 pass today |
| Palette | 95% of window pixels within a colour difference (ΔE 2000) of 12 from a palette colour or its tints |
| Celebration | Nameplate never covered; badge clear after 0.6 s |
| Flash | No more than three per second |
| Speed | Average 55 fps or more, never under 40 on the reference phone |
| Text in art | Text recognition finds no letters in art layers |

**Visual, by Antigravity.** Capture stills at each phase boundary plus the middle of phase 4, for these sizes: 360 × 800, 375 × 667, 390 × 844, 430 × 932, 820 × 1180 and 1440 × 900. Run day and night walls, normal and reduced motion. Produce:

1. a filmstrip per park,
2. a contact sheet of all finished tiles at 112 px, in colour and greyscale,
3. each look-alike group side by side.

**Judgement, by Claude and then a human.** Answer yes or no, with a reason for every no.

1. Could this badge belong to any other park?
2. Does the light come from the upper left on frame and art?
3. Is the animal anatomically believable: legs, toes, antlers, wings?
4. Is the plant or animal really found in this park?
5. Does the gag read in one viewing, with no sound?
6. Does it look like part of the set beside the last six approved?
7. Does it resemble a known show, poster, logo or photograph?
8. Does it respect the review flag?
9. Would someone who loves this park be proud to own it?

Expected answers: 1 no, 7 no, the rest yes.

### Common faults

| Fault | Fix |
|---|---|
| Glossy or 3D look | Regenerate with the reference sheet attached and fewer tonal steps |
| Busy at tile size | Remove the secondary motif from the tile |
| Holes appear when layers move | Paint the layer 80 px further behind its cover |
| Art overwhelms frame | Darken the outer 60 px of the window by about 15% |
| Badge looks like a neighbour | Change the motif's direction first, then Sky, and the crest last |
| Extra toes, legs or antlers | Redraw by hand; do not regenerate the entire layer |
