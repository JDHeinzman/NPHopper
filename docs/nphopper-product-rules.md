# NPHopper Product Rules

Sections 7 and 8 of the creative system: how the passport behaves and how check-ins work. This describes behavior, not code.

**Status:** v0.1, PROPOSED. Numbers marked "default" must be configurable.

## Version 1 scope

**In:** arrival, badge construction, celebration, the passport wall, park facts, personal progress.

**Out:** photo uploads, social features, leaderboards, streaks, trip planning, trails, map view, other National Park System sites such as monuments and seashores. Do not leave placeholders for photos.

---

## 7. Passport UX recommendation

### Comparison

| Structure | Strengths | Weaknesses |
|---|---|---|
| **Grid of frames** | Shows off the badges, shows gaps, simple to build, works offline, accessible | Little sense of place |
| Illustrated field journal | Personal, charming | Shows one or two parks at a time, hides progress, costly art, and an adventure journal sits too close to Gravity Falls |
| Map | Strong sense of place, good for planning | Alaska, Hawaiʻi, American Samoa and the Caribbean need insets; Utah and California crowd together; badges shrink to dots |
| Grid and map hybrid | Best of both eventually | Two interfaces to design, test and keep in step before we know if one works |

### Recommendation: the grid, as the Long Wall

Build a **grid of framed badges grouped by region** as the only structure in version 1. The badge is the product, and the grid is the one structure that keeps it large. Regions give it geography at almost no cost. The map comes in version 2 as a second way to view the same data. The journal idea survives as the label on the back of each frame.

### Layout

```text
┌────────────────────────────┐
│  The Long Wall       12/64 │   header, stays visible
│  [Region ▾]  [Show: All ▾] │
│                            │
│  COLORADO PLATEAU    3 / 8 │   region heading with inlay colour
│  ┌──┐  ┌──┐  ┌──┐          │
│  │▓▓│  │░░│  │▓▓│          │   three tiles across on phones
│  └──┘  └──┘  └──┘          │
│  Arches Bryce… Zion        │
└────────────────────────────┘
```

- Columns: 3 below 600 px wide, 5 from 600, 8 from 1000.
- Regions run in matrix order. The user's current region moves to the top.
- Within a region, tiles are ordered by №, so positions never shift.
- One accent per tile at most. A tile never carries more than one corner mark and one row of tacks. This is the clutter rule.

### Tile states

| State | Look | Movement | On tap |
|---|---|---|---|
| **Locked** | The pale "ghost" a picture leaves on old wallpaper, in the park's crest shape, plus an empty brass hook, № and name | None | Name, state, one-line hint based on the primary motif, distance if known. No artwork shown |
| **Been before** | As earned. Chosen once at setup, or once when a new park is added (D-028) | As earned | Opens the badge, with "Visited before NPHopper" in place of the date |
| **Nearby** | Ghost with a warm lamp above it | Lamp breathes, 4 s loop | "You're close" sheet with distance |
| **Ready to unveil** | Cloth-covered frame on the hook | Cloth stirs every 5 s | Starts the ceremony |
| **Pencilled in** | Cloth-covered frame drawn as a pencil sketch | None | Explains what is still being confirmed |
| **Newly earned** | Full colour with a small vermilion "New" tag | One swing on arrival | Opens the badge; the tag goes away once opened |
| **Earned** | Full colour | None | Opens the badge |
| **Revisited** | One brass tack on the lower rail per later visit. After four tacks, a small "×6" | Tack taps in when added | Opens the badge; visits listed on the back |
| **Favorite** | Folded cloth ribbon on the upper right corner | Ribbon unrolls when set | Set from the open badge |

Priority when several apply: Ready, Pencilled in, New, Nearby, then the rest. Favorite and tacks may appear with Earned. If New and Favorite are both true, New shows first.

### Opening a badge

- The tile grows into the full badge over 400 ms, at two-thirds to four-fifths of the screen height.
- Tap or swipe to flip to the back label: official name, dates, fact, NPS link.
- Actions: **Hang it again** (replay), **Favorite**, **Flip**. Nothing else.
- Swipe sideways to the next earned badge.
- A first visit older than a year shows as "Hung in June 2025".

### Browsing and progress

- **Region menu** jumps to a region and shows its count.
- **State search** matches any state a park touches, so Yellowstone appears under Wyoming, Montana and Idaho.
- **Show menu:** All, Earned, Still to find, Favorites.
- Overall progress is a number and a thin row of 64 hooks that turn brass. No percentages, ranks or pressure to continue.
- The total comes from the park list, never from a fixed "64" in code or copy.

### Full collection

1. The last badge plays its normal ceremony.
2. The camera steps back along the whole wall and every picture light comes on, region by region.
3. One hook nobody noticed is at the far end: **№ 00**. The hopper climbs up and hangs its own small portrait there.
4. Message: "That's all of them. For now."

The wall keeps the completion date and park count forever. If Congress adds a park, a new ghost appears and the completion plaque stays.

### Empty wall

On first launch the wall is all ghosts and hooks, with one lamp lit and one line: "Sixty-four hooks. Pick a direction." The number is inserted from data. Do not show a tutorial.

### Accessibility

- Every tile is a button with a full label: "Zion, badge 15, Utah, earned June 4 2026, two visits, favorite".
- States differ by shape as well as colour.
- Text meets 4.5:1 contrast. Tap targets are 44 px or larger.
- Everything works at 200% text size; the grid drops to two columns.
- Flip and swipe always have button equivalents.

---

## 8. Location check-in behavior

### Principle

**Generous to the traveller, never automatic about the ceremony.** The app notices the arrival. The person chooses the moment.

### Areas

