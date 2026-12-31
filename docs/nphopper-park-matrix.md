# NPHopper Park Matrix

The creative brief for all 64 parks. One block per park, always in the same field order, so agents can parse it. Read `nphopper-creative-bible.md` first; terms such as rig, plate and tier are defined there and in `nphopper-animation-system.md`.

**Status:** PROPOSED. Creative content awaits human approval. Facts and dates are unverified until they pass the fact gate below.

## How to use this file

- **Work from one block.** A park's block plus the shared docs is the complete brief for that badge.
- **Change it here first.** If artwork should differ from the block, edit the block, then the art.
- **Never renumber.** The № is a permanent catalog number: order of establishment as a national park, ties broken alphabetically. The next park designated becomes № 65, wherever it is.
- **Storyboards lead.** Once a park has a storyboard in [`storyboards/`](storyboards/README.md), its block here is the short summary. Keep both in step.
- **Do not add fields to one park only.** Add to all 64 or none.

### Fields

| Field | Meaning |
|---|---|
| Plate | Exact text on the nameplate. `/` marks the only permitted line break. The class sets the type size (creative bible, section 4) |
| Primary motif | The one thing the badge is about. It is also the source of the emblem and the tile |
| Palette | Five roles. Light on Deep is at least 7:1 and Pop on Deep at least 3:1 in every block |
| Silly moment | Plays in phase 4 only |
| Construction | How this park uses its shared rig, and which feature is held back until the end |
| Frame carving | The only part of the frame that changes: top ornament and sprigs |
| Celebration kit | The three particle shapes for phase 6 |
| Hidden hopper | Where the maker's mark is hidden in the finished art |
| Review flag | Hard limits, usually cultural. These override any other field |

### Fact gate

Facts, dates and unlock messages were drafted from general knowledge plus web search. The NPS website could not be opened from the drafting environment. Chiricahua's redesignation on October 20, 2026 was confirmed through search results showing the NPS and Interior Department releases. **Before a park ships, check its fact and date against its page on nps.gov and record the URL in that park's `review.json`.**

### Keeping 64 parks different

- **Mountain budget.** A peak is the primary motif for only four parks: Denali, North Cascades, Grand Teton and Great Smoky Mountains (as soft ridges). Gates of the Arctic, Guadalupe Mountains and Mount Rainier use rock in a specific role: gateway, reef, and backdrop to flowers. Do not add more.
- **Look-alike groups.** Always review these side by side:

| Group | What separates them |
|---|---|
| Arches, Bryce Canyon, Zion, Capitol Reef, Canyonlands, Grand Canyon | Hole, crowd, corridor, diagonal, map view, endless layers |
| Carlsbad Caverns, Mammoth Cave, Wind Cave | Gold columns and bats, lantern in a smooth tunnel, honeycomb lattice |
| Redwood, Sequoia, Olympic, Congaree | Height, girth, moss, water |
| Great Sand Dunes, White Sands, Kobuk Valley, Indiana Dunes | S-curve and creek, white on lilac, spruce and caribou, grass and lake |
| Badlands, Theodore Roosevelt | Sharp stripes at dusk and still, round olive hills in golden light and moving |
| Great Basin, Wind Cave | Vertical tree at night with a small cave, wide sunny prairie with a large cave |
| Saguaro, Joshua Tree | Striped sunset, boulders at dusk |
| Biscayne, Virgin Islands, Dry Tortugas, American Samoa | Underwater roots, crescent bay, hexagon fort, split-level ridge and reef |
| Glacier Bay, Kenai Fjords, Glacier | Ice wall, puffin, coloured pebbles |
| Gates of the Arctic, Voyageurs | Aurora through a gate, aurora doubled in a lake |
| Everglades, Congaree, Cuyahoga Valley, Ocmulgee Mounds | Pink water and a flock, dark trunks and lights, a heron and a red bridge, a broad green mound and a white egret |


## Index by badge number

| № | Park | Slug | Region | Rig | Tier |
|---|---|---|---|---|---|
| 01 | Yellowstone | `yellowstone` | Rockies & Great Basin | pour | 2 |
| 02 | Sequoia | `sequoia` | California | carve | 1 |
| 03 | Yosemite | `yosemite` | California | pour | 2 |
| 04 | Mount Rainier | `mount-rainier` | Pacific Northwest | grow | 2 |
| 05 | Crater Lake | `crater-lake` | Pacific Northwest | pour | 1 |
| 06 | Wind Cave | `wind-cave` | Plains & Great Lakes | unfold | 2 |
| 07 | Mesa Verde | `mesa-verde` | Colorado Plateau | stack | 2 |
| 08 | Glacier | `glacier` | Rockies & Great Basin | freeze | 2 |
| 09 | Rocky Mountain | `rocky-mountain` | Rockies & Great Basin | stack | 1 |
| 10 | Hawaiʻi Volcanoes | `hawaii-volcanoes` | Pacific Islands | pour | 3 |
| 11 | Lassen Volcanic | `lassen-volcanic` | California | drip | 2 |
| 12 | Denali | `denali` | Alaska | rise | 3 |
| 13 | Acadia | `acadia` | Appalachia & the East | stack | 1 |
| 14 | Grand Canyon | `grand-canyon` | Colorado Plateau | carve | 3 |
| 15 | Zion | `zion` | Colorado Plateau | drip | 2 |
| 16 | Hot Springs | `hot-springs` | Appalachia & the East | pour | 2 |
| 17 | Bryce Canyon | `bryce-canyon` | Colorado Plateau | drip | 2 |
| 18 | Grand Teton | `grand-teton` | Rockies & Great Basin | unfold | 2 |
| 19 | Carlsbad Caverns | `carlsbad-caverns` | Desert Southwest | drip | 3 |
| 20 | Great Smoky Mountains | `great-smoky-mountains` | Appalachia & the East | unfold | 2 |
| 21 | Shenandoah | `shenandoah` | Appalachia & the East | stitch | 1 |
| 22 | Olympic | `olympic` | Pacific Northwest | grow | 2 |
| 23 | Kings Canyon | `kings-canyon` | California | carve | 2 |
| 24 | Isle Royale | `isle-royale` | Plains & Great Lakes | rise | 2 |
| 25 | Mammoth Cave | `mammoth-cave` | Appalachia & the East | carve | 2 |
| 26 | Big Bend | `big-bend` | Desert Southwest | carve | 2 |
| 27 | Everglades | `everglades` | South Florida & Caribbean | grow | 2 |
| 28 | Virgin Islands | `virgin-islands` | South Florida & Caribbean | unfold | 1 |
| 29 | Haleakalā | `haleakala` | Pacific Islands | rise | 2 |
| 30 | Petrified Forest | `petrified-forest` | Colorado Plateau | freeze | 2 |
| 31 | Canyonlands | `canyonlands` | Colorado Plateau | carve | 2 |
| 32 | North Cascades | `north-cascades` | Pacific Northwest | carve | 2 |
| 33 | Redwood | `redwood` | California | rise | 1 |
| 34 | Arches | `arches` | Colorado Plateau | carve | 1 |
| 35 | Capitol Reef | `capitol-reef` | Colorado Plateau | unfold | 2 |
| 36 | Guadalupe Mountains | `guadalupe-mountains` | Desert Southwest | rise | 1 |
| 37 | Voyageurs | `voyageurs` | Plains & Great Lakes | stitch | 2 |
| 38 | Badlands | `badlands` | Plains & Great Lakes | carve | 2 |
| 39 | Theodore Roosevelt | `theodore-roosevelt` | Plains & Great Lakes | drift | 2 |
| 40 | Channel Islands | `channel-islands` | California | rise | 2 |
| 41 | Biscayne | `biscayne` | South Florida & Caribbean | drift | 2 |
| 42 | Gates of the Arctic | `gates-of-the-arctic` | Alaska | unfold | 2 |
| 43 | Glacier Bay | `glacier-bay` | Alaska | freeze | 3 |
| 44 | Katmai | `katmai` | Alaska | pour | 3 |
| 45 | Kenai Fjords | `kenai-fjords` | Alaska | freeze | 2 |
| 46 | Kobuk Valley | `kobuk-valley` | Alaska | drift | 2 |
| 47 | Lake Clark | `lake-clark` | Alaska | unfold | 2 |
| 48 | Wrangell–St. Elias | `wrangell-st-elias` | Alaska | stack | 3 |
| 49 | Great Basin | `great-basin` | Rockies & Great Basin | carve | 2 |
| 50 | National Park of American Samoa | `american-samoa` | Pacific Islands | grow | 3 |
| 51 | Dry Tortugas | `dry-tortugas` | South Florida & Caribbean | stack | 2 |
| 52 | Saguaro | `saguaro` | Desert Southwest | grow | 1 |
| 53 | Death Valley | `death-valley` | California | drift | 1 |
| 54 | Joshua Tree | `joshua-tree` | California | stack | 1 |
| 55 | Black Canyon of the Gunnison | `black-canyon-of-the-gunnison` | Rockies & Great Basin | carve | 2 |
| 56 | Cuyahoga Valley | `cuyahoga-valley` | Plains & Great Lakes | stitch | 2 |
| 57 | Congaree | `congaree` | Appalachia & the East | grow | 2 |
| 58 | Great Sand Dunes | `great-sand-dunes` | Rockies & Great Basin | drift | 2 |
| 59 | Pinnacles | `pinnacles` | California | stack | 2 |
| 60 | Gateway Arch | `gateway-arch` | Plains & Great Lakes | rise | 2 |
| 61 | Indiana Dunes | `indiana-dunes` | Plains & Great Lakes | drift | 1 |
| 62 | White Sands | `white-sands` | Desert Southwest | drift | 1 |
| 63 | New River Gorge | `new-river-gorge` | Appalachia & the East | stitch | 2 |
| 64 | Chiricahua | `chiricahua` | Desert Southwest | stack | 2 |
| 65 | Ocmulgee Mounds | `ocmulgee-mounds` | Appalachia & the East | grow | 2 |

## Alaska (8 parks)

### № 12 Denali

`denali` · Alaska · established as a national park 1917-02-26

- **Plate:** `DENALI` (class S1)
- **Primary motif:** One vast white massif, pink with evening light
- **Secondary motif:** Autumn tundra in red, rust and gold
- **Palette:** Sky `#F2AF88` · Light `#FFF1DD` · Mid `#7F93B8` · Deep `#1F2A44` · Pop `#D9482E`
- **Landscape language:** The mountain is too big for the frame, when it feels like being seen
- **Wildlife or plant:** Bull caribou
- **Atmosphere:** Alpenglow evening
- **Silly moment:** The cloud lifts an inch. There's something enormous behind it. The cloud notices us looking and drops like a stage curtain, which lands the badge. The caribou carries on eating
- **Construction (rise):** Bands of tundra slide up one behind another, red on gold on green. Cloud rolls down to meet them and shuts. Held back until the end: the mountain
- **Celebration kit:** Tundra leaves, blueberries, snow puffs
- **Unlock message:** "The mountain came out. Not everyone gets that."
- **Park fact:** North America's highest peak, at 20,310 feet, rises inside this park.
- **Frame carving:** Caribou antlers with two dwarf birch sprigs
- **Complexity:** Tier 3, complex (9.6 s)
- **Hidden hopper:** On a blueberry stem
- **Review flag:** The mountain's official name has been changed by the federal government while the park is still Denali: use only the park name and stay out of it. Dena'ina, Koyukon and other Dene homelands. Many visitors never see the summit; print no percentage.

### № 42 Gates of the Arctic

`gates-of-the-arctic` · Alaska · established as a national park 1980-12-02

- **Plate:** `GATES OF / THE ARCTIC` (class T2)
- **Primary motif:** Two dark mountains standing apart like an open gate
- **Secondary motif:** A braided silver river running to the gap
- **Palette:** Sky `#1F4A4E` · Light `#D8E8E4` · Mid `#5E8C8A` · Deep `#101C26` · Pop `#B7E36B`
- **Landscape language:** No roads, no trails, no signs. Just a way through
- **Wildlife or plant:** A lone grey wolf, far off on a gravel bar
- **Atmosphere:** Late-summer night
- **Silly moment:** The hiker unfolds a map. And unfolds it. It's now bigger than they are, and completely blank. They turn it the other way up. Still blank. They fold it with a snap, and that lands the badge
- **Construction (unfold):** Folded sheets of dark paper swing open to left and right like a pair of gates. The river unrolls through them. Held back until the end: the aurora
- **Celebration kit:** Aurora ribbons, frost stars, scraps of blank map
- **Unlock message:** "No trails. No roads. You found it anyway."
- **Park fact:** This park has no roads and no maintained trails.
- **Frame carving:** Wolf track between two willow sprigs
- **Complexity:** Tier 2, standard (8.6 s)
- **Hidden hopper:** On a river stone near the hiker
- **Review flag:** Nunamiut Iñupiat and Koyukon people live here now, so never call it empty or untouched, and no travel or hunting gear as decoration. The hiker and wolf are far apart and ignore each other.

### № 43 Glacier Bay

`glacier-bay` · Alaska · established as a national park 1980-12-02

- **Plate:** `GLACIER BAY` (class M1)
- **Primary motif:** The blue-white face of a tidewater glacier
- **Secondary motif:** Black water scattered with broken ice
- **Palette:** Sky `#A4CCE0` · Light `#F2FAFA` · Mid `#4F8FB0` · Deep `#12324A` · Pop `#F08A4B`
- **Landscape language:** Ice taller than a building, standing in the sea
- **Wildlife or plant:** A harbor seal, and a humpback whale
- **Atmosphere:** Cold, misty noon
- **Silly moment:** A seal floats across on a small floe, chin up, very grand. The frame is getting close. The seal sees it and leans away without changing its expression. It leans further. The floe bumps the trim and lands the badge. The seal was never worried
- **Construction (freeze):** Water freezes upward from the bottom into sharp blue columns. One slab leans, falls and sends a slow wave toward us. Held back until the end: the whale
- **Celebration kit:** Ice chips, spray, tiny orange sea stars
- **Unlock message:** "Deep water, old ice, excellent company."
- **Park fact:** About 250 years ago this bay was filled by a single glacier; the ice has since retreated some 65 miles.
- **Frame carving:** Whale fluke with two kelp blades
- **Complexity:** Tier 3, complex (9.6 s)
- **Hidden hopper:** On the smallest floe
- **Review flag:** Homeland of the Huna Tlingit, who were driven out by the advancing ice and have since returned; the earlier message about ice leaving "you" a bay ignored that and is replaced. No formline design or totem poles. Ice loss is never a joke.

