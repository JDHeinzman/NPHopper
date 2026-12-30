# The NPHopper guide

Everything you need to use NPHopper, set up your own copy, or change it. No coding knowledge is needed for the first three parts.

1. [What it is](#1-what-it-is)
2. [Using it](#2-using-it)
3. [Setting up your own copy](#3-setting-up-your-own-copy)
4. [When something goes wrong](#4-when-something-goes-wrong)
5. [Privacy](#5-privacy)
6. [How it works](#6-how-it-works)
7. [Changing it](#7-changing-it)
8. [Known limits](#8-known-limits)

![The wall, a locked park, the check-in register, and a finished portrait, on a phone](images/phone.webp)

*From left: the wall, a locked park, checking in, and a portrait after its ceremony.*

## 1. What it is

NPHopper is a web page showing a museum wall with 64 brass hooks, one for each U.S. national park. Every hook starts empty. When you check in from inside a park, that park's painted portrait builds itself in a short ceremony of about nine seconds, then hangs on your wall for good.

There are no accounts, points, streaks or ads.

## 2. Using it

### The first time you open it

NPHopper asks which national parks you have already been to. Tick them, press the button, and confirm. Their portraits hang straight away, labelled "Visited before NPHopper".

**It asks only once.** After you confirm, a portrait goes up only when you check in from inside its park. To choose again you would have to start the whole wall over. If you are not ready, press **Decide later** and a paper note above the wall will remind you.

If you visit one of those parks again and check in, its label changes to the date of that visit.

### Before you travel

Open NPHopper on your phone **once while you have internet**. That saves the app on your phone so it can open at the park without a signal.

Use the same phone and the same browser every time, because that is where your visits are kept.

**On an iPhone or iPad, add NPHopper to your Home Screen** (Share → Add to Home Screen) and always open it from there. Safari can clear the data of sites you have not opened for a while; the Home Screen version is protected from that. It may start with an empty wall of its own, so if you already have visits in Safari, save a copy first and load it there.

### Keeping your wall safe

Scroll to the bottom of the wall and press **Keep your wall safe**.

- **Save a copy** makes a small file holding your parks and their dates. Keep it somewhere that is not only on your phone, such as your email or cloud files. After new visits, a paper note above the wall reminds you to save again.
- **Load a saved copy** puts them back, on this phone or a new one. It only ever adds: nothing on the wall is removed, and if both have the same park, the earlier date stays. You can also load a copy from the setup page on a new phone.
- **Start over** empties every hook, erases your visits from this phone, and asks about past parks again. It cannot be undone, so save a copy first if you may want your visits back.

The app cannot save copies by itself. The copy is only as fresh as the last time you pressed the button.

### Checking in

1. Go to the park. Visitor centers and main entrances are the best places to try.
2. Stand somewhere with a view of the sky.
3. Tap **Check in**, then **Find where I am**.
4. If your phone asks, allow it to use your location.

If your phone is sure you are in a park's arrival zone, the visit is saved first and the ceremony starts straight after. It can take up to 30 seconds to find you, particularly without a signal.

### What you see on the wall

| On the wall | What it means |
|---|---|
| An empty hook with a faint outline | A locked park. Tap it to read its card. The picture stays a surprise |
| A framed portrait that moves gently | A park you have unlocked. Tap it to replay its ceremony and see the date |
| A parcel in brown paper | You unlocked it with no signal. The visit is saved, and the picture arrives when you are back online |

The tabs above the wall show all parks or only the ones you have hung. A third tab, **Been before**, shows parks you ticked at setup and have not checked in at since. The menu beside them sorts by number or name. Numbers follow the order in which parks became national parks.

During a ceremony you can skip to the end, play it again, or turn the sound off. If your phone is set to reduce motion, ceremonies become a few still pictures and the wall does not move.

## 3. Setting up your own copy

NPHopper is a plain website. There is nothing to install or build, and GitHub can host it free.

1. Sign in to GitHub and press **Fork** at the top of this repository. A fork of a public repository is also public.
2. In your copy, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, then **main** and **/ (root)**, and save.
4. Wait a few minutes. The same page then shows your web address.
5. Open that address on your phone.

You are welcome to change the code however you like. The artwork may be used only as part of NPHopper or your copy of it. See [the code license](../LICENSE) and [the artwork terms](../LICENSE-ARTWORK.md), and keep both files in your copy.

### Answering setup for yourself

You do not need this: NPHopper asks each person which parks they had visited. If a copy is only for you, you can answer in the file [`settings.js`](../settings.js) instead, and setup will not ask. List the parks exactly as they are spelled on the wall:

```js
window.NPHopperSettings = {
  beenBefore: ['Acadia', 'Zion'],
  revealBeenBefore: true
};
```

- `true` hangs their portraits straight away.
- `false` keeps those hooks empty, with a "Been before" tag, until you check in there.

If your copy is public, this list is public too. Parks with special letters, such as Haleakalā and Hawaiʻi Volcanoes, must be typed with them: copy the names from [`park-locations.js`](../prototypes/park-locations.js).

### Hosting it somewhere else

Any web host works if the address starts with `https://`. Phones do not share location with sites that lack it. The app only needs these files, kept in the same folders:

- `index.html`, `app.css`, `app.js`, `settings.js`, `sw.js`, `manifest.webmanifest`
- `assets/ui/`
- `prototypes/park-locations.js`
- `prototypes/animations/`
- `LICENSE` and `LICENSE-ARTWORK.md`

The rest is original artwork, notes and tools, and is much larger.

### Trying it on a computer

Download the repository, open a terminal in its folder and run `python3 -m http.server`. Then open `http://localhost:8000`. Opening `index.html` by double-clicking will not work properly.

## 4. When something goes wrong

| What you see | What to do |
|---|---|
| **Your phone is keeping it to itself** | Location is blocked. **iPhone:** Settings → Privacy & Security → Location Services, and allow it for your browser. **Android:** allow location for the browser in Settings, then for this site in the browser's site settings |
| **Can't get a clear fix yet** | Move away from cliffs, canyon walls and thick trees, wait a minute and try again |
| **Close, but your phone isn't sure** | You may be in the right place, but the fix is too rough. Turn on precise location for your browser, stand under open sky and try again |
| **No park just here** | You are outside every arrival zone. The message names the nearest park and its distance. Try its visitor center or main entrance |
| **Found you, but the page won't take ink** | The phone could not save the visit, so nothing was unlocked. Leave private browsing or free some storage, then try again |
| A brown paper parcel stays on the wall | Go online, tap the parcel, then **Look again** |
| The app won't open without a signal | It has to be opened once with internet first, in the same browser |
| Your visits have disappeared | They were kept in that browser. A different phone, a different browser, private browsing or cleared website data all start a fresh wall. If you saved a copy, press **Load a saved copy** |
| **That isn't a saved NPHopper wall** | You picked a different file. Look for one starting with `nphopper-wall` |
| **That copy is damaged or has been changed** | The file is incomplete or was edited. Try another copy |

## 5. Privacy

- Your location is checked on your phone, against a list of parks already in the app. NPHopper does not send it anywhere.
- It looks only when you press the button. It never tracks you in the background.
- For each park you unlock, your phone keeps the park, the time, and the coordinates and accuracy of that one check.
- There are no accounts, analytics or ads. Whoever hosts the site can see ordinary web traffic, as with any website.
- A saved copy holds only park names and dates and times, not coordinates. It is a file you control; NPHopper does not send it anywhere.
- To erase everything, press **Keep your wall safe**, then **Start over**. This cannot be undone.

## 6. How it works

**The location rule.** Each park has an arrival point and a radius, from 2.5 to 15 kilometers. Your phone reports where it thinks you are and how far off it could be. A park unlocks only if that *whole* area of doubt fits inside the radius. A rough guess near the edge is never enough. Apart from the parks you tick at setup, there is no manual unlock. Someone determined could still fool their own phone; the rule is there for the fun of it, not for security.

**Save first, celebrate second.** The visit is stored before the ceremony begins, so a flat battery halfway through cannot lose it. Checking in again at the same park keeps the first date.

**No spoilers.** The app never loads a locked park's picture. The files are still in this repository, so browsing the folders will spoil them.

**Working offline.** A small helper, `sw.js`, keeps the app on your phone, along with the pictures and ceremonies of parks you have already unlocked and opened.

**The movement.** One shared player runs all 64 ceremonies. Afterwards the finished painting is bent by a pixel or two in chosen places, such as clouds, water, grass or an animal's head. On the wall, only portraits on the screen move, and they stop when a card is open.

| File or folder | What it is |
|---|---|
| `index.html`, `app.css`, `app.js` | The page, its look, and what it does |
| `settings.js` | Optional choices for your own copy |
| `sw.js` | Offline use |
| `prototypes/park-locations.js` | Each park's arrival point and radius |
| `prototypes/animations/player/` | The ceremony player and the living wall |
| `prototypes/animations/<park>/` | One park's picture and moving parts |
| `prototypes/animations/parks.json` | Names, numbers, messages, sounds and motion for every park |
| `assets/ui/` | Wallpaper, paper, wood and hooks |
| `assets/parks/` | Original artwork |
| `docs/` | Creative rules, storyboards and decisions |
| `tools/` | Scripts that build pictures and test the app |

## 7. Changing it

- **Move or add an arrival point:** edit `prototypes/park-locations.js`. Each entry is `[latitude, longitude, radius in meters]`, and a park can have several.
- **Change an unlock message:** edit the storyboards and rebuild. See [the animation notes](../prototypes/animations/README.md).
- **After changing any file listed in `sw.js`,** raise the number in `nphopper-4` at the top of it, so phones fetch the new version.
- **Test your changes:** with Node.js installed, run `npm install playwright`, `npx playwright install chromium`, then `node tools/animations/check_app.js`. It checks the location rule, locked parks, setup, saved copies, offline use, reduced motion, seven screen sizes and all 64 ceremonies.

Please read the [creative bible](nphopper-creative-bible.md) before changing how anything looks or sounds. It explains the style and what to avoid.

## 8. Known limits

- **Arrival points are approximate.** They are not official park boundaries and have not been tested in the parks. Large and remote parks, especially in Alaska, may need more than one.
- **Visits live in one browser on one phone,** and copies are made by hand. A visit made after your last copy is lost if the phone is.
- **A new park's ceremony needs internet the first time.** Without it, the visit is saved and the portrait follows later.
- **Eight badges await cultural review,** as listed in the [README](../README.md).
- NPHopper is not affiliated with the National Park Service. Check conditions, closures and safety with each park before you go.
