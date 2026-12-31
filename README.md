# NPHopper

A wall with a hook for every U.S. national park. Reach a park, check in, and its portrait builds itself in front of you, then hangs on your wall and stays gently alive in its frame.

![First-time setup, the wall, a locked park, the check-in register, and a finished portrait, on a phone](docs/images/phone.webp)

**New here? Read the [full guide](docs/guide.md):** using it, getting your own copy, fixing problems, privacy, how it works and how to change it.

- **Locked parks stay a surprise.** Until you check in from inside a park, its hook is empty.
- **Check-in uses your phone's own GPS.** No signal, account or internet is needed at the park, once you have opened the app online. If you unlock a park with no signal, the visit is saved at once and the portrait arrives when you are back online.
- **Your visits stay on your phone.** Nothing is sent anywhere. You can save a copy of your wall as a small file, and load it again later or on a new phone.
- **Parks you had already been to count once.** The first time you open NPHopper it asks which ones, and hangs those portraits. After that, only a check-in fills a hook.

## Use it

**The quick way: open [jdheinzman.github.io/NPHopper](https://jdheinzman.github.io/NPHopper/) on your phone** and add it to your Home Screen. It is free, with no account and nothing to download. Your visits stay on your phone.

Rather run it yourself? Pick the way that suits you:

| | Best for | What you need |
|---|---|---|
| **[On your computer](#on-your-computer)** | Trying it, setting up your wall, watching the ceremonies | A download. Nothing to install on Windows, and usually nothing on Mac or Linux |
| **[Your own copy online](#your-own-copy-online)** | Checking in with a version you control or have changed | A free GitHub account, and about five minutes |

To carry your wall from one to another, use **Save a copy** and then **Load a saved copy**.

### On your computer

1. Press the green **Code** button at the top of this page, then **Download ZIP** (about 45 MB).
2. Unzip it. On Windows, right-click the file and choose **Extract All**.
3. Open the new folder and start NPHopper:
   - **Windows:** double-click `start-windows.bat`. If Windows warns you about it, choose **More info → Run anyway**, or **Run**.
   - **Mac:** double-click `start-mac.command`. If your Mac blocks it, open **System Settings → Privacy & Security**, scroll down and choose **Open Anyway**.
   - **Linux:** run `./start-linux.sh` in a terminal.
4. Your browser opens at `http://localhost:8064`. Leave the small black or white window open while you use NPHopper, and close it to stop.

Use the start file rather than `index.html`: browsers block the portraits when that page is opened directly.

### Your own copy online

Phones only share their location with sites on a secure web address. GitHub hosts one for you, free.

1. Sign in to GitHub and press **Fork** at the top of this page.
2. In your copy, open **Settings → Pages**. Under **Deploy from a branch**, choose **main** and **/ (root)**, then **Save**.
3. Wait a few minutes and refresh. The page shows your web address.
4. Open that address on your phone, then add it to your Home Screen.

Your copy of the app is public, but your visits are not in it. They stay on your phone.

**Stuck?** The [guide](docs/guide.md) goes through each step, and has a [list of problems and fixes](docs/guide.md#4-when-something-goes-wrong).

## Good to know

- **This is an early version.** Check-in uses the parks' own boundaries, simplified from files the National Park Service published between about 2008 and 2013 (2026 for Ocmulgee Mounds). It has been tested against thousands of mapped places, but not yet by people standing in the parks. See [`docs/nphopper-location-checkin.md`](docs/nphopper-location-checkin.md).
- **Nine badges are awaiting cultural review:** National Park of American Samoa, Bryce Canyon, Chiricahua, Glacier Bay, Haleakalā, Hawaiʻi Volcanoes, Mesa Verde, Ocmulgee Mounds and Wind Cave. Their artwork may change.
- NPHopper is not affiliated with the National Park Service. Check conditions and closures with each park before you travel.

## License

- **Code:** [MIT](LICENSE). Use it, change it and share it, as long as you keep the copyright notice.
- **Artwork:** [use it only as part of NPHopper or your own copy of it](LICENSE-ARTWORK.md). All other rights are reserved.
- **Fonts:** Bevan and Bitter, under the [SIL Open Font License](prototypes/animations/shared/OFL-Bevan.txt).

## Help improve it

Been to a park where check-in did not work? That is the most useful thing you can tell us. See [CONTRIBUTING.md](CONTRIBUTING.md).

---

# For people working on it

**Status:** all 65 badges have finished stills, ceremonies and resting motion, and run in the app.

**Get the full copy:** `git clone` or **Fork** includes the original artwork in `assets/parks/` (about 230 MB). **Download ZIP** leaves it out, because the app does not use it. Run the app with `npm start`.

## Start here

Read these in order before making anything:

1. [`docs/nphopper-creative-bible.md`](docs/nphopper-creative-bible.md): north star, agent workflow, badge design, prototype, risks. Contains the decision log.
2. [`docs/nphopper-animation-system.md`](docs/nphopper-animation-system.md): the ceremony and celebration
3. [`docs/nphopper-product-rules.md`](docs/nphopper-product-rules.md): the passport and check-ins
4. [`docs/nphopper-asset-spec.md`](docs/nphopper-asset-spec.md): files, AI art rules, quality checks
5. [`docs/nphopper-park-matrix.md`](docs/nphopper-park-matrix.md): the brief for each of the 65 parks

**Animation:** one shared player runs all 65 badges: [status](docs/animation-status.md), [how it works](prototypes/animations/README.md).

**Storyboards:** all 65 parks are written, in regional files: [`docs/storyboards/`](docs/storyboards/README.md). The first eight after Yellowstone are approved; the rest await review.

For Yellowstone, see [`docs/yellowstone-storyboard.md`](docs/yellowstone-storyboard.md) and the [approved art](docs/reference/yellowstone-badge-approved.png).

Record decisions in `docs/`, not in chat.

## The interface

One static page: `index.html`, `app.css`, `app.js`, `settings.js`, plus `sw.js` for use without a connection. Hung portraits keep their resting motion on the wall (`prototypes/animations/player/wall.js`): only those on screen are drawn, and never in reduced motion. The wallpaper, paper, walnut and empty-hook pictures in `assets/ui/` are made by `python3 tools/ui/build_ui_art.py` and contain no park artwork; the home-screen icons are drawn in `tools/ui/icon.svg` and made by `node tools/ui/build_icons.js`. Check everything with `npm test`. When a file listed in `sw.js` is renamed or a picture changes, raise the cache number at the top of that file.

## Check-in rule

NPHopper is location-gated: locked parks show only their empty frame, number and name. A badge becomes visible and replayable only after a valid GPS/GNSS fix places the device inside that park's boundary (`prototypes/park-boundaries.js`, built by `tools/locations/build_boundaries.py`). There is one exception: at setup, each person is asked once which parks they had visited before NPHopper, and those hang from the start. When a new national park is added later, the same question is asked once about that park. The check-in record is saved locally before the ceremony, so remote parks can unlock without cellular or Wi-Fi and sync later.

See [`docs/nphopper-location-checkin.md`](docs/nphopper-location-checkin.md) for the offline behavior, privacy model and park boundaries.