### № 44 Katmai

`katmai` · Alaska · established as a national park 1980-12-02

- **Plate:** `KATMAI` (class S1)
- **Primary motif:** A wide, low waterfall crossing the picture from side to side
- **Secondary motif:** Grey volcanic hills, dusted with old ash
- **Palette:** Sky `#C9B98C` · Light `#F7EBD3` · Mid `#6D8B74` · Deep `#2B2A26` · Pop `#E2543B`
- **Landscape language:** The best seat in Alaska belongs to a bear
- **Wildlife or plant:** A brown bear and a sockeye salmon
- **Atmosphere:** Hazy summer morning
- **Silly moment:** A salmon leaps. The bear opens its mouth, perfectly placed. The salmon sails straight past its nose and smacks into the side of the frame, which lands the badge. The bear's mouth is still open
- **Construction (pour):** Ash sifts down and piles into hills. The river pours across and fills the picture like a basin. Held back until the end: the salmon run
- **Celebration kit:** Salmon-red ribbons, water drops, ash flecks
- **Unlock message:** "The bears saved you a spot. At a distance."
- **Park fact:** The 1912 Novarupta eruption here was the largest volcanic eruption of the 20th century.
- **Frame carving:** Leaping salmon with two alder sprigs
- **Complexity:** Tier 3, complex (9.6 s)
- **Hidden hopper:** On a wet rock by the falls
- **Review flag:** No people near the bear, and no roaring or teeth. The salmon slides back into the water unhurt. Alutiiq (Sugpiaq) homeland; the 1912 eruption forced villages to move, so no eruption jokes.

### № 45 Kenai Fjords

`kenai-fjords` · Alaska · established as a national park 1980-12-02

- **Plate:** `KENAI FJORDS` (class L1)
- **Primary motif:** Dark sea stacks rising straight out of the water
- **Secondary motif:** Steep green headlands on either side
- **Palette:** Sky `#86958C` · Light `#F5F3E7` · Mid `#5C9A9E` · Deep `#17363C` · Pop `#F28C28`
- **Landscape language:** Mountains that walked into the sea up to their necks
- **Wildlife or plant:** A tufted puffin
- **Atmosphere:** Drizzle, then clearing
- **Silly moment:** A puffin comes in far too fast, feet out. It lands, skids the whole length of the rock with both feet braking, and stops with its toes over the edge. That lands the badge. It tucks in its wings as though that's how it's always done
- **Construction (freeze):** Sea stacks pop up through the water one at a time, each shaking off the wave. Drizzle comes in sideways. Held back until the end: the ice
- **Celebration kit:** Puffin feathers, sea foam, ice chips
- **Unlock message:** "Sea, ice, puffin. A complete set."
- **Park fact:** Nearly 40 glaciers flow from the Harding Icefield above these fjords.
- **Frame carving:** Two puffin head plumes with beach grass sprigs
- **Complexity:** Tier 2, standard (8.6 s)
- **Hidden hopper:** On the rock, behind the runway
- **Review flag:** The orange belongs to the beak and feet, so keep it out of the scenery. Alutiiq (Sugpiaq) homeland. Do not print a count of glaciers without checking it.

### № 46 Kobuk Valley

`kobuk-valley` · Alaska · established as a national park 1980-12-02

- **Plate:** `KOBUK VALLEY` (class L1)
- **Primary motif:** Golden dunes with dark spruce standing at their feet
- **Secondary motif:** The blue bend of a river behind
- **Palette:** Sky `#DE94A6` · Light `#FFF6DF` · Mid `#C9954C` · Deep `#3A2E27` · Pop `#4FA0B5`
- **Landscape language:** A desert that got badly lost and settled down in the Arctic
- **Wildlife or plant:** Migrating caribou in single file
- **Atmosphere:** Midnight sun
- **Silly moment:** The line stops. The last caribou is looking the wrong way. It walks into the one in front, which steps into the next, which steps into the next, all the way up the line. The leader takes one step, and that lands the badge. Everybody looks at the last one
- **Construction (drift):** Sand blows in from the left and piles into curves. Hoofprints stitch themselves along the crest before anything has arrived to make them. Held back until the end: the shadows
- **Celebration kit:** Sand sparkle, spruce sprigs, hoofprint stamps
- **Unlock message:** "Sand dunes. In the Arctic. We checked twice."
- **Park fact:** The Great Kobuk Sand Dunes cover about 25 square miles above the Arctic Circle.
- **Frame carving:** Caribou hoofprint with two spruce sprigs
- **Complexity:** Tier 2, standard (8.6 s)
- **Hidden hopper:** Halfway up the dune beside its own tiny tracks
- **Review flag:** Iñupiaq homeland where people still hunt caribou. Do not show Onion Portage or its people as decoration. Herd numbers have fallen, so print no herd size.

### № 47 Lake Clark

`lake-clark` · Alaska · established as a national park 1980-12-02

- **Plate:** `LAKE CLARK` (class M1)
- **Primary motif:** A small red floatplane, tied up and still
- **Secondary motif:** A snow-streaked volcano with a thread of steam
- **Palette:** Sky `#F6EBD6` · Light `#FBF6E6` · Mid `#3F8F8B` · Deep `#1C2F33` · Pop `#D4502F`
- **Landscape language:** There's no road to this park. The front door is a lake
- **Wildlife or plant:** A common loon
- **Atmosphere:** Dawn mist
- **Silly moment:** A loon lands on the end of one float. The plane tips. The loon looks straight ahead. The plane tips more. The loon moves one careful step inward. The plane rocks back level and lands the badge. The loon was never there
- **Construction (unfold):** The picture folds open from a single line across the middle: mountain and sky upward, mist downward. The plane slides out of the fold. Held back until the end: the lake
- **Celebration kit:** Water rings, paper planes, fireweed petals
- **Unlock message:** "Arrived by air, water, or stubbornness."
- **Park fact:** There is no highway to this park; most visitors arrive by small plane or boat.
- **Frame carving:** Fireweed spike with two spruce sprigs
- **Complexity:** Tier 2, standard (8.6 s)
- **Hidden hopper:** On the propeller hub
- **Review flag:** Dena'ina homeland, including a living community beside the lake. An invented plane with no operator's name or registration. Pilots land here for a living, so no crash jokes.

### № 48 Wrangell–St. Elias

`wrangell-st-elias` · Alaska · established as a national park 1980-12-02

- **Plate:** `WRANGELL– / ST. ELIAS` (class T2)
- **Primary motif:** Range behind range behind range, blue on blue
- **Secondary motif:** Fast cloud shadows sliding across the snow
- **Palette:** Sky `#8E9FCE` · Light `#F7F4EC` · Mid `#6B7FA3` · Deep `#222B3D` · Pop `#D8452F`
- **Landscape language:** The biggest park in the country, and it's completely full
- **Wildlife or plant:** A Dall sheep on a ledge too small for it
- **Atmosphere:** Fast-moving cloud light
- **Silly moment:** One more mountain rises at the back. There's no space. It leans left. No. It leans right. No. The whole range shuffles over a little, grumbling. It sits down, and that lands the badge
- **Construction (stack):** One range slides up behind another like cards going into a full box, tighter each time. Held back until the end: the mill
- **Celebration kit:** Copper flakes, snow puffs, red shingles
- **Unlock message:** "Biggest park of them all. You are very small. Well done."
- **Park fact:** At more than 13 million acres, this is the largest national park in the United States.
- **Frame carving:** Dall sheep horn with two dwarf willow sprigs
- **Complexity:** Tier 3, complex (9.6 s)
- **Hidden hopper:** In a top-floor window of the mill
- **Review flag:** Ahtna, Eyak, Upper Tanana and Tlingit homelands; the copper was Ahtna before it was mined, so do not call it a discovery. Simplify the mill rather than tracing the real one. Its number of storeys is to check.

## Pacific Islands (3 parks)

### № 50 National Park of American Samoa

`american-samoa` · American Samoa · established as a national park 1988-10-31

- **Plate:** `AMERICAN / SAMOA` (class T2)
- **Primary motif:** A steep green ridge dropping into a lagoon, cut away at the waterline
- **Secondary motif:** A broad-leafed tree leaning in from the edge
- **Palette:** Sky `#DDE6B0` · Light `#FFF4DA` · Mid `#2FA39A` · Deep `#103B3F` · Pop `#E85D75`
- **Landscape language:** Two worlds, one on top of the other, meeting at a line of light
- **Wildlife or plant:** A Samoan flying fox (peʻa), with reef fish and coral
- **Atmosphere:** Warm rain with sun behind it
- **Silly moment:** Warm rain begins. The flying fox folds its wings around itself like an umbrella. Perfect. One drop goes down its neck. It opens one eye. Another drop. It shakes itself all over, from its feet to its ears, and that lands the badge. It folds up again
- **Construction (grow):** Leaves grow down from the top and the seabed grows up from the bottom, until they meet at the waterline and it goes tight like a string. Held back until the end: the reef
- **Celebration kit:** Hibiscus petals, tiny reef fish, warm raindrops
- **Unlock message:** "South of the equator, and worth every mile."
- **Park fact:** This is the only US national park south of the equator.
- **Frame carving:** Plain wood for now. Commission any carving from a Samoan artist
- **Complexity:** Tier 3, complex (9.6 s)
- **Hidden hopper:** On a coral head just below the waterline
- **Review flag:** **Samoan review before any artwork.** The land is leased from villages who live here (confirmed). No siapo, tatau or imitation patterns, no people, no "tropical paradise" wording. Plate exception: "National Park of" above, "American Samoa" below. Use the ʻokina-style mark in peʻa correctly. Wing-wrapping in rain is to check. Flying foxes are never spooky.

### № 29 Haleakalā

`haleakala` · Hawaiʻi · established as a national park 1961-07-01

- **Plate:** `HALEAKALĀ` (class M1)
- **Primary motif:** Rust-red cinder cones inside a huge summit valley
- **Secondary motif:** An ocean of cloud lying level with your feet
- **Palette:** Sky `#F08A55` · Light `#FFF0D6` · Mid `#9A5B6E` · Deep `#2A1B2E` · Pop `#F9D648`
- **Landscape language:** You drove up through the night to stand above the weather
- **Wildlife or plant:** The Haleakalā silversword (ʻāhinahina)
- **Atmosphere:** Before sunrise
- **Silly moment:** Five sleepy people in blankets all lean left to see better. Nothing yet. They all lean right. One yawns, and the yawn goes down the line. They all lean back upright together, and that lands the badge. The thunk is softer here
- **Construction (rise):** Cones rise slowly through a floor of cloud. The cloud closes round them and goes still. Everything is quiet. Held back until the end: the sun
- **Celebration kit:** Silver leaf blades, gold flecks, cloud puffs
- **Unlock message:** "You got up early. Worth every yawn."
- **Park fact:** The Haleakalā silversword can live for decades, flowers once, and then dies.
- **Frame carving:** Silversword rosette with two pūkiawe sprigs
- **Complexity:** Tier 2, standard (8.6 s)
- **Hidden hopper:** At the foot of the silversword
- **Review flag:** **The summit is sacred to Native Hawaiians** (confirmed), and people may be chanting at sunrise. The humour is only about being sleepy. The mountain and the sun are never characters; the old message broke this rule and has been replaced. Do not mention Māui. Nobody touches the silversword or leaves the railing. Hawaiian review before artwork.

### № 10 Hawaiʻi Volcanoes

`hawaii-volcanoes` · Hawaiʻi · established as a national park 1916-08-01

- **Plate:** `HAWAIʻI / VOLCANOES` (class T2)
- **Primary motif:** Black lava rock, folded into smooth ropes
- **Secondary motif:** A red ʻōhiʻa lehua blossom growing straight from a crack
- **Palette:** Sky `#55243A` · Light `#FFE3B0` · Mid `#6E5B62` · Deep `#1A1216` · Pop `#FF8A1C`
- **Landscape language:** The newest ground on Earth, already being inspected
- **Wildlife or plant:** A nēnē, the Hawaiian goose
- **Atmosphere:** Night
- **Silly moment:** A nēnē walks in across the old, cold rock. She stops. She looks at it with one eye, then the other. She taps it with one foot. She waits. She taps again, firmly. Approved. That lands the badge. She sits down
- **Construction (pour):** Dark rock pours in, folds over itself in slow ropes, and goes hard with a tick, tick, tick. Held back until the end: the glow
- **Celebration kit:** Ember sparks, red blossom threads, steam curls
- **Unlock message:** "The ground here is newer than you are."
- **Park fact:** Kīlauea and Mauna Loa, two of the world's most active volcanoes, are both in this park.
- **Frame carving:** ʻŌhiʻa lehua blossom with two ʻōhiʻa leaf sprigs
- **Complexity:** Tier 3, complex (9.6 s)
- **Hidden hopper:** On a cooled lava rope
- **Review flag:** **The volcano is the home of Pele in living Hawaiian belief:** never personify the lava, never show or name her in the art, and keep all humour with the goose. No ocean entry: recent eruptions have stayed at the summit (USGS, December 2026), so the first idea's lava reaching the sea has been removed. The glow is far from the bird. Taking rocks is wrong and is never a joke. Hawaiian review before artwork.

## Pacific Northwest (4 parks)

### № 05 Crater Lake

`crater-lake` · Oregon · established as a national park 1902-05-22

