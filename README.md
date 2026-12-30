# NPHopper

A wall with a hook for every U.S. national park. Reach a park, check in, and its portrait builds itself in front of you, then hangs on your wall and stays gently alive in its frame.

![The wall, a locked park, the check-in register, and a finished portrait, on a phone](docs/images/phone.webp)

**New here? Read the [full guide](docs/guide.md):** using it, setting up your own copy, fixing problems, privacy, how it works and how to change it.

- **Locked parks stay a surprise.** Until you check in from inside a park, its hook is empty.
- **Check-in uses your phone's own GPS.** No signal, account or internet is needed at the park, once you have opened the app online. If you unlock a park with no signal, the visit is saved at once and the portrait arrives when you are back online.
- **Your visits stay on your phone.** Nothing is sent anywhere. You can save a copy of your wall as a small file, and load it again later or on a new phone.
- **Parks you had already been to count once.** The first time you open NPHopper it asks which ones, and hangs those portraits. After that, only a check-in fills a hook.

## Use it

NPHopper is a plain website with nothing to install or build.

1. Copy this repository with **Fork**.
2. In your copy, open **Settings → Pages**, choose **Deploy from a branch**, then **main** and **/ (root)**.
3. Open the address GitHub gives you on your phone, and allow location when you first check in.

To try it on a computer, run `python3 -m http.server` in this folder and open `http://localhost:8000`.

## Good to know

- **This is an early version.** Each park has one approximate arrival point and radius. They are not official boundaries and have not been checked in the parks. See [`docs/nphopper-location-checkin.md`](docs/nphopper-location-checkin.md).
- **Eight badges are awaiting cultural review:** National Park of American Samoa, Bryce Canyon, Chiricahua, Glacier Bay, Haleakalā, Hawaiʻi Volcanoes, Mesa Verde and Wind Cave. Their artwork may change.
- NPHopper is not affiliated with the National Park Service. Check conditions and closures with each park before you travel.

## License

- **Code:** [MIT](LICENSE). Use it, change it and share it, as long as you keep the copyright notice.
- **Artwork:** [use it only as part of NPHopper or your own copy of it](LICENSE-ARTWORK.md). All other rights are reserved.
- **Fonts:** Bevan and Bitter, under the [SIL Open Font License](prototypes/animations/shared/OFL-Bevan.txt).

---

# For people working on it

**Status:** all 64 badges have finished stills, ceremonies and resting motion, and run in the app.

## Start here

Read these in order before making anything:

1. [`docs/nphopper-creative-bible.md`](docs/nphopper-creative-bible.md): north star, agent workflow, badge design, prototype, risks. Contains the decision log.
2. [`docs/nphopper-animation-system.md`](docs/nphopper-animation-system.md): the ceremony and celebration
3. [`docs/nphopper-product-rules.md`](docs/nphopper-product-rules.md): the passport and check-ins
4. [`docs/nphopper-asset-spec.md`](docs/nphopper-asset-spec.md): files, AI art rules, quality checks
5. [`docs/nphopper-park-matrix.md`](docs/nphopper-park-matrix.md): the brief for each of the 64 parks

**Animation:** one shared player runs all 64 badges: [status](docs/animation-status.md), [how it works](prototypes/animations/README.md).

**Storyboards:** all 64 parks are written, in regional files: [`docs/storyboards/`](docs/storyboards/README.md). The first eight after Yellowstone are approved; the rest await review.

For Yellowstone, see [`docs/yellowstone-storyboard.md`](docs/yellowstone-storyboard.md) and the [approved art](docs/reference/yellowstone-badge-approved.png).

Record decisions in `docs/`, not in chat.

## The interface

One static page: `index.html`, `app.css`, `app.js`, `settings.js`, plus `sw.js` for use without a connection. Hung portraits keep their resting motion on the wall (`prototypes/animations/player/wall.js`): only those on screen are drawn, and never in reduced motion. The wallpaper, paper, walnut and empty-hook pictures in `assets/ui/` are made by `python3 tools/ui/build_ui_art.py` and contain no park artwork; the home-screen icons are made by `node tools/ui/build_icons.js`. Check everything with `node tools/animations/check_app.js`. When a file listed in `sw.js` is renamed or a picture changes, raise the cache number at the top of that file.

## Check-in rule

NPHopper is location-gated: locked parks show only their empty frame, number and name. A badge becomes visible and replayable only after a valid GPS/GNSS fix places the device inside that park's reviewed arrival anchor. There is one exception: at setup, each person is asked once which parks they had visited before NPHopper, and those hang from the start. The check-in record is saved locally before the ceremony, so remote parks can unlock without cellular or Wi-Fi and sync later.

See [`docs/nphopper-location-checkin.md`](docs/nphopper-location-checkin.md) for the offline behavior, privacy model and arrival-anchor handoff.
