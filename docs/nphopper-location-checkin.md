# NPHopper location check-in

NPHopper is location-gated. A park badge becomes visible and replayable only after the device records a successful in-park check-in.

## Rules

- Locked tiles show the empty frame, park name and badge number only. They do not load or reveal badge artwork.
- Tapping an earned tile reopens the ceremony and shows its unlock date.
- A check-in uses the device's local GPS/GNSS fix. Cellular service and Wi-Fi are not required.
- The visit record is saved locally before the ceremony begins, so a dropped connection cannot lose an earned badge.
- There is no manual unlock or preview path in the production flow.
- A weak or unavailable fix results in a retry state; it does not unlock a badge.
- Location is not a movement trail. For each unlocked park the app keeps the time, the coordinates and accuracy of that one fix, and the unlock state. It is stored on the phone only and never sent.

## Offline behavior

**What the app does today.** After one visit with a connection, `sw.js` keeps the wall, the register, the park outlines and the ceremony player on the phone, so the app opens and checks in with no signal. Portraits already earned and opened stay on the phone too, including after an app update. Locked portraits are never fetched or stored. So a park unlocked with no signal is recorded at once, hangs in brown paper, and shows its portrait as soon as the phone is back online.

**Still to decide.** Playing a *new* park's ceremony with no signal would mean downloading that park's art before it is earned, which conflicts with the rule that locked art is never requested. The paragraph below describes that later goal.

All park outlines, badge assets and ceremony assets ship with the app or are downloaded before a trip. A remote park can therefore unlock while the phone has no data service. The local record can sync to an account later when connectivity returns.

## Park boundaries

Check-in uses the parks' own boundaries (D-029). `tools/locations/build_boundaries.py` downloads the National Park Service's public-domain files (github.com/nationalparkservice/data, about 2008 to 2013; Ocmulgee Mounds comes from a 2026 U.S. Geological Survey file kept beside the script, because the park has grown about sixfold), simplifies them to within about 45 metres and writes `prototypes/park-boundaries.js`, about 80 KB when compressed.

- A park unlocks when the whole circle of uncertainty fits inside its outline plus 250 metres. The margin covers entrances, roads along the edge and the simplification.
- On the border of two parks (Sequoia and Kings Canyon), it unlocks only when the phone is sure which one it is.
- The phone keeps looking for up to 30 seconds and stops as soon as the answer is certain either way.
- **Left out:** four offices the parks own elsewhere (Key West, Ventura harbor, Tahoma Woods, Mineral).
- **Added:** five visitor areas just outside their park, listed in the script with positions from the National Park Service.
- **Not added:** the visitor center in Pago Pago, because its current position could not be confirmed. The park itself on Tutuila, Taʻū and Ofu works.

This replaced one circle per park. Measured against the real boundaries, those circles missed Saguaro completely, covered about 5% of Yellowstone, and were mostly outside the park at Gateway Arch.

**Checked on a computer:** 4,606 places from the National Park Service's own map data (95% unlock; the rest checked by hand were nearly all outside the park), and 25,600 random points against the full-detail boundaries (none inside a park refused, none more than 600 metres outside let in). **Not yet checked:** real phones in real parks.

GPS spoofing and modified devices cannot be prevented absolutely by a client-only app. The design enforces the rule for normal use and keeps the unlock record auditable.