- **Plate:** `CRATER LAKE` (class L1)
- **Primary motif:** A vast round lake of deep, flat blue inside a ring of cliffs
- **Secondary motif:** Snow lying along the rim
- **Palette:** Sky `#D4E3E6` · Light `#F8F5EA` · Mid `#2457A6` · Deep `#10203F` · Pop `#E9A23B`
- **Landscape language:** A mountain that fell in on itself and filled up with the bluest water anyone has seen
- **Wildlife or plant:** Clark's nutcracker on a gnarled whitebark pine
- **Atmosphere:** Still winter morning
- **Silly moment:** The nutcracker drops a pine nut. It falls a very long way. Plip. A ring spreads. And spreads. And gets taller. The ring reaches the rim and lands the badge. The bird looks at its other pine nut
- **Construction (pour):** An empty stone bowl is set down with a thud. Blue pours up from the bottom until it reaches the brim, wobbles and holds. Held back until the end: the island
- **Celebration kit:** Blue drops, pine nuts, snow puffs
- **Unlock message:** "That blue is real. We asked."
- **Park fact:** This is the deepest lake in the United States, at more than 1,900 feet.
- **Frame carving:** Whitebark pine cone with two short needle tufts
- **Complexity:** Tier 1, simple (7.6 s)
- **Hidden hopper:** On the pine branch, behind the bird
- **Review flag:** Klamath homeland; the lake is sacred and part of a living account of its making. Never show or hint at a battle, spirits or monsters, and keep the joke with the bird. Whitebark pine is a threatened species.

### № 04 Mount Rainier

`mount-rainier` · Washington · established as a national park 1899-03-02

- **Plate:** `MOUNT RAINIER` (class L1)
- **Primary motif:** A steep meadow climbing toward the mountain
- **Secondary motif:** One lens-shaped cloud parked on the summit like a hat
- **Palette:** Sky `#F0B9C4` · Light `#FFF8EE` · Mid `#6FA06B` · Deep `#24383A` · Pop `#A27BCB`
- **Landscape language:** A volcano wearing glaciers, and a meadow that gets all the attention anyway
- **Wildlife or plant:** A hoary marmot, with lupine, paintbrush and pasqueflower
- **Atmosphere:** Rosy early summer
- **Silly moment:** The marmot stands tall and whistles. Every stem in the meadow ducks. The marmot sees everything ducking, decides that something must be wrong, and flops flat on its belly. That lands the badge
- **Construction (grow):** The meadow grows up in rows from the bottom, all green stems and tight buds. The mountain is lifted into place behind it. Held back until the end: the bloom
- **Celebration kit:** Lupine petals, paintbrush tips, glacier glints
- **Unlock message:** "The wildflowers stood up for you."
- **Park fact:** Mount Rainier is the most glaciated peak in the contiguous United States.
- **Frame carving:** Lupine spike with two palm-shaped lupine leaves
- **Complexity:** Tier 2, standard (8.6 s)
- **Hidden hopper:** On the tallest lupine
- **Review flag:** Marmots and wildflowers in the high meadows are confirmed. Nobody stands in the meadow, because trampling is a real problem here. Puyallup, Nisqually, Muckleshoot, Yakama and other tribes have ties to the mountain; its original name is under active discussion, so make no jokes about its name.

### № 32 North Cascades

`north-cascades` · Washington · established as a national park 1968-10-02

- **Plate:** `NORTH / CASCADES` (class T2)
- **Primary motif:** Jagged grey ridges, tooth behind tooth
- **Secondary motif:** A narrow lake of milky jade green at the bottom
- **Palette:** Sky `#7FB0AE` · Light `#EEF4EC` · Mid `#5F7F86` · Deep `#18302F` · Pop `#E0B33C`
- **Landscape language:** Mountains sharp enough to have been cut out with scissors
- **Wildlife or plant:** Two mountain goats, and alpine larch
- **Atmosphere:** Crisp autumn midday
- **Silly moment:** One goat stands on a pinnacle clearly built for one goat. A second goat looks at it from the next ridge. It thinks. It jumps. It lands, and so does the badge. Now there are two goats, eight feet, and no space at all. Neither will discuss it
- **Construction (carve):** A solid grey block is struck once for each peak, and sharp flakes fall away. Green water wells up in the gap. Held back until the end: the autumn gold
- **Celebration kit:** Gold larch needles, stone chips, jade drops
- **Unlock message:** "Sharp peaks. Sharper goats. Nice work."
- **Park fact:** More than 300 glaciers cling to these mountains.
- **Frame carving:** Larch cone with two soft needle tufts
- **Complexity:** Tier 2, standard (8.6 s)
- **Hidden hopper:** On the ledge just below the goats
- **Review flag:** Upper Skagit, Nlaka'pamux and other tribal and First Nations connections, to check. The glacier count is shrinking, so do not print a number without checking it. The goats stay sure-footed and never slip.

### № 22 Olympic

`olympic` · Washington · established as a national park 1938-06-29

- **Plate:** `OLYMPIC` (class S1)
- **Primary motif:** A bigleaf maple bent into an arch, hung with thick moss
- **Secondary motif:** Ferns piled up on every surface
- **Palette:** Sky `#A9B987` · Light `#F1F3DC` · Mid `#4E7F45` · Deep `#1B2D22` · Pop `#E3C23A`
- **Landscape language:** Three parks in one, if you're patient enough to look through the leaves
- **Wildlife or plant:** A banana slug, with sword fern
- **Atmosphere:** Dripping, green daylight
- **Silly moment:** The slug sets out across the log. We wait. It has moved the width of one finger. It stretches one feeler out toward the brass trim. It touches it. That lands the badge. The slug looks extremely proud
- **Construction (grow):** Moss creeps across a bare wooden shape and sprouts ferns as it goes. Everything begins to drip. Held back until the end: the coast
- **Celebration kit:** Fern curls, moss tufts, slow raindrops
- **Unlock message:** "Rainforest, coast, and snow. Pick three."
- **Park fact:** One park holds glacier-capped mountains, a temperate rainforest and wild Pacific coast.
- **Frame carving:** Bigleaf maple leaf with two sword fern sprigs
- **Complexity:** Tier 2, standard (8.6 s)
- **Hidden hopper:** Under a fern, lower left
- **Review flag:** Hoh, Quinault, Quileute, Makah, Lower Elwha Klallam and other tribes live here today; check with the park's list. No canoes, carving styles or legends, and nothing drawn from films set nearby. Slugs and mossy maples in the rainforest are confirmed.

## California (9 parks)

### № 40 Channel Islands

`channel-islands` · California · established as a national park 1980-03-05

- **Plate:** `CHANNEL / ISLANDS` (class T2)
- **Primary motif:** A steep sea cliff with folded green hills above blue water
- **Secondary motif:** Kelp beds showing as dark ribbons under the surface
- **Palette:** Sky `#F6E0A0` · Light `#FFF7E3` · Mid `#3C8DAA` · Deep `#1D3345` · Pop `#F0C419`
- **Landscape language:** A whole wild world the size of a day trip
- **Wildlife or plant:** An island fox, small as a house cat, and giant coreopsis
- **Atmosphere:** Bright spring morning
- **Silly moment:** The fox trots in, sees us, and hides behind a flower stalk about as wide as its tail. Everything else shows. A pause. The stalk leans, tips and falls over. That lands the badge. The fox does not move. It is still hiding
- **Construction (rise):** Islands rise out of the water one at a time and shake off the sea. Green runs over them. Held back until the end: the flowers
- **Celebration kit:** Yellow petals, kelp ribbons, sea spray
- **Unlock message:** "You did not see a fox. The fox insists."
- **Park fact:** The island fox lives on these islands and nowhere else, and is about the size of a house cat.
- **Frame carving:** Coreopsis bloom with two feathery leaf sprigs
- **Complexity:** Tier 2, standard (8.6 s)
- **Hidden hopper:** On a stalk at the far left
- **Review flag:** Foxes live on San Miguel, Santa Rosa and Santa Cruz but not Anacapa, so **leave out Anacapa's arch and lighthouse**; the first idea mixed them. Chumash homeland, to check; no plank canoes or rock art as decoration. Nobody feeds the fox.

### № 53 Death Valley

`death-valley` · California, Nevada · established as a national park 1994-10-31

- **Plate:** `DEATH VALLEY` (class L1)
- **Primary motif:** A dry lakebed cracked into thousands of small pale tiles
- **Secondary motif:** One dark stone at the end of a long scraped trail
- **Palette:** Sky `#C3DCE2` · Light `#FFF9EC` · Mid `#DDB27C` · Deep `#47301F` · Pop `#A97BD0`
- **Landscape language:** The emptiest floor in the world, and something is crossing it
- **Wildlife or plant:** Desert gold, in the carving and celebration only. Nothing grows on the lakebed
- **Atmosphere:** Blinding noon
- **Silly moment:** Cloud shadow passes and the stone slides forward an inch. The sun comes out. It stops dead. Shadow: it slides. Sun: it stops, looking like a stone. It creeps once more, touches the trim, and lands the badge
- **Construction (drift):** Mud tiles snap together one after another, back to front, until the floor locks solid with a click. Held back until the end: the trails
- **Celebration kit:** Gold petals, pale mud chips, violet glints
- **Unlock message:** "Lowest, hottest, driest. You brought water, right?"
- **Park fact:** Badwater Basin, 282 feet below sea level, is the lowest point in North America.
- **Frame carving:** Desert gold bloom with two creosote sprigs
- **Complexity:** Tier 1, simple (7.6 s)
- **Hidden hopper:** On top of the stone
- **Review flag:** The picture is Racetrack Playa only. The salt flats at Badwater are a different place, so **no salt**; the first idea mixed them. The stones really do move, pushed by thin ice and wind, confirmed. Nobody moves a stone or walks on wet mud. Timbisha Shoshone homeland.

### № 54 Joshua Tree

`joshua-tree` · California · established as a national park 1994-10-31

- **Plate:** `JOSHUA TREE` (class L1)
- **Primary motif:** Two Joshua trees with thick, crooked arms
- **Secondary motif:** Heaps of rounded granite boulders
- **Palette:** Sky `#F08F78` · Light `#FFEFD9` · Mid `#C98A5E` · Deep `#33283A` · Pop `#5FA777`
- **Landscape language:** Trees that look as if somebody just shouted "hands up"
- **Wildlife or plant:** The Joshua tree and its partner, the yucca moth
- **Atmosphere:** Dusty pink dusk
- **Silly moment:** Both trees hold a pose. It isn't right. They swap arms: left up, right down. Still not right. The small one tries both arms up. The big one slowly lowers one arm. Perfect. That lands the badge
- **Construction (stack):** Boulders drop, wobble and settle into heaps. Then two sprouts push up between them and throw out their arms, one at a time. Held back until the end: the blossom
- **Celebration kit:** Cream petals, tiny stars, granite chips
- **Unlock message:** "The trees were waving first."
- **Park fact:** Joshua trees depend on tiny yucca moths for pollination.
- **Frame carving:** Joshua tree blossom with two spiky leaf rosettes
- **Complexity:** Tier 1, simple (7.6 s)
- **Hidden hopper:** On the top boulder
- **Review flag:** The tree and moth depend on each other, to check. Climate change and fire threaten these trees, so no jokes about them vanishing. Nobody climbs or hangs anything on them. Serrano, Cahuilla, Chemehuevi and Mojave connections, to check.

### № 23 Kings Canyon

`kings-canyon` · California · established as a national park 1940-03-04

- **Plate:** `KINGS CANYON` (class L1)
- **Primary motif:** Sheer granite walls making a broad U
- **Secondary motif:** A cold green river over round stones
- **Palette:** Sky `#B9A9D0` · Light `#F6F1DF` · Mid `#7D8E7A` · Deep `#26302E` · Pop `#C8553D`
- **Landscape language:** One of the deepest canyons in the country, and it's so quiet you can hear a bird be polite
- **Wildlife or plant:** Two American dippers, small and grey, that bob as they stand
- **Atmosphere:** Deep morning shade
- **Silly moment:** One dipper bobs. The other bobs back. The first bobs again, to be polite. So does the second. Faster. Neither can stop first. They both freeze. One last bob lands the badge
- **Construction (carve):** A smooth block is scooped out in one long stroke, like ice cream. The river scratches in the last fine line. Held back until the end: the light
- **Celebration kit:** Granite flecks, cedar sprigs, river drops
- **Unlock message:** "Down here, even the echo is tall."
- **Park fact:** The General Grant Tree here is known as the Nation's Christmas Tree.
- **Frame carving:** Incense cedar cone with two flat cedar sprigs
- **Complexity:** Tier 2, standard (8.6 s)
- **Hidden hopper:** On a stone at the water's edge
- **Review flag:** **No sequoias in this picture.** They grow at Grant Grove, not on this canyon floor, so the first idea's sequoia trunk is now an incense cedar, confirmed. Dippers here are to check. Mono (Monache) and Yokuts connections, to check.

### № 11 Lassen Volcanic

`lassen-volcanic` · California · established as a national park 1916-08-09

- **Plate:** `LASSEN / VOLCANIC` (class T2)
- **Primary motif:** Ochre and cream mud pots, thick as porridge
- **Secondary motif:** A turquoise pool with rust-coloured edges
- **Palette:** Sky `#B4D2B2` · Light `#FBF4DC` · Mid `#D8A03D` · Deep `#3B2A20` · Pop `#4FA3A3`
- **Landscape language:** The ground is cooking, and it makes the noises to prove it
- **Wildlife or plant:** A sooty grouse at the edge of the firs
- **Atmosphere:** Cloudy, bright
- **Silly moment:** The big pot heaves. Blup. It heaves again and spits a fat blob straight at us, which sticks to the inside of the picture. We all look at it. It slides down, very slowly, and drops off the bottom. That lands the badge
- **Construction (drip):** Coloured mud drips down from the top edge. Each drip lands as a terrace, then a pool, then a pot that starts to simmer. Held back until the end: the volcano
- **Celebration kit:** Mud dots, steam curls, gold flecks
- **Unlock message:** "It bubbles. It burbles. You belong."
- **Park fact:** All four main types of volcano can be found in this one park.
- **Frame carving:** Fir cone with two mountain hemlock sprigs
- **Complexity:** Tier 2, standard (8.6 s)
- **Hidden hopper:** Safely on the boardwalk rail
- **Review flag:** Visitors have been badly burned here, so nobody is ever off the boardwalk and there are no jokes about hot mud touching anyone. No loose bubbles: mud stays attached to its pot until it splats. Atsugewi, Yana, Yahi and Maidu connections, to check.

### № 59 Pinnacles

`pinnacles` · California · established as a national park 2013-01-10

