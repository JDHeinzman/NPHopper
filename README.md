# NPHopper

A personal national park passport. Reach a park and its portrait builds itself in front of you, then hangs on your wall for good.

**Status:** all 64 badges have stills and play in the passport app preview (`index.html`). Yellowstone's motion is approved; the other 63 animations are first passes. The approved rough prototype is kept in [`prototypes/yellowstone-rough/`](prototypes/yellowstone-rough/).

## Start here

Read these in order before making anything:

1. [`docs/nphopper-creative-bible.md`](docs/nphopper-creative-bible.md): north star, agent workflow, badge design, prototype, risks. Contains the decision log.
2. [`docs/nphopper-animation-system.md`](docs/nphopper-animation-system.md): the ceremony and celebration
3. [`docs/nphopper-product-rules.md`](docs/nphopper-product-rules.md): the passport and check-ins
4. [`docs/nphopper-asset-spec.md`](docs/nphopper-asset-spec.md): files, AI art rules, quality checks
5. [`docs/nphopper-park-matrix.md`](docs/nphopper-park-matrix.md): the brief for each of the 64 parks

**Current step:** the Yellowstone motion is approved. Next, Codex makes the final artwork and sound: [`docs/yellowstone-codex-handoff.md`](docs/yellowstone-codex-handoff.md).

**Animation:** one shared player runs all 64 badges: [status](docs/animation-status.md), [how it works](prototypes/animations/README.md).

**Storyboards:** all 64 parks are written, in regional files: [`docs/storyboards/`](docs/storyboards/README.md). The first eight after Yellowstone are approved; the rest await review.

For Yellowstone, see [`docs/yellowstone-storyboard.md`](docs/yellowstone-storyboard.md) and the [approved art](docs/reference/yellowstone-badge-approved.png).

Record decisions in `docs/`, not in chat.

NPHopper is not affiliated with the National Park Service.

## The interface

One static page: `index.html`, `app.css`, `app.js`, plus `sw.js` for use without a connection. Hung portraits keep their resting motion on the wall (`prototypes/animations/player/wall.js`): only those on screen are drawn, and never in reduced motion. The wallpaper, paper, walnut and empty-hook pictures in `assets/ui/` are made by `python3 tools/ui/build_ui_art.py` and contain no park artwork. Check everything with `node tools/animations/check_app.js`. When a file listed in `sw.js` is renamed or a picture changes, raise the cache number at the top of that file.

## Check-in rule

NPHopper is location-gated: locked parks show only their empty frame, number and name. A badge becomes visible and replayable only after a valid GPS/GNSS fix places the device inside that park's reviewed arrival anchor. The check-in record is saved locally before the ceremony, so remote parks can unlock without cellular or Wi-Fi and sync later.

See [`docs/nphopper-location-checkin.md`](docs/nphopper-location-checkin.md) for the offline behavior, privacy model and arrival-anchor handoff.
