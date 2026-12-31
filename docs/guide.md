# The NPHopper guide

Everything you need to use NPHopper, get your own copy, or change it. No coding knowledge is needed for the first five parts.

1. [What it is](#1-what-it-is)
2. [Using it](#2-using-it)
3. [Getting your own copy](#3-getting-your-own-copy)
4. [When something goes wrong](#4-when-something-goes-wrong)
5. [Privacy](#5-privacy)
6. [How it works](#6-how-it-works)
7. [Changing it](#7-changing-it)
8. [Known limits](#8-known-limits)

![First-time setup, the wall, a locked park, the check-in register, and a finished portrait, on a phone](images/phone.webp)

*From left: first-time setup, the wall, a locked park, checking in, and a portrait after its ceremony.*

## 1. What it is

NPHopper is a web page showing a museum wall with 65 brass hooks, one for each U.S. national park. Every hook starts empty. When you check in from inside a park, that park's painted portrait builds itself in a short ceremony of about nine seconds, then hangs on your wall for good.

There are no accounts, points, streaks or ads.

## 2. Using it

### Opening it

On your phone, go to **[jdheinzman.github.io/NPHopper](https://jdheinzman.github.io/NPHopper/)**. There is no account and nothing to download. To run your own copy instead, see [part 3](#3-getting-your-own-copy).

### The first time you open it

NPHopper asks which national parks you have already been to. Tick them, press the button, and confirm. Their portraits hang straight away, labelled "Visited before NPHopper".

**It asks only once.** After you confirm, a portrait goes up only when you check in from inside its park. To choose again you would have to start the whole wall over. If you are not ready, press **Decide later** and a paper note above the wall will remind you.

**When a new national park is added,** NPHopper asks once more, about that park only. Your answer there is final too.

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

1. Go to the park. Anywhere inside its boundary counts: a visitor center, a trail, a campground or a viewpoint.
2. Stand somewhere with a view of the sky.
3. Tap **Check in**, then **Find where I am**.
4. If your phone asks, allow it to use your location.

If your phone is sure you are in the park, the visit is saved first and the ceremony starts straight after. It keeps looking for up to 30 seconds, particularly without a signal, because a phone's first guess is often rough.

### What you see on the wall

| On the wall | What it means |
|---|---|
| An empty hook with a faint outline | A locked park. Tap it to read its card. The picture stays a surprise |
| A framed portrait that moves gently | A park you have unlocked. Tap it to replay its ceremony and see the date |
| A parcel in brown paper | You unlocked it with no signal. The visit is saved, and the picture arrives when you are back online |

The tabs above the wall show all parks or only the ones you have hung. The menu beside them sorts by number or name. Numbers follow the order in which parks became national parks.

During a ceremony you can skip to the end, play it again, or turn the sound off. If your phone is set to reduce motion, ceremonies become a few still pictures and the wall does not move.

## 3. Getting your own copy

You do not need this to use NPHopper: the link in part 2 is enough. Your own copy is for running it yourself, or changing it.

NPHopper is a plain website. You can run it on your computer, put it online for your phone, or both. They do not share a wall by themselves: use **Save a copy** on one and **Load a saved copy** on the other.

### On your computer

This is the quickest way to try it. Everything works, but check-in is really meant for a phone: most computers have no GPS and can only guess where they are.

1. On the main page of this repository, press the green **Code** button, then **Download ZIP**. It is about 45 MB.
2. Unzip it. On Windows, right-click the file and choose **Extract All**. On a Mac, double-click it.
3. Open the new folder and start NPHopper:

| Computer | Open this | If it is blocked |
|---|---|---|
| Windows 10 or 11 | `start-windows.bat` | Choose **More info → Run anyway**, or **Run**. Windows shows this for most downloaded files of this kind |
| Mac | `start-mac.command` | Open **System Settings → Privacy & Security**, scroll down to the note about the file and choose **Open Anyway** |
| Linux | `./start-linux.sh` in a terminal | If it says "permission denied", run `sh start-linux.sh` |

Your browser opens at `http://localhost:8064`. That address works only on your own computer, and nobody else can open it. Leave the small window open while you use NPHopper, and close it to stop.

- **Windows** needs nothing else. **Mac and Linux** use a helper that is usually there already: Node.js, Python, Ruby or PHP. If none is found, the window asks you to install [Node.js](https://nodejs.org), which is free.
- **Always use the same browser.** Your wall is kept in the browser, not in the folder, so you can move, replace or delete the folder without losing it.
- **On a Mac,** if Safari will not share your location with this address, use Chrome, Edge or Firefox.
- **To get a newer version,** download the ZIP again and use the new folder. Your wall will still be there.

### Your own copy online, for your phone

A phone shares its location only with sites on a secure address, one that starts with `https://`. A copy running on your computer does not have one, even on the same Wi-Fi. GitHub can host your copy at a secure address, free.

1. Make a free account at [github.com](https://github.com), or sign in.
2. On the main page of this repository, press **Fork**, then **Create fork**. This makes your own copy. A fork of a public repository is also public.
3. In your copy, open **Settings**, then **Pages** in the list on the left.
4. Under **Build and deployment**, choose **Deploy from a branch**, then **main** and **/ (root)**, and press **Save**.
5. Wait a few minutes, then refresh. The page shows your web address, something like `https://your-name.github.io/NPHopper/`.
6. Open that address on your phone and add it to your Home Screen. **iPhone:** Share → **Add to Home Screen**. **Android:** the browser's menu → **Add to Home screen** or **Install app**.
7. Open NPHopper from its new icon, while you still have internet, and choose the parks you have already been to.

Anyone who has the address can open the app, but they get their own empty wall. Your visits are only on your phone.

**To get a newer version,** open your copy on GitHub and press **Sync fork**. Your phone picks it up the next time or two you open NPHopper with internet, and your wall is not touched.

### What you may do with it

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

If your copy is public, this list is public too. Parks with special letters, such as Haleakalā and Hawaiʻi Volcanoes, must be typed with them: copy the names from [`park-boundaries.js`](../prototypes/park-boundaries.js).

### Hosting it somewhere else

Any web host works if the address starts with `https://`. Phones do not share location with sites that lack it. The app only needs these files, kept in the same folders:

- `index.html`, `app.css`, `app.js`, `settings.js`, `sw.js`, `manifest.webmanifest`
- `assets/ui/`
- `prototypes/park-boundaries.js`
- `prototypes/animations/`
- `LICENSE` and `LICENSE-ARTWORK.md`

The rest is original artwork, notes and tools, and is much larger.

## 4. When something goes wrong

| What you see | What to do |
|---|---|
| **Your phone is keeping it to itself** | Location is blocked. **iPhone:** Settings → Privacy & Security → Location Services, and allow it for your browser. **Android:** allow location for the browser in Settings, then for this site in the browser's site settings |
| **Can't get a clear fix yet** | Move away from cliffs, canyon walls and thick trees, wait a minute and try again |
| **Close, but your phone isn't sure** | You may be in the right place, but the fix is too rough. Turn on precise location for your browser, stand under open sky and try again |
| **No park just here** | You are outside every park's boundary. The message names the nearest park and how far away it is. Towns, hotels and some visitor centers are outside the park itself |
| **Found you, but the page won't take ink** | The phone could not save the visit, so nothing was unlocked. Leave private browsing or free some storage, then try again |
| On a computer: nothing opens, or "Another program is using" the address | Close any other NPHopper window and try again. If it still happens, restart the computer |
| On a computer: "Please unzip the whole NPHopper folder first" | The file was opened from inside the ZIP. Extract everything, then open it from the new folder |
| **Almost there. NPHopper can't run when this page is opened directly** | `index.html` was opened by itself. Go back to the folder and use the start file for your computer |
| A brown paper parcel stays on the wall | Go online, tap the parcel, then **Look again** |
| The app won't open without a signal | It has to be opened once with internet first, in the same browser |
| Your visits have disappeared | They were kept in that browser. A different phone, a different browser, private browsing or cleared website data all start a fresh wall. If you saved a copy, press **Load a saved copy** |
| **That isn't a saved NPHopper wall** | You picked a different file. Look for one starting with `nphopper-wall` |
| **That copy is damaged or has been changed** | The file is incomplete or was edited. Try another copy |

## 5. Privacy

- Your location is checked on your phone, against a map of the parks already in the app. NPHopper does not send it anywhere.
- It looks only when you press the button. It never tracks you in the background.
- For each park you unlock, your phone keeps the park, the time, and the coordinates and accuracy of that one check.
- There are no accounts, analytics or ads. Whoever hosts the site can see ordinary web traffic, as with any website.
- A saved copy holds only park names and dates and times, not coordinates. It is a file you control; NPHopper does not send it anywhere.
- To erase everything, press **Keep your wall safe**, then **Start over**. This cannot be undone.

## 6. How it works

**The location rule.** The app carries an outline of all 65 parks, simplified from the National Park Service's own boundary files (for Ocmulgee Mounds, the U.S. Geological Survey's). Your phone reports where it thinks you are and how far off it could be. A park unlocks only if that *whole* area of doubt fits inside the outline, with 250 meters to spare around it for entrances and roads along the edge. A rough guess near the edge is not enough. Five visitor areas that sit just outside their park also count: the Indiana Dunes, Copper Center (Wrangell–St. Elias), Marjory Stoneman Douglas (Everglades) and North Cascades visitor centers, and Rialto Beach (Olympic). Apart from the parks you tick at setup, or when a new park is added, there is no manual unlock. Someone determined could still fool their own phone; the rule is there for the fun of it, not for security.

**Save first, celebrate second.** The visit is stored before the ceremony begins, so a flat battery halfway through cannot lose it. Checking in again at the same park keeps the first date.

**No spoilers.** The app never loads a locked park's picture. The files are still in this repository, so browsing the folders will spoil them.

**Working offline.** A small helper, `sw.js`, keeps the app on your phone, along with the pictures and ceremonies of parks you have already unlocked and opened. Those stay through updates too.

**The movement.** One shared player runs all 65 ceremonies. Afterwards the finished painting is bent by a pixel or two in chosen places, such as clouds, water, grass or an animal's head. On the wall, only portraits on the screen move, and they stop when a card is open.

| File or folder | What it is |
|---|---|
| `index.html`, `app.css`, `app.js` | The page, its look, and what it does |
| `settings.js` | Optional choices for your own copy |
| `sw.js` | Offline use |
| `prototypes/park-boundaries.js` | The outline of each park, used for check-in |
| `prototypes/animations/player/` | The ceremony player and the living wall |
| `prototypes/animations/<park>/` | One park's picture and moving parts |
| `prototypes/animations/parks.json` | Names, numbers, messages, sounds and motion for every park |
| `assets/ui/` | Wallpaper, paper, wood and hooks |
| `assets/parks/` | Original artwork. Not in the ZIP; fork or `git clone` to get it |
| `start-windows.bat`, `start-mac.command`, `start-linux.sh` | Start NPHopper on your own computer |
| `docs/` | Creative rules, storyboards and decisions |
| `tools/` | Scripts that build pictures and test the app |

## 7. Changing it

- **Correct a park's outline or add a visitor area:** edit the lists at the top of `tools/locations/build_boundaries.py`, then run it. It needs Python and `pip install shapely`. Do not edit `prototypes/park-boundaries.js` by hand.
- **Use it for something else,** such as state parks or a museum trail: the code is yours to reuse, but you will need your own artwork.
- **Change an unlock message or rebuild artwork:** edit the storyboards and rebuild. This needs a full copy of the repository and Python with `pip install -r tools/requirements.txt`. See [the animation notes](../prototypes/animations/README.md).
- **After changing any file listed in `sw.js`,** raise the number in `nphopper-11` at the top of it, so phones fetch the new version.
- **See your changes:** run `npm start` and open `http://localhost:8064`, or use the start file for your computer.
- **Test your changes:** with Node.js installed, run `npm install`, `npx playwright install chromium`, then `npm test`. It takes a few minutes. It checks the location rule, locked parks, setup, saved copies, offline use, reduced motion, seven screen sizes and all 65 ceremonies.

Please read the [creative bible](nphopper-creative-bible.md) before changing how anything looks or sounds. It explains the style and what to avoid.

## 8. Known limits

- **Check-in has not been tested by people in the parks yet.** The boundary files date from about 2008 to 2013 (2026 for Ocmulgee Mounds), so land added since then may be missing. They are simplified, and not for legal or navigation use.
- **Most visitor centers in nearby towns do not count,** such as Seward for Kenai Fjords or Ventura for Channel Islands. Islands need the boat trip.
- **Visits live in one browser on one phone,** and copies are made by hand. A visit made after your last copy is lost if the phone is.
- **A new park's ceremony needs internet the first time.** Without it, the visit is saved and the portrait follows later.
- **Nine badges await cultural review,** as listed in the [README](../README.md).
- NPHopper is not affiliated with the National Park Service. Check conditions, closures and safety with each park before you go.