- **Plate:** `PINNACLES` (class M1)
- **Primary motif:** Rust-coloured rock spires, worn round at the top
- **Secondary motif:** A cave roofed with one giant jammed boulder
- **Palette:** Sky `#D8A393` · Light `#FFF5E1` · Mid `#B5653F` · Deep `#30261F` · Pop `#4A86A8`
- **Landscape language:** The biggest bird in North America has been sitting there the whole time
- **Wildlife or plant:** A California condor, with a scrub jay
- **Atmosphere:** Warm late day
- **Silly moment:** A jay lands on the condor's spire and shouts at it. The condor edges over. The jay hops closer and shouts again. The condor edges over again, to the very end. One last grumpy shuffle lands the badge. The jay has the whole spire
- **Construction (stack):** Boulders tumble in and stack into spires. One wedges across the gap at the bottom and makes the cave roof. Held back until the end: the wings
- **Celebration kit:** Dark feathers, rock chips, poppy petals
- **Unlock message:** "Nine and a half feet of wing says hello."
- **Park fact:** Endangered California condors, with wingspans near nine and a half feet, fly free here.
- **Frame carving:** Condor flight feather with two chamise sprigs
- **Complexity:** Tier 2, standard (8.6 s)
- **Hidden hopper:** Wedged between two boulders by the cave
- **Review flag:** Condors are critically endangered and many wear wing tags; decide with a reviewer whether to show one. No lead, shooting or vulture jokes. The wingspan needs checking against the park page. Chalone and Amah Mutsun connections, to check.

### № 33 Redwood

`redwood` · California · established as a national park 1968-10-02

- **Plate:** `REDWOOD` (class S1)
- **Primary motif:** Enormous red-brown trunks running straight off the top of the window
- **Secondary motif:** Bands of sea fog sliding between them
- **Palette:** Sky `#7E9488` · Light `#F0EFDD` · Mid `#8A4B36` · Deep `#202A22` · Pop `#D9A441`
- **Landscape language:** You can't see the top. Nobody can
- **Wildlife or plant:** A Roosevelt elk among sword ferns
- **Atmosphere:** Sea fog, no sun
- **Silly moment:** The elk looks at a trunk. It tilts its head up. And up. And up, until its antlers are touching its own back. It wobbles. It sits down, and that lands the badge. It is still looking up
- **Construction (rise):** Trunks shoot up through the bottom edge and keep going, straight out behind the top of the frame, which creaks. Fog slides in behind them. Held back until the end: the light
- **Celebration kit:** Tiny cones, fern tips, fog wisps
- **Unlock message:** "Look up. More. Keep going."
- **Park fact:** The tallest trees on Earth grow here, some more than 370 feet high.
- **Frame carving:** Redwood cone with two flat needle sprigs
- **Complexity:** Tier 1, simple (7.6 s)
- **Hidden hopper:** Low on the nearest trunk
- **Review flag:** Yurok and Tolowa homelands. No logging jokes and no stumps. Never name or map the tallest tree, whose location is protected.

### № 02 Sequoia

`sequoia` · California · established as a national park 1890-09-25

- **Plate:** `SEQUOIA` (class S1)
- **Primary motif:** The base of a single giant sequoia, cinnamon red
- **Secondary motif:** Ordinary full-grown pines beside it, looking like grass
- **Palette:** Sky `#E8B45E` · Light `#FFF6E0` · Mid `#B4532A` · Deep `#38231A` · Pop `#6F9A4E`
- **Landscape language:** One tree. It doesn't fit
- **Wildlife or plant:** A Douglas squirrel with a green cone
- **Atmosphere:** Golden afternoon
- **Silly moment:** A squirrel with a cone runs behind the trunk from the left. We wait for it to come out on the right. We wait. We wait. It appears at last, exhausted, and drops the cone. That lands the badge
- **Construction (carve):** Broad strips of bark are carved from the ground up. They keep arriving, long after the tree looks finished. Held back until the end: the rings
- **Celebration kit:** Bark curls, small cones, light motes
- **Unlock message:** "A few thousand years old and still showing up."
- **Park fact:** The General Sherman Tree is the largest living tree on Earth by volume.
- **Frame carving:** Sequoia cone with two scale-leaf sprigs
- **Complexity:** Tier 1, simple (7.6 s)
- **Hidden hopper:** In a fold of the bark
- **Review flag:** Mono (Monache), Yokuts and other tribal connections, to check. Wildfire has killed many giant sequoias, so no fire jokes. No drive-through or cut-tree images. The hiker stays off the roots.

### № 03 Yosemite

`yosemite` · California · established as a national park 1890-10-01

- **Plate:** `YOSEMITE` (class M1)
- **Primary motif:** A sheer granite cliff with a long pale streak down it
- **Secondary motif:** A rounded granite dome catching the last light
- **Palette:** Sky `#5F8FB8` · Light `#FFF4E2` · Mid `#9AA0A6` · Deep `#2A3140` · Pop `#E0A24A`
- **Landscape language:** The wall is ready. The water is running late
- **Wildlife or plant:** Mule deer in the meadow, with Pacific dogwood
- **Atmosphere:** Late summer into spring
- **Silly moment:** A hiker in a raincoat opens a large umbrella and stands beneath the dry cliff. Nothing. They hold out a hand. Nothing. They look at the deer. The deer looks back. They close the umbrella, and the click lands the badge
- **Construction (pour):** Granite slabs slide in from the sides like scenery and lock together. Meadow rolls out along the bottom. Held back until the end: the waterfall
- **Celebration kit:** Mist drops, dogwood petals, granite flecks
- **Unlock message:** "Granite, water, light. That is the whole trick."
- **Park fact:** Yosemite Falls drops 2,425 feet in three sections.
- **Frame carving:** Dogwood flower with two black oak leaves
- **Complexity:** Tier 2, standard (8.6 s)
- **Hidden hopper:** On a grass stem near the deer
- **Review flag:** Avoid the famous Ansel Adams and Tunnel View compositions. The falls really do dry up late in some years, to check. The hiker is far back from the base. Miwok (Ahwahneechee) homeland with a painful removal history: never call the valley untouched or discovered.

## Rockies & Great Basin (7 parks)

### № 55 Black Canyon of the Gunnison

`black-canyon-of-the-gunnison` · Colorado · established as a national park 1999-10-21

- **Plate:** `BLACK CANYON / OF THE GUNNISON` (class X2)
- **Primary motif:** Two black cliffs almost touching, with a thin slot of light between them
- **Secondary motif:** Pale pink rock veins running across the dark wall like lightning
- **Palette:** Sky `#C5D3D8` · Light `#F0E4CC` · Mid `#474B59` · Deep `#13151C` · Pop `#E8879C`
- **Landscape language:** Near-total darkness split by a bright vertical crack and a river spark below
- **Wildlife or plant:** Peregrine falcon on a ledge
- **Atmosphere:** One narrow sunbeam that crosses and leaves
- **Silly moment:** A sunbeam reaches a falcon, which spreads its wings to enjoy it. The beam leaves. The falcon shuffles after it, and its third step lands the badge
- **Construction (carve):** A dark slab is struck once and a crack runs from top to bottom. The pink veins are held back and glow at the end
- **Celebration kit:** Pink mineral chips, black stone flakes, light slivers
- **Unlock message:** "Deep, dark, narrow. You looked anyway."
- **Park fact:** The Painted Wall, at about 2,250 feet, is the tallest cliff in Colorado.
- **Frame carving:** Two crossed falcon feathers with juniper sprigs
- **Complexity:** Tier 2, standard (8.6 s)
- **Hidden hopper:** On the ledge, a pale outline in the shade
- **Review flag:** Ute homelands, to check. No exact sunlight minutes, and no falling jokes

### № 08 Glacier

`glacier` · Montana · established as a national park 1910-05-11

- **Plate:** `GLACIER` (class S1)
- **Primary motif:** A long blue lake with coloured pebbles in the shallows
- **Secondary motif:** The nose of a vintage-style red touring bus on a stone-walled road
- **Palette:** Sky `#A9D6DA` · Light `#F7F1DC` · Mid `#3F86A0` · Deep `#1C2E3D` · Pop `#DB5A40`
- **Landscape language:** Deep V of dark cliffs, lake stones growing larger toward the viewer
- **Wildlife or plant:** Mountain goat kid
- **Atmosphere:** Cold, still morning
- **Silly moment:** A goat kid sits, then lies down, in front of a red bus. The bus politely backs up, bumps the frame and lands the badge
- **Construction (freeze):** Cliffs lock into a V and frost turns the lake white. The colour is held back until the ice clears at the end
- **Celebration kit:** Painted pebbles, beargrass tufts, snowflakes
- **Unlock message:** "A goat blocked traffic in your honor."
- **Park fact:** Going-to-the-Sun Road crosses the Continental Divide at Logan Pass, 6,646 feet up.
- **Frame carving:** Beargrass bloom with two long-leaved sprigs
- **Complexity:** Tier 2, standard (8.6 s)
- **Hidden hopper:** On top of the stone wall
- **Review flag:** Bus must be an original design with no operator livery. Blackfeet, Salish and Kootenai homelands.

### № 18 Grand Teton

`grand-teton` · Wyoming · established as a national park 1929-02-26

- **Plate:** `GRAND TETON` (class L1)
- **Primary motif:** Three steep blue peaks rising straight from a flat sage plain, no foothills
- **Secondary motif:** A still pond covered in lily pads
- **Palette:** Sky `#EFA58E` · Light `#FFF0DA` · Mid `#7583B4` · Deep `#232C47` · Pop `#E0A530`
- **Landscape language:** Hard horizontal plain against hard vertical peaks
- **Wildlife or plant:** Bull moose with summer velvet antlers
- **Atmosphere:** Pink dawn
- **Silly moment:** A moose raises its head wearing a lily pad, and its antler lifts the crooked badge level without it noticing
- **Construction (unfold):** A flat card of sky, plain and pond slides in. The pond reflects peaks that are not there until they hinge up at the end
- **Celebration kit:** Lily pads, aspen leaves, pond drops
- **Unlock message:** "No foothills. No warning. Just Tetons."
- **Park fact:** The peaks rise abruptly, without foothills, because of a fault along their base.
- **Frame carving:** Aspen leaf cluster with two sage sprigs
- **Complexity:** Tier 2, standard (8.6 s)
- **Hidden hopper:** On a lily pad near the reeds

### № 49 Great Basin

`great-basin` · Nevada · established as a national park 1986-10-27

- **Plate:** `GREAT BASIN` (class M1)
- **Primary motif:** A twisted bristlecone pine under a star-crowded sky
- **Secondary motif:** Cave shield formations hidden under the tree's roots
- **Palette:** Sky `#2F3566` · Light `#F5E8C8` · Mid `#A8703F` · Deep `#17142B` · Pop `#EBC25A`
- **Landscape language:** Cross-section: night sky, high ridge and tree, marble cave beneath
- **Wildlife or plant:** Bristlecone pine
- **Atmosphere:** Milky Way and very thin cold air
- **Silly moment:** A shooting star passes. Much later the ancient tree slowly turns to look, and its weight swings the badge level
- **Construction (carve):** Dry wood is carved in twisting strokes from root to tip and the cave opens below. The Milky Way is held back until the end
- **Celebration kit:** Stars, wood curls, pale crystal chips
- **Unlock message:** "That tree is older than nearly everything."
- **Park fact:** Bristlecone pines in the Great Basin region can live for more than 4,000 years.
- **Frame carving:** Bristlecone cone with two short, dense needle sprigs
- **Complexity:** Tier 2, standard (8.6 s)
- **Hidden hopper:** On a bare branch, outlined by starlight
- **Review flag:** No stump, cutting or ring-counting jokes. No rock art. Western Shoshone, Goshute and Southern Paiute connections, to check

### № 58 Great Sand Dunes

`great-sand-dunes` · Colorado · established as a national park 2004-09-24

- **Plate:** `GREAT / SAND DUNES` (class T2)
- **Primary motif:** A sharp S-curved dune crest, half in light and half in shadow
- **Secondary motif:** A shallow creek pulsing in small waves across the base
- **Palette:** Sky `#F0DDB0` · Light `#FFF4DC` · Mid `#D1913F` · Deep `#46305A` · Pop `#5BA79C`
- **Landscape language:** One crest, gold on one side and violet on the other, with a low general mountain line behind
- **Wildlife or plant:** Ord's kangaroo rat, prairie sunflowers
- **Atmosphere:** Very early light
- **Silly moment:** A sledder slides a very short way and stops. The kangaroo rat clears half the picture in one leap, and its landing lands the badge
- **Construction (drift):** Wind sweeps sand in layered passes until one clean ridge line snaps into focus. The creek is held back and arrives in waves at the end
- **Celebration kit:** Sand sparkle, sunflower petals, creek ripples
- **Unlock message:** "There is sand in your shoes until spring."
- **Park fact:** These are the tallest sand dunes in North America, at roughly 740 feet.
- **Frame carving:** Prairie sunflower with two grass sprigs
- **Complexity:** Tier 2, standard (8.6 s)
- **Hidden hopper:** On a sunflower stem
- **Review flag:** Ute, Jicarilla Apache, Navajo and Pueblo connections, to check. A nearby peak is sacred to the Navajo: keep the mountains general and out of the joke
- **Date note:** Sources give 13 or 24 September 2004; the number is the same either way.

### № 09 Rocky Mountain

`rocky-mountain` · Colorado · established as a national park 1915-01-26

- **Plate:** `ROCKY / MOUNTAIN` (class T2)
- **Primary motif:** A high road winding above the treeline through alpine tundra
- **Secondary motif:** A thunderhead building into the arch
- **Palette:** Sky `#86A394` · Light `#F6EBCF` · Mid `#B78A3C` · Deep `#26323A` · Pop `#E0708F`
- **Landscape language:** Rolling tundra on top of the world; the peaks are eye level, not above
- **Wildlife or plant:** Pika with a mouthful of flowers
- **Atmosphere:** Grey-green light before a storm
- **Silly moment:** A pika adds a huge bouquet to its pile, one flower slides off, and putting it back with great care lands the badge
- **Construction (stack):** Layers stack by altitude: aspen, spruce, treeline, tundra, cloud. The road is held back and draws itself at the end
- **Celebration kit:** Tundra flowers, aspen leaves, raindrops
- **Unlock message:** "The air is thin and the pikas are busy."
- **Park fact:** Trail Ridge Road climbs to 12,183 feet, well above the treeline.
- **Frame carving:** Elk antlers with two aspen sprigs
- **Complexity:** Tier 1, simple (7.6 s)
- **Hidden hopper:** In the flower pile, on a stem

