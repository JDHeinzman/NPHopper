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

**What the app does today.** After one visit with a connection, `sw.js` keeps the wall, the register, the arrival pins and the ceremony player on the phone, so the app opens and checks in with no signal. Portraits already earned and opened stay on the phone too. Locked portraits are never fetched or stored. So a park unlocked with no signal is recorded at once, hangs in brown paper, and shows its portrait as soon as the phone is back online.

**Still to decide.** Playing a *new* park's ceremony with no signal would mean downloading that park's art before it is earned, which conflicts with the rule that locked art is never requested. The paragraph below describes that later goal.

All park anchors, badge assets and ceremony assets ship with the app or are downloaded before a trip. A remote park can therefore unlock while the phone has no data service. The local record can sync to an account later when connectivity returns.

## Arrival anchors

The first implementation uses one approximate arrival anchor per park with a park-specific radius. These are implementation pins, not official legal boundaries. Before public release, each park needs reviewed visitor-center, entrance, dock or airstrip anchors, especially for large Alaska parks and boat-access parks such as Dry Tortugas.

GPS spoofing and modified devices cannot be prevented absolutely by a client-only app. The design enforces the rule for normal use and keeps the unlock record auditable.