A single circle does not work: Wrangell–St. Elias covers over 13 million acres, while Hot Springs sits in a town. Each park therefore has one or more **anchor points**, such as visitor centers, main entrances and ferry docks, each with its own radius.

| Setting | Default | Range |
|---|---|---|
| Anchor radius | 5 km | 0.5–40 km |
| Nearby ring | 3 × radius | 2–5 × |
| Largest usable GPS error | 1 km | 0.1–3 km |
| New visit after leaving | 24 hours since last seen inside | 6–72 hours |
| Driving speed threshold | 25 km/h | 15–40 km/h |
| Provisional check-in expires | Never | – |

Set radii by hand per park. Urban parks need small ones. Remote Alaska needs large ones around airstrips and docks. Island parks need the boat approach covered.

### Check-in states

```text
FAR ──► NEARBY ──► INSIDE ──► READY ──tap──► EARNED ──► (leave 24 h, return) ──► REVISIT
                     │                          ▲
                     └──► PENCILLED IN ─────────┘
                          weak or old signal, confirmed later or by hand
```

### Deciding if someone is inside

Let *d* be the distance to an anchor and *e* the reported GPS error.

| Condition | Result |
|---|---|
| *d + e* ≤ radius | Inside. Badge is Ready |
| *d − e* ≤ radius, but not certain | Ask: "Looks like you're at Acadia. Are you there?" |
| *d − e* > radius | Not inside |
| Error above the usable limit | Do not decide. Keep trying; no badge is unlocked |

### Behavior by situation

| Situation | What happens |
|---|---|
| **Entering the radius** | Tile becomes Ready. If the app is open, a quiet banner: "Something is waiting on your wall." If closed and notifications are allowed, one notification. The ceremony starts on tap only |
| **Moving at driving speed** | No banner or notification until the person has been slow or still for two minutes |
| **Leaving before unveiling** | The badge stays Ready for good. It was earned on arrival, and may be opened at the hotel or at home |
| **Leaving and re-entering the same day** | Nothing. Still the same visit |
| **Several days in the park** | One visit, as long as the app sees them there at least once every 24 hours. If a gap creates an extra visit, it can be removed on the back label |
| **Revisiting later** | No second badge. A tack is added with the date, and the message is "Good to see you again." Replay is offered |
| **Poor GPS** | Retry guidance appears after the location request fails; no badge is unlocked |
| **Manual confirmation** | Not available for badge unlocks. A weak or missing fix leaves the badge locked and offers retry guidance |
| **Location permission refused** | No badge unlock. Ask for permission only when the person first tries to check in, never at launch |
| **Two parks at once** | A sheet shows both covered frames. The nearest certain one comes first. Each is unveiled separately, one ceremony at a time |
| **Accidental duplicate** | Blocked by the 24-hour rule. A double tap cannot create two records |
| **Wrong park** | "Take down" on the back label, with a confirmation and undo for 30 days |
| **Offline** | Works fully: preloaded anchors, art and ceremony files let the phone verify GPS locally, save the visit, and play the ceremony without cellular or Wi-Fi |
| **Delayed confirmation** | Tile is Pencilled in. When a fix taken at that time confirms it, the tile becomes Ready with the *original* arrival time. If it cannot be confirmed, ask the person; never delete it silently |
| **Replaying** | Never creates or changes a visit |

### Parks that will overlap or sit close

Test these explicitly: Sequoia and Kings Canyon; Yellowstone and Grand Teton; Arches and Canyonlands; Everglades and Biscayne; Badlands and Wind Cave; Carlsbad Caverns and Guadalupe Mountains. For adjoining parks, place anchors well inside each so that entering one does not offer both.

### Order of saving

1. Save the visit.
2. Mark the badge earned.
3. *Then* start the ceremony.

An interrupted animation must never cost someone a badge.

### Downloading ahead

Tile art for all parks ships with the app. A park's ceremony downloads when it is Nearby, when the user opens its locked sheet, or for a whole region from settings before a trip.

### Privacy

- Location is used on the device to compare with anchors. Only confirmed visits are stored; never a trail of movements.
- Back labels show dates, not coordinates.
- If a backend is added later, it receives park and date only.
- Plain request wording: "NPHopper uses your location to notice when you reach a park."

### Badge gate

The app never reveals badge artwork, plays a ceremony, or creates an earned record until a location fix satisfies the park boundary rule in `nphopper-location-checkin.md`. Replaying an earned ceremony is allowed without location. Client-side GPS cannot defeat spoofing on a modified device, so the rule is enforceable for ordinary use rather than an absolute proof of physical presence.

### Test cases for Antigravity

| # | Setup | Expect |
|---|---|---|
| 1 | Inside, error 20 m, still | Ready within 10 s, one banner, no auto-play |
| 2 | Inside at 80 km/h | Nothing until slow for two minutes |
| 3 | Edge of radius, error 800 m | Question asked, no automatic award |
| 4 | Error 5 km | No unlock; retry guidance |
| 5 | Leave and return after 2 h | No new visit |
| 6 | Leave and return after 30 h | One tack, no ceremony |
| 7 | Inside two parks | Chooser, two separate ceremonies |
| 8 | Airplane mode with files present | Full ceremony, record survives restart |
| 9 | Airplane mode without files | Poster and lock-in, replay offered later |
| 10 | App closed at 3 s into ceremony | Badge on the wall at next launch |
| 11 | Double tap on check-in | One visit, only after a valid GPS fix |
| 12 | Replay five times | Visit count unchanged |
| 13 | Permission refused | No unlock; explain why permission is required |
| 14 | A 65th park added to the data | New ghost, header reads "/65", completion plaque kept |