### № 01 Yellowstone

`yellowstone` · Wyoming, Montana, Idaho · established as a national park 1872-03-01

- **Plate:** `YELLOWSTONE` (class L1)
- **Primary motif:** A geyser erupting beside a rainbow-ringed hot spring
- **Secondary motif:** A bison in profile with a frosty beard
- **Palette:** Sky `#BFE0E2` · Light `#FFF3D6` · Mid `#E88B2E` · Deep `#2D2A32` · Pop `#1F9AA6`
- **Landscape language:** Steam-white ground, concentric colour rings, dark lodgepole line, no big mountains
- **Wildlife or plant:** American bison
- **Atmosphere:** Drifting steam and a sulphur-gold sunrise
- **Silly moment:** The geyser fails with a tiny puff; the bison sneezes, the badge jolts straight, and the geyser goes off properly
- **Construction (pour):** Rings of colour pour outward from the centre, orange to gold to teal, and the geyser lifts the picture into the frame
- **Celebration kit:** Steam rings, water beads, colour-ring ribbons
- **Unlock message:** "You're right on time. So was the geyser. Eventually."
- **Park fact:** Established in 1872, Yellowstone is widely regarded as the world's first national park.
- **Frame carving:** Pinecone with four pine sprigs
- **Complexity:** Tier 2, standard (8.6 s)
- **Hidden hopper:** On the rock at lower left

## Colorado Plateau (8 parks)

### № 34 Arches

`arches` · Utah · established as a national park 1971-11-12

- **Plate:** `ARCHES` (class S1)
- **Primary motif:** One thick red sandstone arch standing alone on bare rock
- **Secondary motif:** Snow-topped mountains, tiny, seen through the opening
- **Palette:** Sky `#4F97C2` · Light `#FFF0D8` · Mid `#D9683A` · Deep `#4A2018` · Pop `#F1C453`
- **Landscape language:** The most famous thing here is the part that's missing
- **Wildlife or plant:** A collared lizard doing push-ups on the slickrock
- **Atmosphere:** Late afternoon
- **Silly moment:** A small cloud tries to drift through the opening. It gets stuck, puffs up, waits, and squeezes. It pops out the other side, and the pop lands the badge. The lizard does one push-up
- **Construction (carve):** A solid red wall slides in and is rubbed away from the middle, grain by grain, until the hole breaks through. Held back until the end: the light
- **Celebration kit:** Red sand, cloud tufts, juniper berries
- **Unlock message:** "Somebody forgot to fill in the middle."
- **Park fact:** More than 2,000 natural stone arches have been recorded here, the densest collection anywhere.
- **Frame carving:** Juniper sprigs with berries around a small stone arch
- **Complexity:** Tier 1, simple (7.6 s)
- **Hidden hopper:** On the rock at the arch's left foot
- **Review flag:** Do not copy the license-plate view of Delicate Arch; draw an invented arch. Nobody stands on or under it. Ute, Paiute and other tribal connections, to check; no rock art.

### № 17 Bryce Canyon

`bryce-canyon` · Utah · established as a national park 1928-02-25

- **Plate:** `BRYCE CANYON` (class L1)
- **Primary motif:** Close-packed rows of orange hoodoos in a natural amphitheatre
- **Secondary motif:** Fresh snow balanced on every cap and ledge
- **Palette:** Sky `#E8C3CB` · Light `#FFF3E2` · Mid `#E9803F` · Deep `#4F2530` · Pop `#7C9BC4`
- **Landscape language:** A whole basin of orange stone candles with snow on every tip
- **Wildlife or plant:** A pygmy nuthatch, round and tiny, with ponderosa pine at the rim
- **Atmosphere:** Winter sunrise
- **Silly moment:** The nuthatch lands on a snowy cap. The snow slides off onto the next ledge, which slides onto the next, and the next, all the way down the basin. A long pause. One last tiny plop lands the badge. The nuthatch leaves
- **Construction (drip):** Wet orange clay drips upward into spires, each finished with a tap that sets its cap. Snow sifts down and settles on every one. The rock is still in cold shade. Held back until the end: the sunrise glow
- **Celebration kit:** Snow puffs, pine needles, orange clay crumbs
- **Unlock message:** "Orange rock, white snow, perfect timing."
- **Park fact:** Bryce Canyon has the largest concentration of hoodoos on Earth.
- **Frame carving:** Ponderosa cone with two long-needled sprigs
- **Complexity:** Tier 2, standard (8.6 s)
- **Hidden hopper:** On the pine branch, upper left
- **Review flag:** **The hoodoos stay rocks.** Paiute tradition holds that they are the Legend People, turned to stone by Coyote. No faces, no crowd or people jokes, no movement by the spires, and do not retell the story. Our first idea broke this rule and has been replaced. The pygmy nuthatch in winter is to check.

### № 31 Canyonlands

`canyonlands` · Utah · established as a national park 1964-09-12

- **Plate:** `CANYONLANDS` (class L1)
- **Primary motif:** Canyon inside canyon, cut in broad red and white steps
- **Secondary motif:** The place at the very bottom where two rivers meet
- **Palette:** Sky `#8A78B0` · Light `#FFF3DF` · Mid `#B4552F` · Deep `#3B1E22` · Pop `#3D9A90`
- **Landscape language:** A landscape you read downward, one giant step at a time
- **Wildlife or plant:** A desert bighorn ram
- **Atmosphere:** Evening
- **Silly moment:** The ram hops down a ledge. And another. And seven more. It reaches the bottom and lowers its head to drink. There is no water. It takes one more hop to a dry stone and sits, and that lands the badge. It looks at all the steps back up
- **Construction (carve):** Each level is cut in turn, deeper every time, and the pieces lift away like the layers of a paper map. Held back until the end: the rivers
- **Celebration kit:** Strips of map contour, sandstone chips, river ribbons
- **Unlock message:** "A map that goes down instead of across."
- **Park fact:** The Colorado and Green rivers meet in the heart of this park.
- **Frame carving:** Ram's horn curl with two saltbush sprigs
- **Complexity:** Tier 2, standard (8.6 s)
- **Hidden hopper:** On the rim, lower left corner
- **Review flag:** The rivers rise calmly; no flood and no animal in danger. Ute, Navajo, Hopi and other tribal connections, to check; no rock art and no granaries.

### № 35 Capitol Reef

`capitol-reef` · Utah · established as a national park 1971-12-18

- **Plate:** `CAPITOL REEF` (class L1)
- **Primary motif:** A huge fold of striped rock running corner to corner
- **Secondary motif:** A small pioneer orchard in green rows at its foot
- **Palette:** Sky `#D6E2B4` · Light `#FFF5E2` · Mid `#C97B4A` · Deep `#43261F` · Pop `#D8506B`
- **Landscape language:** The ground wrinkled once, and never smoothed out again
- **Wildlife or plant:** Cherry trees and one Fremont cottonwood
- **Atmosphere:** Warm midday
- **Silly moment:** A cherry drops from off the top edge. It rolls down the fold, bouncing on every stripe: tink, tink, tink, tink. It rolls to a stop on the pie's edge. It thinks. It falls in, and the plop lands the badge
- **Construction (unfold):** Flat striped cloth is pushed from one side until it buckles, and the buckle turns to stone. Held back until the end: the orchard
- **Celebration kit:** Petals, cherries, striped ribbons
- **Unlock message:** "The Earth wrinkled. Someone planted cherries."
- **Park fact:** The Waterpocket Fold, a wrinkle in the Earth's crust, runs for nearly 100 miles.
- **Frame carving:** Cherry pair with two leafy orchard sprigs
- **Complexity:** Tier 2, standard (8.6 s)
- **Hidden hopper:** On a cherry stem in the orchard
- **Review flag:** Fremont petroglyphs are here: never reproduce or imitate them. The orchards and the fruit pies are confirmed. The orchards were planted by Mormon settlers on land with a much longer Native history, so avoid calling it empty or first settled.

### № 14 Grand Canyon

`grand-canyon` · Arizona · established as a national park 1919-02-26

- **Plate:** `GRAND CANYON` (class L1)
- **Primary motif:** Rim behind rim behind rim, fading from red to violet
- **Secondary motif:** A hair-thin river, far below
- **Palette:** Sky `#F2A877` · Light `#FFEFD8` · Mid `#B8503C` · Deep `#3A1F2B` · Pop `#4C86AE`
- **Landscape language:** You think you've seen the bottom. You haven't
- **Wildlife or plant:** A common raven
- **Atmosphere:** Sunset
- **Silly moment:** The raven nudges a pebble over the edge. It leans out to listen. Nothing. It leans further. Nothing. It gives up and turns away. Far below: clack. That tiny sound lands the badge
- **Construction (carve):** A flat plain is sliced open one layer at a time to a slow, low drumbeat, and each cut shows an older colour. Haze fills the lower half. Held back until the end: the depth
- **Celebration kit:** Strips of coloured rock, dark feathers, gold dust
- **Unlock message:** "It is bigger than that. Yes, still bigger."
- **Park fact:** The canyon follows the Colorado River for 277 miles and reaches about a mile deep.
- **Frame carving:** Two raven feathers crossed over a juniper sprig
- **Complexity:** Tier 3, complex (9.6 s)
- **Hidden hopper:** On the juniper, listening too
- **Review flag:** Homeland of the Havasupai and ten other associated tribes, to check with the park's list; never say the canyon was discovered. Only the raven drops anything. Visitors must never throw objects, so no people in this scene. No falling jokes.

### № 07 Mesa Verde

`mesa-verde` · Colorado · established as a national park 1906-06-29

- **Plate:** `MESA VERDE` (class M1)
- **Primary motif:** A broad sandstone alcove sheltering walls and square towers, seen from across the canyon
- **Secondary motif:** Pinyon and juniper along the mesa top
- **Palette:** Sky `#D9BC8A` · Light `#FBF1DA` · Mid `#A9714B` · Deep `#35241F` · Pop `#6E8F5E`
- **Landscape language:** A town built with great skill, resting under a curve of stone
- **Wildlife or plant:** A wild turkey, up on the mesa
- **Atmosphere:** Last light of day
- **Silly moment:** Up on the mesa top, the turkey struts along the rim with tremendous importance. It meets a pinecone. It stops, considers, and walks all the way around it. Quiet mode: the badge settles level on its own, softly
- **Construction (stack):** Shaped stones are laid course by course, slowly and with care. No slapstick, no dust, no bounces. Held back until the end: the evening light
- **Celebration kit:** Juniper berries, pinyon needles, light motes (half the usual number)
- **Unlock message:** "Many hands built this. Walk gently."
- **Park fact:** The park protects nearly 600 cliff dwellings built by Ancestral Pueblo people.
- **Frame carving:** Pinyon cone with two pinyon sprigs
- **Complexity:** Tier 2, standard (8.6 s)
- **Hidden hopper:** On a pinyon branch on the mesa top, never near the dwellings
- **Review flag:** **Quiet mode, and Pueblo review before any artwork.** Built by Ancestral Pueblo people whose descendants are living communities. No figures, kivas, pottery patterns or rock art. Never use "abandoned", "vanished" or "ruins". The humour never touches the dwellings.

### № 30 Petrified Forest

`petrified-forest` · Arizona · established as a national park 1962-12-09

- **Plate:** `PETRIFIED / FOREST` (class T2)
- **Primary motif:** The round cut end of a huge stone log
- **Secondary motif:** Low badlands striped in lavender, grey and white
- **Palette:** Sky `#C98FA6` · Light `#FFF4E6` · Mid `#8C6BA0` · Deep `#38253F` · Pop `#E0A82E`
- **Landscape language:** A log that turned into a jewel and didn't tell anyone
- **Wildlife or plant:** A long Triassic reptile, shown only as a shadow
- **Atmosphere:** Clear, dry morning
- **Silly moment:** Everything is still. The log's shadow grows four short legs and a tail and walks off to the right. It stops. It walks back, folds its legs in, and lies down. That lands the badge. The log never moved
- **Construction (freeze):** A brown wooden log rolls in and settles. It hardens from the bark inward with a chime for every ring, and turns plain grey. Held back until the end: the colour
- **Celebration kit:** Quartz shards, amber chips, lavender dust
- **Unlock message:** "These trees are rocks now. Take only the badge."
- **Park fact:** The colourful logs here are trees that lived more than 200 million years ago, now mostly quartz.
- **Frame carving:** Cross-section of a log with two ancient fern sprigs
- **Complexity:** Tier 2, standard (8.6 s)
- **Hidden hopper:** In the pale grass by the log
- **Review flag:** Taking petrified wood is illegal, so nothing in the scene picks up or pockets a piece. Hopi, Zuni and Navajo connections, to check; no rock art. The reptile's shape needs a fossil reference.

### № 15 Zion

`zion` · Utah · established as a national park 1919-11-19

- **Plate:** `ZION` (class S1)
- **Primary motif:** Two towering red walls curving over a green river
- **Secondary motif:** Water seeping straight out of the rock
- **Palette:** Sky `#8FD0D3` · Light `#FFF1DC` · Mid `#C7583B` · Deep `#40211E` · Pop `#4F9D69`
- **Landscape language:** A canyon so deep that the trail is the river
- **Wildlife or plant:** Golden columbine and maidenhair fern growing on the wall
- **Atmosphere:** Cool canyon shade
- **Silly moment:** A drip lands on the hiker's hat. They step left. A drip lands on the hat. They step right. Drip. They look up, sigh, and sit down on a boulder, which lands the badge. Drip
- **Construction (drip):** Red walls drip down like wax from the top and set. Water collects below and starts to run. Held back until the end: the hanging gardens
- **Celebration kit:** Columbine petals, drops, red dust
- **Unlock message:** "The river is the trail. Bring dry socks."
- **Park fact:** In the Narrows, canyon walls rise about 1,000 feet above a river that serves as the trail.
- **Frame carving:** Columbine bloom with two fern sprigs
- **Complexity:** Tier 2, standard (8.6 s)
- **Hidden hopper:** On a fern at the edge of the river
- **Review flag:** Flash floods kill people here: the water stays calm and shallow, and there are no jokes about being swept away. The first idea did that and has been replaced. Southern Paiute homeland. The hiker is tiny, faceless and sensibly dressed.

## Desert Southwest (6 parks)

### № 26 Big Bend

`big-bend` · Texas · established as a national park 1944-06-12

- **Plate:** `BIG BEND` (class S1)
- **Primary motif:** A dry riverbed sweeping in one enormous U between limestone walls
- **Secondary motif:** Blocky dark mountains along the horizon
- **Palette:** Sky `#4B4A86` · Light `#F9EBCF` · Mid `#B9774A` · Deep `#1F2036` · Pop `#E8553F`
- **Landscape language:** A river that changed its mind and took a whole canyon with it
- **Wildlife or plant:** A greater roadrunner, with ocotillo in red bloom
- **Atmosphere:** Red dusk
- **Silly moment:** A roadrunner streaks round the whole bend, trailing dust. It skids to a stop at the front, and that lands the badge. It lifts its crest, very pleased. Then its own dust catches up and rolls right over it. When it clears, the bird is entirely beige
- **Construction (carve):** One bold curved line is drawn through desert floor, and canyon walls are cut down to follow it. Held back until the end: the river
- **Celebration kit:** Ocotillo blooms, dust puffs, small stars
- **Unlock message:** "The river turned. So did your whole week."
- **Park fact:** Big Bend has some of the darkest night skies of any national park in the lower 48 states.
- **Frame carving:** Ocotillo flower spray with two thorny stems
- **Complexity:** Tier 2, standard (8.6 s)
- **Hidden hopper:** On an ocotillo tip
- **Review flag:** **A real bird, never a cartoon one:** no speed lines, no sound effects, no coyote. The river is an international border, so no walls, patrols or crossing jokes. Jumano, Mescalero Apache, Chisos and Comanche connections, to check.

### № 19 Carlsbad Caverns

`carlsbad-caverns` · New Mexico · established as a national park 1930-05-14

- **Plate:** `CARLSBAD / CAVERNS` (class T2)
- **Primary motif:** The cave mouth at dusk with a great spiral of bats rising out of it
- **Secondary motif:** Stalagmites and columns in the dark beneath
- **Palette:** Sky `#E0784F` · Light `#F7E7C6` · Mid `#A67C52` · Deep `#191320` · Pop `#6C5BA7`
- **Landscape language:** The sky empties itself out of a hole in the ground
- **Wildlife or plant:** Brazilian free-tailed bats
- **Atmosphere:** Sunset above, dark below
- **Silly moment:** The bats form a perfect spiral, all turning the same way. One turns the other way. It dodges, dodges, dodges. It stops in mid-air and looks around. It swings about and drops into line, and that lands the badge
- **Construction (drip):** Drips land in darkness, and each one raises a column with a deep note. The last drip opens the roof and lets in the dusk. Held back until the end: the gold
- **Celebration kit:** Bat shapes, gold drips, mineral glints
- **Unlock message:** "Mind your head. Mind the bats."
- **Park fact:** The Big Room is the largest single cave chamber by volume in North America.
- **Frame carving:** Two bat wings folded around a small stalactite, with two agave sprigs
- **Complexity:** Tier 3, complex (9.6 s)
- **Hidden hopper:** On top of a small stalagmite
- **Review flag:** Bats are never spooky, bloody or Halloween-like. They leave in the warm months only, to check. The bat colony's size varies widely by source, so print no number. Mescalero Apache, Zuni and other connections, to check.

### № 64 Chiricahua

`chiricahua` · Arizona · established as a national park 2026-10-20

- **Plate:** `CHIRICAHUA` (class M1)
- **Primary motif:** Slim columns of grey-gold rock, many with a boulder balanced on top
- **Secondary motif:** Dark storm cloud with sunlight coming in beneath it
- **Palette:** Sky `#EDC65A` · Light `#FFF7E0` · Mid `#8E9B6B` · Deep `#34302B` · Pop `#DE5F62`
- **Landscape language:** A forest of stone, balanced by someone very patient
- **Wildlife or plant:** A white-nosed coati, and an elegant trogon
- **Atmosphere:** After a summer storm
- **Silly moment:** A coati strolls along the column tops with its tail straight up. Behind it, every balanced rock starts to rock. It stops. It turns to look. They all stop. The smallest one settles last, and that lands the badge
- **Construction (stack):** Stones hop on top of one another, each stack wobbling until it finds its balance. Oaks fill in between. Held back until the end: the trogon
- **Celebration kit:** Lichen flakes, bright feathers, storm drops
- **Unlock message:** "Every rock held still for you. Barely."
- **Park fact:** Redesignated on October 20, 2026, Chiricahua is the 64th US national park.
- **Frame carving:** Balanced-rock column with two Arizona oak sprigs
- **Complexity:** Tier 2, standard (8.6 s)
- **Hidden hopper:** Beneath the smallest balanced rock
- **Review flag:** Chiricahua Apache homeland, taken by force: no Apache figures, dress, names or symbols, no forts, and no Old West. The rocks stay rocks. Nobody touches or pushes a column. Became the 64th park on October 20, 2026; recheck the plate name before printing.

### № 36 Guadalupe Mountains

`guadalupe-mountains` · Texas · established as a national park 1972-09-30

- **Plate:** `GUADALUPE / MOUNTAINS` (class T2)
- **Primary motif:** A sheer pale limestone cliff, blunt as the bow of a ship
- **Secondary motif:** Faint shells and sponges hidden in its layers
- **Palette:** Sky `#F1CDA6` · Light `#FFF6E4` · Mid `#C2A878` · Deep `#3A3330` · Pop `#E55F48`
- **Landscape language:** You're standing on the floor of a sea that left a very long time ago
- **Wildlife or plant:** Bigtooth maple in autumn
- **Atmosphere:** Windy, pale gold
- **Silly moment:** The wind takes a hiker's hat. It sails up, goes once around the whole cliff, and comes back. The hiker holds out both hands. It drops onto their head backward, and that lands the badge. The hiker decides it's fine
- **Construction (rise):** A reef builds up underwater in corals and sponges. The sea drains out of the window with a gurgle and leaves the reef standing as a mountain. Held back until the end: the red maples
- **Celebration kit:** Maple leaves, fossil spirals, streaks of sand
- **Unlock message:** "You climbed a reef. The sea left early."
- **Park fact:** These mountains are part of a fossil reef formed in a sea more than 260 million years ago.
- **Frame carving:** Maple leaf with a small fossil spiral and two maple sprigs
- **Complexity:** Tier 1, simple (7.6 s)
- **Hidden hopper:** Tucked inside a fossil spiral
- **Review flag:** Mescalero Apache (Nde) homeland with a history of violent removal; no Apache or stagecoach imagery. The salt flats nearby were the cause of a war, so leave them out. No standing at the cliff edge.
- **Date note:** Uses the 1972 establishment, not the 1966 authorization.

### № 52 Saguaro

`saguaro` · Arizona · established as a national park 1994-10-14

- **Plate:** `SAGUARO` (class S1)
- **Primary motif:** One tall saguaro, plain as a post
- **Secondary motif:** A rolling cactus forest in dark layers behind it
- **Palette:** Sky `#D9587A` · Light `#FFF0CF` · Mid `#5E8C4A` · Deep `#2C2333` · Pop `#F5A83C`
- **Landscape language:** A giant that takes its time over everything
- **Wildlife or plant:** A Gila woodpecker, with prickly pear
- **Atmosphere:** Hot magenta sunset
- **Silly moment:** A woodpecker pops out of the upper hole, looks left, looks right, frowns and ducks back in. A pause. It pops out of the lower hole, correctly this time, and that lands the badge
- **Construction (grow):** A thumb-sized sprout appears and climbs, rib by rib, to the top. Desert fills in around its foot. Held back until the end: the arms
- **Celebration kit:** White blossoms, sunset ribbons, gold spines like stars
- **Unlock message:** "Arms take 50 years. You were just in time."
- **Park fact:** A saguaro may take 50 to 75 years or longer to grow its first arm.
- **Frame carving:** Saguaro blossom with two prickly pear pads
- **Complexity:** Tier 1, simple (7.6 s)
- **Hidden hopper:** On a prickly pear, lower right
- **Review flag:** Saguaros are honored as relatives by the Tohono Oʼodham, so the joke stays with the bird and the cactus never gets a face or a personality. No waving, no cowboy hats. The age of the first arm is to check.

### № 62 White Sands

`white-sands` · New Mexico · established as a national park 2019-12-20

- **Plate:** `WHITE SANDS` (class L1)
- **Primary motif:** Smooth white dunes with violet shadows
- **Secondary motif:** A single soaptree yucca on a tall pedestal of sand
- **Palette:** Sky `#BFA6DC` · Light `#FFFDF6` · Mid `#DCD3E6` · Deep `#3D3557` · Pop `#F2A65A`
- **Landscape language:** The quietest picture in the whole collection
- **Wildlife or plant:** A bleached earless lizard, white on white
- **Atmosphere:** Lilac dusk
- **Silly moment:** Nothing moves for a long time. The empty dune blinks. That blink is enough. It lands the badge. The lizard, now noticed, shuts its eye again
- **Construction (drift):** The window starts completely blank. Violet shadow drifts in from one side and turns the blankness into dunes. Held back until the end: the moon
- **Celebration kit:** White grains, lilac ribbons, moon flecks
- **Unlock message:** "Not snow. Don't put it in your drink."
- **Park fact:** This is the world's largest gypsum dunefield, about 275 square miles.
- **Frame carving:** Soaptree yucca bloom with two spiky leaf sprays
- **Complexity:** Tier 1, simple (7.6 s)
- **Hidden hopper:** White on white. The hardest one in the set
- **Review flag:** The lightest touch causes the usual heavy landing, and that contrast is the joke, so do not soften the thunk. Mescalero Apache and Pueblo connections, to check. Fossil human footprints found here are important: never use them as decoration. A missile range surrounds the park; leave it out.

## Plains & Great Lakes (8 parks)

### № 38 Badlands

`badlands` · South Dakota · established as a national park 1978-11-10

- **Plate:** `BADLANDS` (class M1)
- **Primary motif:** Sharp banded buttes in rose, cream and grey
- **Secondary motif:** Prairie dog burrows in a neat row
- **Palette:** Sky `#8E6F97` · Light `#FBEAD0` · Mid `#D48A78` · Deep `#39233A` · Pop `#D3B23C`
- **Landscape language:** Eroded spires dropping straight into flat prairie grass
- **Wildlife or plant:** Black-tailed prairie dogs, black-footed ferret, prairie grass
- **Atmosphere:** Plum dusk with one low band of gold
- **Silly moment:** Prairie dogs pop up one after another; the fifth head is a ferret. Everyone drops at once and the jolt lands the badge
- **Construction (carve):** Rain-lines scrape a plain block into blank spires. The stripes are held back and slide across at the end
- **Celebration kit:** Striped paper strips, grass seed, gold flecks
- **Unlock message:** "Badly named. Very good lands."
- **Park fact:** Endangered black-footed ferrets live wild on the prairie here.
- **Frame carving:** Prairie coneflower with two grass seed heads
- **Complexity:** Tier 2, standard (8.6 s)
- **Hidden hopper:** Beside the last burrow
- **Review flag:** Lakota homeland. The South Unit is Oglala Lakota land with sacred sites: never show or mention Stronghold Table. Use North Unit scenery only. Never show a chase

### № 56 Cuyahoga Valley

`cuyahoga-valley` · Ohio · established as a national park 2000-10-11

- **Plate:** `CUYAHOGA / VALLEY` (class T2)
- **Primary motif:** Rolling farm and forest hills laid out like a quilt
- **Secondary motif:** A red covered bridge
- **Palette:** Sky `#BFD8AE` · Light `#FBF5DE` · Mid `#5F9355` · Deep `#2C3527` · Pop `#DB5A3A`
- **Landscape language:** A gentle green valley that got a second chance and used it
- **Wildlife or plant:** A great blue heron carrying nest-building supplies
- **Atmosphere:** Low, soft morning
- **Silly moment:** A heron walks up to the bridge with a stick far wider than the opening. Clack. It steps back and tries again. Clack. It thinks for a long moment, then turns its head sideways. The stick slides through with a click, and that lands the badge
- **Construction (stitch):** Hills arrive as cloth patches and are drawn together with running stitches, camp-patch style. Held back until the end: the river
- **Celebration kit:** Maple leaves, cloth scraps, blue thread
- **Unlock message:** "The river came back. So did the herons."
- **Park fact:** The Towpath Trail here follows the historic route of the Ohio & Erie Canal.
- **Frame carving:** Buckeye leaf with two maple sprigs
- **Complexity:** Tier 2, standard (8.6 s)
- **Hidden hopper:** On the roof of the bridge
- **Review flag:** The joke names a recovery from serious pollution, so no burning-river jokes. Herons building with sticks are confirmed. Sewing here is plain running stitch and never imitates Native beadwork. The river's name and tribal connections are to check.

### № 60 Gateway Arch

`gateway-arch` · Missouri · established as a national park 2018-02-22

- **Plate:** `GATEWAY ARCH` (class L1)
- **Primary motif:** The stainless steel arch, seen from near its foot
- **Secondary motif:** A towboat on the wide brown river
- **Palette:** Sky `#F2A79B` · Light `#FFF7EC` · Mid `#9FB1BF` · Deep `#26344A` · Pop `#E8596C`
- **Landscape language:** The only park whose landmark had to be measured this carefully
- **Wildlife or plant:** A Mississippi kite on the wind
- **Atmosphere:** Sunset
- **Silly moment:** The two halves reach the top and miss each other by an inch. They stop. The left one shuffles right. The right one shuffles left. They miss again. Both hold very still. One small nudge. Click. That lands the badge
- **Construction (rise):** Steel triangles stack up from both feet at once, each one clicking on to the last, and climb toward the middle. Held back until the end: the shine
- **Celebration kit:** Steel glints, river ripples, small gold window squares
- **Unlock message:** "Two halves, one perfect meeting. Nicely timed."
- **Park fact:** At 630 feet, the Gateway Arch is the tallest human-made monument in the United States.
- **Frame carving:** Plain keystone triangle with two sycamore leaves
- **Complexity:** Tier 2, standard (8.6 s)
- **Hidden hopper:** In a window at the very top
- **Review flag:** No wagons, settlers or explorers, and no "gateway to the west" wording. The arch marks an expansion that took Native land, and Dred and Harriet Scott sued for their freedom in the courthouse here. Leave the courthouse out of the picture and tell that history in the park fact. Osage and other connections, to check. The top section was in reality fitted by jacking the legs apart, to check.

### № 61 Indiana Dunes

`indiana-dunes` · Indiana · established as a national park 2019-02-15

- **Plate:** `INDIANA DUNES` (class L1)
- **Primary motif:** A tall dune stepping down to a huge blue lake
- **Secondary motif:** Marram grass combed sideways by the wind
- **Palette:** Sky `#FBE3AE` · Light `#FFF6DC` · Mid `#E3B56A` · Deep `#2F4250` · Pop `#5DA5B8`
- **Landscape language:** You came for a lake and found a sea
- **Wildlife or plant:** Two sandhill cranes
- **Atmosphere:** Buttery late summer
- **Silly moment:** One crane leaps, wings out, and dances. The other stares. The first stops, embarrassed. Now the second one starts. The first starts again. The second stops. A pause. They both jump at once, and that lands the badge
- **Construction (drift):** Waves wash in from the left. Each leaves something behind: a strip of wet sand, then dry sand, then grass, then the whole dune. Held back until the end: the city
- **Celebration kit:** Grass blades, coloured beach dots, lake sparkle
- **Unlock message:** "An ocean without the salt."
- **Park fact:** The park runs along about 15 miles of Lake Michigan's southern shore.
- **Frame carving:** Crane feather with two marram grass sprigs
- **Complexity:** Tier 1, simple (7.6 s)
- **Hidden hopper:** On a blade of marram grass
- **Review flag:** The cranes' stop here is confirmed; when they dance, and whether the city shows from the dunes, are to check. Miami and Potawatomi homeland. The steelworks on both sides are part of the view: leave them out rather than prettify them.

### № 24 Isle Royale

`isle-royale` · Michigan · established as a national park 1940-04-03

- **Plate:** `ISLE ROYALE` (class M1)
- **Primary motif:** A long dark island of parallel ridges in cold water
- **Secondary motif:** A white lighthouse on a low rock
- **Palette:** Sky `#8AA0A3` · Light `#EFF3E9` · Mid `#3F6B5C` · Deep `#162A2E` · Pop `#E9B44C`
- **Landscape language:** The island only lets you see it a little at a time
- **Wildlife or plant:** Moose, and a distant wolf
- **Atmosphere:** Heavy fog
- **Silly moment:** The fog parts. A moose is swimming, far away. Fog. It parts. The moose is halfway here. Fog. It parts. The moose is right in front of us, dripping, chewing a water plant. It puts one hoof on the shore, and that lands the badge
- **Construction (rise):** Fog rolls in and out like breath on glass. Each time it draws back there's a little more: water, a rock, the lighthouse, a line of spruce. Held back until the end: the island
- **Celebration kit:** Fog wisps, spruce tips, green stone chips
- **Unlock message:** "Hard to reach. Harder to leave."
- **Park fact:** Scientists have studied the wolves and moose on this island since 1958.
- **Frame carving:** Moose antler with two spruce sprigs
- **Complexity:** Tier 2, standard (8.6 s)
- **Hidden hopper:** On the rock below the lighthouse
- **Review flag:** Wolves have recovered while moose numbers have fallen sharply (2026 survey), so keep them far apart, print no population figures and make no hunting jokes. Ojibwe homeland, known as Minong, to check. No collecting of greenstones.

### № 39 Theodore Roosevelt

`theodore-roosevelt` · North Dakota · established as a national park 1978-11-10

- **Plate:** `THEODORE / ROOSEVELT` (class T2)
- **Primary motif:** A long grassy ridge with a herd of wild horses pouring over it
- **Secondary motif:** A bend of the Little Missouri River lined with cottonwoods
- **Palette:** Sky `#E8B65C` · Light `#FFF1D0` · Mid `#8C8A4A` · Deep `#3A2A24` · Pop `#5B93B5`
- **Landscape language:** Olive and tan badlands with a cottonwood river; softer than Badlands
- **Wildlife or plant:** Wild horses, one foal, cottonwood
- **Atmosphere:** Wind moving through long grass in waves
- **Silly moment:** A foal gallops in, tangles its own legs, sits down hard and starts eating as if that was the plan. The rumble of the herd shakes the badge level
- **Construction (drift):** Wind combs the grass sideways and the hills roll into place behind it. The herd is held back and crests the ridge at the end
- **Celebration kit:** Grass seed heads, cottonwood fluff, hoof dust
- **Unlock message:** "Wide open. Take a deep breath."
- **Park fact:** Roosevelt ranched in these badlands in the 1880s, and it shaped his view of conservation.
- **Frame carving:** Cottonwood leaf cluster with two grass sprigs
- **Complexity:** Tier 2, standard (8.6 s)
- **Hidden hopper:** On a tall grass stem near the foal
- **Review flag:** No portrait or caricature of Roosevelt. Horses live only in the South Unit, so use South Unit scenery and no cannonball stones. Tribal connections to check

### № 37 Voyageurs

`voyageurs` · Minnesota · established as a national park 1975-04-08

- **Plate:** `VOYAGEURS` (class M1)
- **Primary motif:** Low pine islands scattered on a black, perfectly still lake
- **Secondary motif:** A pale canoe drawn up on a rock
- **Palette:** Sky `#22355E` · Light `#EAF2E3` · Mid `#3F7D74` · Deep `#0F1A2A` · Pop `#A6E05A`
- **Landscape language:** Half the park is water, and the other half is looking at itself in it
- **Wildlife or plant:** A common loon with its checkerboard back
- **Atmosphere:** Deep night
- **Silly moment:** The loon stretches up and flaps. Its reflection does nothing. Then, one beat late, the reflection flaps. The loon looks down. The reflection looks up, late. The loon ducks its head quickly. The reflection catches up at last, and that lands the badge
- **Construction (stitch):** Threads of green light stitch the islands to the sky and are pulled gently tight until everything sits level. Held back until the end: the reflection of the sky
- **Celebration kit:** Green threads, birch leaves, water rings
- **Unlock message:** "Leave the car. Bring the paddle."
- **Park fact:** More than a third of this park is water, and much of it can only be reached by boat.
- **Frame carving:** Loon feather with two white pine sprigs
- **Complexity:** Tier 2, standard (8.6 s)
- **Hidden hopper:** On the canoe paddle
- **Review flag:** Ojibwe homeland. The canoe is plain, with no decoration, no makers and no fur-trade figures. The share of the park that is water is to check.

### № 06 Wind Cave

`wind-cave` · South Dakota · established as a national park 1903-01-09

- **Plate:** `WIND CAVE` (class M1)
- **Primary motif:** A dark cave below, roofed with thin crossing blades of stone
- **Secondary motif:** Tall grass moving in long waves on top
- **Palette:** Sky `#8FC3DC` · Light `#FFF4DA` · Mid `#A8643F` · Deep `#2A1C1A` · Pop `#4F92AB`
- **Landscape language:** Wide open prairie, sitting on top of one of the most complicated places on Earth
- **Wildlife or plant:** A western meadowlark, with bison far off
- **Atmosphere:** Breezy, bright noon
- **Silly moment:** The meadowlark opens its beak to sing. The wind blows from behind and every feather flips over its head. It turns round. The wind turns too. Flip. It turns back, narrows its eyes and leans. It plants both feet, and that lands the badge. It sings one note
- **Construction (unfold):** Prairie unrolls across the top like a rug. Beneath it, thin paper fins unfold into empty boxes, row after row, in the dark. Held back until the end: the honeycomb
- **Celebration kit:** Small stone boxes, grass blades, yellow feathers
- **Unlock message:** "A prairie upstairs. A honeycomb downstairs."
- **Park fact:** Wind Cave holds most of the world's known boxwork, a rare honeycomb-like formation.
- **Frame carving:** Western wheatgrass heads around a small lattice
- **Complexity:** Tier 2, standard (8.6 s)
- **Hidden hopper:** In one box of the lattice
- **Review flag:** **Sacred to the Lakota as the place where people emerged.** Their name means "breathing earth", so the cave never breathes, speaks or does anything funny. The first idea did, and it has been replaced. All humour stays with the bird on the prairie. Never show the natural entrance or the story. Lakota review before artwork.

## Appalachia & the East (7 parks)

### № 13 Acadia

`acadia` · Maine · established as a national park 1919-02-26

- **Plate:** `ACADIA` (class S1)
- **Primary motif:** Blocks of granite stepping down into surf
- **Secondary motif:** An invented white lighthouse above dark spruce
- **Palette:** Sky `#F8CCBE` · Light `#FFF5E4` · Mid `#6D8FA0` · Deep `#26313F` · Pop `#D9483B`
- **Landscape language:** The coast is a staircase, and the sea keeps trying to climb it
- **Wildlife or plant:** An American lobster, with wild blueberry
- **Atmosphere:** First light, fog lifting
- **Silly moment:** A big wave hits the ledge and covers everything in white. It drains away. On the top step stands a lobster, as surprised as we are. Nobody moves. A second wave slaps the stone and lands the badge. The step is empty again
- **Construction (stack):** Blocks slide in and stack up from the sea, and a wave slaps each one flush. Held back until the end: the colour of the stone
- **Celebration kit:** Spray, blueberries, spruce tips
- **Unlock message:** "First light, coast to coast. Good morning."
- **Park fact:** For part of the year, Cadillac Mountain is among the first places in the US to see the sunrise.
- **Frame carving:** Spruce cone with two blueberry sprigs
- **Complexity:** Tier 1, simple (7.6 s)
- **Hidden hopper:** On the lighthouse railing
- **Review flag:** Live lobsters are dark greenish brown, not red, so keep this one natural. Invent the lighthouse; do not trace Bass Harbor Head. Wabanaki homeland. Seeing the first sunrise is only true for part of the year.

### № 57 Congaree

`congaree` · South Carolina · established as a national park 2003-11-10

- **Plate:** `CONGAREE` (class M1)
- **Primary motif:** Bald cypress trunks, flared wide at the water
- **Secondary motif:** Knobbly cypress knees standing about in groups
- **Palette:** Sky `#344634` · Light `#F0EBCB` · Mid `#7A7F4C` · Deep `#141B14` · Pop `#F5D547`
- **Landscape language:** A forest that stands in its own reflection
- **Wildlife or plant:** Synchronous fireflies, and a barred owl
- **Atmosphere:** Warm May night
- **Silly moment:** Dozens of fireflies blink together. Dark. Together. Dark. Together. Dark. One blinks, alone. Even the owl turns to look at it. A pause. It blinks once more, very small, and that lands the badge
- **Construction (grow):** Knees poke up through the water. Trunks swell out of them and climb into the dark. Held back until the end: the lights
- **Celebration kit:** Firefly dots, amber ripples, cypress leaves
- **Unlock message:** "The swamp turned the lights on for you."
- **Park fact:** Congaree protects the largest intact old-growth bottomland hardwood forest left in the southeastern US.
- **Frame carving:** Cypress cone with two feathery cypress sprigs
- **Complexity:** Tier 2, standard (8.6 s)
- **Hidden hopper:** On a cypress knee, faintly lit
- **Review flag:** Pulses last 300 milliseconds or more, and never more than three a second. The fireflies and their May to June season are confirmed. Nobody carries a light or catches one. People who escaped slavery sheltered in these swamps, to check: respect that and never call the place a wasteland.

### № 20 Great Smoky Mountains

`great-smoky-mountains` · Tennessee, North Carolina · established as a national park 1934-06-15

- **Plate:** `GREAT SMOKY / MOUNTAINS` (class T2)
- **Primary motif:** Rounded blue ridges fading into mist
- **Secondary motif:** Mist rising from the hollows in thin white threads
- **Palette:** Sky `#BFD2DE` · Light `#F7F3E6` · Mid `#5F88A8` · Deep `#2A3350` · Pop `#D9573F`
- **Landscape language:** The hills are breathing out
- **Wildlife or plant:** A black bear cub, with a red-cheeked salamander below
- **Atmosphere:** Blue morning haze
- **Silly moment:** A cub climbs the tulip tree to the very top and leans on the frame, which is how the badge came to be crooked. It freezes. It looks at us. It looks at the frame. With one careful paw it pushes the badge straight. It climbs down as if nothing had happened
- **Construction (unfold):** Ridges unroll from back to front like long blue paper waves, and each one lets out a puff of mist. Held back until the end: the furthest ridges
- **Celebration kit:** Mist puffs, tulip-tree leaves, tiny salamanders
- **Unlock message:** "The smoke is just the trees breathing."
- **Park fact:** About 30 species of salamander live here, one of the most varied groups anywhere.
- **Frame carving:** Tulip-tree flower with two of its square-tipped leaves
- **Complexity:** Tier 2, standard (8.6 s)
- **Hidden hopper:** On a mossy stone by the salamander
- **Review flag:** Mother stays in view, so that the cub isn't alone or for petting. No people nearby and no picnic food. Homeland of the Cherokee, most of whom were forced out; the Eastern Band live beside the park today. The misty hills are never "untouched".

### № 16 Hot Springs

`hot-springs` · Arkansas · established as a national park 1921-03-04

- **Plate:** `HOT SPRINGS` (class M1)
- **Primary motif:** An elegant invented bathhouse front, cream and tile
- **Secondary motif:** A round stone fountain in the middle
- **Palette:** Sky `#A3A0C8` · Light `#FFF8EA` · Mid `#6FA7A5` · Deep `#3A2E36` · Pop `#C76B4A`
- **Landscape language:** A national park with a very nice tiled lobby
- **Wildlife or plant:** A Carolina wren, with southern magnolia
- **Atmosphere:** Mild, lamplit evening
- **Silly moment:** A wren lands on the fountain's rim. It dips one toe. No. It hops round and dips the other toe. No. It walks away. It stops. It turns, runs and jumps in with everything it has, and the splash lands the badge. Water goes everywhere
- **Construction (pour):** Tiles click down in rows until they become a building. Taps turn. Water rises in the fountain and a little steam curls out. Held back until the end: the lights
- **Celebration kit:** Tile chips, steam curls, magnolia petals
- **Unlock message:** "You've earned a soak."
- **Park fact:** The springs here were set aside for public use in 1832, forty years before Yellowstone.
- **Frame carving:** Magnolia flower with two glossy magnolia leaves
- **Complexity:** Tier 2, standard (8.6 s)
- **Hidden hopper:** On the rim of the fountain
- **Review flag:** The bathhouses here were segregated, and most of the attendants were African American (confirmed): no servants, no nostalgia, no "good old days", and tell that story in the park fact. The spring water is very hot, so this is a cool fountain. Invent the building. Quapaw, Caddo and Osage connections, to check.

### № 25 Mammoth Cave

`mammoth-cave` · Kentucky · established as a national park 1941-07-01

- **Plate:** `MAMMOTH CAVE` (class L1)
- **Primary motif:** A smooth oval passage lit by one lantern
- **Secondary motif:** A thin map line drawing itself through the dark
- **Palette:** Sky `#604636` · Light `#F3E3BF` · Mid `#9A7450` · Deep `#1C1715` · Pop `#E8A33D`
- **Landscape language:** The longest cave anyone has ever found, and nobody has found the end
- **Wildlife or plant:** An eyeless cavefish in a still pool
- **Atmosphere:** Lantern-dark
- **Silly moment:** A thin gold line draws a map of the cave. It loops, crosses itself, loops again, runs off the picture, over the brass and out across the wooden frame. It stops. It has gone too far. It creeps back, taps the corner on its way in, and lands the badge
- **Construction (carve):** Darkness. The lantern slides in, and the passage is carved wherever its light touches. Held back until the end: the great chamber
- **Celebration kit:** Lantern sparks, map-line ribbons, small pale fish
- **Unlock message:** "Still not finished exploring. Neither are you."
- **Park fact:** Mammoth Cave is the longest known cave system in the world, with more than 420 miles mapped.
- **Frame carving:** Lantern with two walking-fern sprigs
- **Complexity:** Tier 2, standard (8.6 s)
- **Hidden hopper:** Just at the edge of the lantern light
- **Review flag:** Enslaved men, Stephen Bishop among them, explored and guided here: name that in the park fact, never as a joke, and never show a figure with the lantern. Human remains have been found in the cave, so no skeletons or ghosts. Check the current mapped length before printing.

### № 63 New River Gorge

`new-river-gorge` · West Virginia · established as a national park 2020-12-27

- **Plate:** `NEW RIVER / GORGE` (class T2)
- **Primary motif:** A long steel arch bridge high across the window
- **Secondary motif:** White rapids far below
- **Palette:** Sky `#E3E6D2` · Light `#F9F5E3` · Mid `#4C8A5C` · Deep `#24332F` · Pop `#D9633A`
- **Landscape language:** A river older than the hills, and a bridge that makes you hold the rail
- **Wildlife or plant:** Rhododendron, and a peregrine falcon
- **Atmosphere:** Foggy early morning
- **Silly moment:** The raft hits a wave. It flies up. In the air, all six paddlers calmly swap seats. The raft smacks down on the water and lands the badge. Everyone paddles on as though that's the system
- **Construction (stitch):** Girders are riveted together from both sides, piece by piece, until they meet above the fog. Held back until the end: the drop
- **Celebration kit:** Rivets, rhododendron petals, whitewater drops
- **Unlock message:** "The New River is ancient. It's a whole thing."
- **Park fact:** Despite its name, the New River is thought to be among the oldest rivers on the continent.
- **Frame carving:** Rhododendron bloom with two long leaves
- **Complexity:** Tier 2, standard (8.6 s)
- **Hidden hopper:** Halfway across the bridge
- **Review flag:** Everyone wears a helmet and life jacket, and nobody falls in. No jumping from the bridge. Many Black workers died building a tunnel nearby, and mining shaped the gorge: no miner or hillbilly humour. The river's age is debated, so the park fact says "thought to be". Tribal connections to check.

### № 65 Ocmulgee Mounds

`ocmulgee-mounds` · Georgia · established as a national park 2026-12-30

- **Plate:** `OCMULGEE / MOUNDS` (class T2)
- **Primary motif:** The Great Temple Mound, broad, flat-topped and grass-covered
- **Secondary motif:** Calm wetland water with a low line of trees
- **Palette:** Sky `#E8DC7A` · Light `#FFF6E2` · Mid `#5FA39A` · Deep `#1C3A3E` · Pop `#E2703A`
- **Landscape language:** A great work of earth, still here, with the morning going on around it
- **Wildlife or plant:** A great egret, and three river cooters on a log
- **Atmosphere:** First gold of the morning
- **Silly moment:** The egret lifts one foot and stands perfectly still. The largest turtle looks. Slowly, it stretches out one back leg. So does the next. So does the tiny one. The log tips. Nobody breaks the pose. The log rocks back level, and that lands the badge
- **Construction (grow):** Water, then reeds and trees. The mound is there from the start, behind mist that clears. Held back until the end: the sunrise
- **Celebration kit:** Small green leaves, gold glints, blue water rings
- **Unlock message:** "Stand on one leg. Everyone's doing it."
- **Park fact:** Redesignated on December 30, 2026, Ocmulgee Mounds is Georgia's first national park.
- **Frame carving:** Swamp tupelo leaves with two small round fruits
- **Complexity:** Tier 2, standard (8.6 s)
- **Hidden hopper:** On a reed at the lower left
- **Review flag:** Muscogee (Creek) ancestral homeland, and a place of ancestors. **Muscogee review before this badge is final.** The Great Temple Mound is shown calm and whole: nobody and nothing stands on it, it never moves, and no joke touches it. Never show the Funeral Mound, burials, the Earth Lodge, figures, pottery or shell designs. No pale upright shapes that could read as gravestones. Turtle shells are used in Muscogee ceremonial dance, so the reviewer is asked about the turtles too, and shells are never used as carving or confetti. Great egret and river cooter are on the park's own lists; the trees are kept general.

### № 21 Shenandoah

`shenandoah` · Virginia · established as a national park 1935-12-26

- **Plate:** `SHENANDOAH` (class L1)
- **Primary motif:** A ridge road curving through thick forest
- **Secondary motif:** A low stone overlook wall
- **Palette:** Sky `#F0B95E` · Light `#FFF5DE` · Mid `#C8642E` · Deep `#3A2B25` · Pop `#5C7FA3`
- **Landscape language:** A whole mountain range built for driving slowly
- **Wildlife or plant:** A white-tailed deer, and red oak
- **Atmosphere:** Late golden afternoon
- **Silly moment:** The red leaf will not fall. A breeze tries. It holds on. A stronger breeze tries. It holds on. The deer looks up to see what's going on. The leaf lets go, takes its time, and settles on the deer's nose. That lands the badge
- **Construction (stitch):** Leaves blow in and stitch themselves into hillsides, with the road as the seam between them. Held back until the end: the autumn colour
- **Celebration kit:** Red and gold leaves, acorns, loose thread
- **Unlock message:** "Drive slow. The leaves insist."
- **Park fact:** Skyline Drive follows the crest of the Blue Ridge for 105 miles.
- **Frame carving:** Acorn pair with two red oak leaves
- **Complexity:** Tier 1, simple (7.6 s)
- **Hidden hopper:** On a leaf by the wall
- **Review flag:** Families were forced off this land to make the park, and its facilities were once segregated: no abandoned-cabin charm. Monacan homeland, to check. Colour starting high and moving down is confirmed. The deer is never fed or approached.

## South Florida & Caribbean (4 parks)

### № 41 Biscayne

`biscayne` · Florida · established as a national park 1980-06-28

- **Plate:** `BISCAYNE` (class S1)
- **Primary motif:** Red mangrove roots striding down through clear water
- **Secondary motif:** Curved old ship timbers resting on the sand
- **Palette:** Sky `#7FD6D3` · Light `#FCFBEA` · Mid `#1FA5B5` · Deep `#0F3B52` · Pop `#FF7F6A`
- **Landscape language:** Hardly any of this park is above the surface, and it's better down here
- **Wildlife or plant:** A manatee, and parrotfish
- **Atmosphere:** Bright noon, underwater
- **Silly moment:** A manatee drifts in from the left. It keeps drifting. It drifts all the way across, extremely slowly, and boops the side of the frame with its nose. That lands the badge. It thinks about this. It drifts back
- **Construction (drift):** Sand settles through the water. Roots walk down from the top and take hold of the bottom, one step at a time. Held back until the end: the reef
- **Celebration kit:** Parrotfish scales, coral sprigs, mangrove leaves
- **Unlock message:** "Most of this park is wet. Dive in."
- **Park fact:** About 95 percent of this park is water.
- **Frame carving:** Two mangrove seedlings with paired mangrove leaves
- **Complexity:** Tier 2, standard (8.6 s)
- **Hidden hopper:** On a mangrove root, just above the water
- **Review flag:** No loose bubbles anywhere. Boats injure manatees, so the bump is soft and there's never a boat in the scene. Nobody touches the animals or the coral. Coral here is badly bleached, so no jokes about its colour. Tequesta, Seminole and Miccosukee connections, to check.

### № 51 Dry Tortugas

`dry-tortugas` · Florida · established as a national park 1992-10-26

- **Plate:** `DRY TORTUGAS` (class L1)
- **Primary motif:** A six-sided brick fort filling a tiny island
- **Secondary motif:** A straight moat wall running around it
- **Palette:** Sky `#58B4DE` · Light `#FFF7E2` · Mid `#D07B5A` · Deep `#16405B` · Pop `#F4D35E`
- **Landscape language:** The biggest brick thing for miles, with nothing for miles
- **Wildlife or plant:** A loggerhead turtle, and frigatebirds overhead
- **Atmosphere:** Dazzling flat noon
- **Silly moment:** A traveller climbs down from the seaplane with an enormous suitcase and drags it up the beach. They stop to rest. A turtle swims past. They drag it again. The turtle, on its way back, passes them again. They put the suitcase down for good, and that lands the badge
- **Construction (stack):** Bricks click into six walls, seen from above. The moat fills. Plain dark blue spreads outward to the edges of the window. Held back until the end: the shallows
- **Celebration kit:** Tiny bricks, sea glitter, turtle-shell plates
- **Unlock message:** "Seventy miles out. Worth the boat."
- **Park fact:** Fort Jefferson was built from more than 16 million bricks, about 70 miles west of Key West.
- **Frame carving:** Turtle shell with two sea oats sprigs
- **Complexity:** Tier 2, standard (8.6 s)
- **Hidden hopper:** On one brick, slightly out of line
- **Review flag:** The fort was built partly by enslaved people and later held prisoners, so the joke stays on the beach and no figures appear at the fort. The turtle stays in the water, well away from the traveller. An invented plane with no operator's name.

### № 27 Everglades

`everglades` · Florida · established as a national park 1947-12-06

- **Plate:** `EVERGLADES` (class M1)
- **Primary motif:** Sawgrass standing in clear shallow water to the horizon
- **Secondary motif:** One rounded dome of cypress trees
- **Palette:** Sky `#C9A6CF` · Light `#FDF6DF` · Mid `#8FA65A` · Deep `#26392F` · Pop `#E3557A`
- **Landscape language:** It looks like a field. It's a river, an inch at a time
- **Wildlife or plant:** An American alligator, and a roseate spoonbill
- **Atmosphere:** After an afternoon storm
- **Silly moment:** The log opens one eye. The spoonbill looks down at the eye. The eye looks up at the spoonbill. Neither moves. A very long pause. The eye closes. The spoonbill switches to its other leg, and that lands the badge
- **Construction (grow):** Sawgrass grows in from both sides in long strokes, meets in the middle, and parts slowly to let the water through. Held back until the end: the flock
- **Celebration kit:** Pink feathers, grass blades, water rings
- **Unlock message:** "It's a river. It's grass. It's both."
- **Park fact:** South Florida is the only place where alligators and crocodiles live side by side in the wild.
- **Frame carving:** Spoonbill feather with two sawgrass blades
- **Complexity:** Tier 2, standard (8.6 s)
- **Hidden hopper:** On a sawgrass blade, well away from the log
- **Review flag:** Miccosukee and Seminole people live here now: no patchwork patterns, no villages, no airboats. No open jaws and no danger. "An inch at a time" is a figure of speech; check the real flow before using it as a fact.
- **Date note:** Uses the 1947 establishment; some lists use the 1934 authorization.

### № 28 Virgin Islands

`virgin-islands` · U.S. Virgin Islands · established as a national park 1956-08-02

- **Plate:** `VIRGIN / ISLANDS` (class T2)
- **Primary motif:** A curved white beach between steep green hills
- **Secondary motif:** One small green cay in the middle of the bay
- **Palette:** Sky `#F7C662` · Light `#FFF9E8` · Mid `#25B7A8` · Deep `#1B4356` · Pop `#F26B4E`
- **Landscape language:** The kind of blue that makes people stop talking
- **Wildlife or plant:** A brown pelican, and a green sea turtle
- **Atmosphere:** Sun and rain together
- **Silly moment:** A pelican dives beautifully, comes up and lands on the post with its pouch full to the brim. It sees us. It looks away, casually. The pouch wobbles. The pelican stares at the horizon. It swallows, and the gulp lands the badge. It has no idea what you mean
- **Construction (unfold):** Bands of blue fan open like a paper fan, one behind another, and the beach snaps into place as its rim. Held back until the end: the rainbow
- **Celebration kit:** Seagrape leaves, shell bits, sun-lit drops
- **Unlock message:** "The water is showing off."
- **Park fact:** Trunk Bay has an underwater snorkel trail with signs along the reef.
- **Frame carving:** Seagrape cluster with two round seagrape leaves
- **Complexity:** Tier 1, simple (7.6 s)
- **Hidden hopper:** On a seagrape leaf at the right edge
- **Review flag:** Taíno carvings and the ruins of sugar estates worked by enslaved people are here: leave both out of the picture and never call the islands a paradise without a past. The pelican is never fed.
