# NPHopper Park Matrix

The creative brief for all 64 parks. One block per park, always in the same field order, so agents can parse it. Read `nphopper-creative-bible.md` first; terms such as crest, rig, plate and tier are defined there and in `nphopper-animation-system.md`.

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
| Construction | How this park uses its shared rig |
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


## Index by badge number

| № | Park | Slug | Region | Crest | Rig | Tier |
|---|---|---|---|---|---|---|
| 01 | Yellowstone | `yellowstone` | Rockies & Great Basin | arch | pour | 2 |
| 02 | Sequoia | `sequoia` | California | canopy | carve | 1 |
| 03 | Yosemite | `yosemite` | California | arch | pour | 2 |
| 04 | Mount Rainier | `mount-rainier` | Pacific Northwest | gable | grow | 2 |
| 05 | Crater Lake | `crater-lake` | Pacific Northwest | caldera | pour | 1 |
| 06 | Wind Cave | `wind-cave` | Plains & Great Lakes | grotto | unfold | 2 |
| 07 | Mesa Verde | `mesa-verde` | Colorado Plateau | mesa | stack | 2 |
| 08 | Glacier | `glacier` | Rockies & Great Basin | gable | freeze | 2 |
| 09 | Rocky Mountain | `rocky-mountain` | Rockies & Great Basin | gable | stack | 1 |
| 10 | Hawaiʻi Volcanoes | `hawaii-volcanoes` | Pacific Islands | caldera | pour | 3 |
| 11 | Lassen Volcanic | `lassen-volcanic` | California | caldera | drip | 2 |
| 12 | Denali | `denali` | Alaska | gable | rise | 3 |
| 13 | Acadia | `acadia` | Appalachia & the East | wave | stack | 1 |
| 14 | Grand Canyon | `grand-canyon` | Colorado Plateau | mesa | carve | 3 |
| 15 | Zion | `zion` | Colorado Plateau | arch | drip | 2 |
| 16 | Hot Springs | `hot-springs` | Appalachia & the East | wave | pour | 2 |
| 17 | Bryce Canyon | `bryce-canyon` | Colorado Plateau | mesa | drip | 2 |
| 18 | Grand Teton | `grand-teton` | Rockies & Great Basin | gable | unfold | 2 |
| 19 | Carlsbad Caverns | `carlsbad-caverns` | Desert Southwest | grotto | drip | 3 |
| 20 | Great Smoky Mountains | `great-smoky-mountains` | Appalachia & the East | gable | unfold | 2 |
| 21 | Shenandoah | `shenandoah` | Appalachia & the East | canopy | stitch | 1 |
| 22 | Olympic | `olympic` | Pacific Northwest | canopy | grow | 2 |
| 23 | Kings Canyon | `kings-canyon` | California | arch | carve | 2 |
| 24 | Isle Royale | `isle-royale` | Plains & Great Lakes | canopy | rise | 2 |
| 25 | Mammoth Cave | `mammoth-cave` | Appalachia & the East | grotto | carve | 2 |
| 26 | Big Bend | `big-bend` | Desert Southwest | mesa | carve | 2 |
| 27 | Everglades | `everglades` | South Florida & Caribbean | horizon | grow | 2 |
| 28 | Virgin Islands | `virgin-islands` | South Florida & Caribbean | wave | unfold | 1 |
| 29 | Haleakalā | `haleakala` | Pacific Islands | caldera | rise | 2 |
| 30 | Petrified Forest | `petrified-forest` | Colorado Plateau | horizon | freeze | 2 |
| 31 | Canyonlands | `canyonlands` | Colorado Plateau | mesa | carve | 2 |
| 32 | North Cascades | `north-cascades` | Pacific Northwest | facet | carve | 2 |
| 33 | Redwood | `redwood` | California | canopy | rise | 1 |
| 34 | Arches | `arches` | Colorado Plateau | arch | carve | 1 |
| 35 | Capitol Reef | `capitol-reef` | Colorado Plateau | wave | unfold | 2 |
| 36 | Guadalupe Mountains | `guadalupe-mountains` | Desert Southwest | horizon | rise | 1 |
| 37 | Voyageurs | `voyageurs` | Plains & Great Lakes | canopy | stitch | 2 |
| 38 | Badlands | `badlands` | Plains & Great Lakes | mesa | carve | 2 |
| 39 | Theodore Roosevelt | `theodore-roosevelt` | Plains & Great Lakes | horizon | drift | 2 |
| 40 | Channel Islands | `channel-islands` | California | wave | rise | 2 |
| 41 | Biscayne | `biscayne` | South Florida & Caribbean | wave | drift | 2 |
| 42 | Gates of the Arctic | `gates-of-the-arctic` | Alaska | facet | unfold | 2 |
| 43 | Glacier Bay | `glacier-bay` | Alaska | facet | freeze | 3 |
| 44 | Katmai | `katmai` | Alaska | caldera | pour | 3 |
| 45 | Kenai Fjords | `kenai-fjords` | Alaska | wave | freeze | 2 |
| 46 | Kobuk Valley | `kobuk-valley` | Alaska | horizon | drift | 2 |
| 47 | Lake Clark | `lake-clark` | Alaska | caldera | unfold | 2 |
| 48 | Wrangell–St. Elias | `wrangell-st-elias` | Alaska | gable | stack | 3 |
| 49 | Great Basin | `great-basin` | Rockies & Great Basin | horizon | carve | 2 |
| 50 | National Park of American Samoa | `american-samoa` | Pacific Islands | wave | grow | 3 |
| 51 | Dry Tortugas | `dry-tortugas` | South Florida & Caribbean | horizon | stack | 2 |
| 52 | Saguaro | `saguaro` | Desert Southwest | horizon | grow | 1 |
| 53 | Death Valley | `death-valley` | California | horizon | drift | 1 |
| 54 | Joshua Tree | `joshua-tree` | California | horizon | stack | 1 |
| 55 | Black Canyon of the Gunnison | `black-canyon-of-the-gunnison` | Rockies & Great Basin | facet | carve | 2 |
| 56 | Cuyahoga Valley | `cuyahoga-valley` | Plains & Great Lakes | canopy | stitch | 2 |
| 57 | Congaree | `congaree` | Appalachia & the East | canopy | grow | 2 |
| 58 | Great Sand Dunes | `great-sand-dunes` | Rockies & Great Basin | mesa | drift | 2 |
| 59 | Pinnacles | `pinnacles` | California | grotto | stack | 2 |
| 60 | Gateway Arch | `gateway-arch` | Plains & Great Lakes | arch | rise | 2 |
| 61 | Indiana Dunes | `indiana-dunes` | Plains & Great Lakes | wave | drift | 1 |
| 62 | White Sands | `white-sands` | Desert Southwest | horizon | drift | 1 |
| 63 | New River Gorge | `new-river-gorge` | Appalachia & the East | arch | stitch | 2 |
| 64 | Chiricahua | `chiricahua` | Desert Southwest | mesa | stack | 2 |

## Alaska (8 parks)

### № 12 Denali

`denali` · Alaska · established as a national park 1917-02-26

- **Plate:** `DENALI` (class S1)
- **Primary motif:** One colossal white massif filling the whole window, pink with alpenglow
- **Secondary motif:** Caribou antlers crossing the lower corners
- **Palette:** Sky `#F3B28C` · Light `#FFF1DD` · Mid `#7F93B8` · Deep `#1F2A44` · Pop `#E4572E`
- **Landscape language:** Scale contrast: tiny tundra ridges in autumn red under a mountain that is too big for the frame
- **Wildlife or plant:** Caribou on blueberry-red tundra
- **Atmosphere:** Cloud cap that hides the summit until the last moment
- **Silly moment:** The cloud lifts, the mountain is there, the cloud drops back as if caught peeking, then leaves for good
- **Construction (rise):** Tundra bands slide up, then the peak pushes up behind them and nudges the frame crest taller by a few pixels before it settles
- **Celebration kit:** Tundra leaves, blueberries, snow puffs
- **Unlock message:** "The mountain came out. Not everyone gets that."
- **Park fact:** North America's highest peak, at 20,310 feet, rises inside this park.
- **Crest variation:** gable
- **Complexity:** Tier 3, complex (9.6 s)
- **Hidden hopper:** On the tip of the left antler

### № 42 Gates of the Arctic

`gates-of-the-arctic` · Alaska · established as a national park 1980-12-02

- **Plate:** `GATES OF / THE ARCTIC` (class T2)
- **Primary motif:** Two dark peaks standing apart like an open gate, with aurora pouring through the gap
- **Secondary motif:** A braided silver river leading to the gap
- **Palette:** Sky `#2E4A62` · Light `#D8E8E4` · Mid `#5E8C8A` · Deep `#14232E` · Pop `#B7E36B`
- **Landscape language:** Trackless valley, no trail or road drawn anywhere
- **Wildlife or plant:** A lone wolf in profile, small and distant
- **Atmosphere:** Green aurora curtains
- **Silly moment:** A tiny hiker unfolds a map, finds it completely blank, shrugs and puts it away
- **Construction (unfold):** Folded paper planes open left and right like gates and the aurora unrolls between them
- **Celebration kit:** Aurora ribbons, frost stars, blank map scraps
- **Unlock message:** "No trails. No roads. You found it anyway."
- **Park fact:** This park has no roads and no maintained trails.
- **Crest variation:** facet
- **Complexity:** Tier 2, standard (8.6 s)
- **Hidden hopper:** Sitting on the folded corner of the blank map

### № 43 Glacier Bay

`glacier-bay` · Alaska · established as a national park 1980-12-02

- **Plate:** `GLACIER BAY` (class M1)
- **Primary motif:** A blue tidewater glacier face meeting black water
- **Secondary motif:** A humpback whale's fluke
- **Palette:** Sky `#A9CFE0` · Light `#F2FAFA` · Mid `#4F8FB0` · Deep `#12324A` · Pop `#F08A4B`
- **Landscape language:** Fjord walls framing a flat wall of ice, horizon low
- **Wildlife or plant:** Humpback whale, with harbor seals on floes
- **Atmosphere:** Cold mist sitting on the water
- **Silly moment:** A seal rides a drifting floe across the scene, very dignified, and leans to miss the frame
- **Construction (freeze):** Water freezes up from the bottom edge into a faceted ice wall, then one slab calves and its splash polishes the brass fillet
- **Celebration kit:** Ice chips, spray droplets, tiny orange starfish
- **Unlock message:** "The ice moved back and left you a bay."
- **Park fact:** About 250 years ago this bay was filled by a single glacier; the ice has since retreated some 65 miles.
- **Crest variation:** facet
- **Complexity:** Tier 3, complex (9.6 s)
- **Hidden hopper:** Riding the smallest ice floe
- **Review flag:** Homeland of the Huna Tlingit. No formline design in any asset.

### № 44 Katmai

`katmai` · Alaska · established as a national park 1980-12-02

- **Plate:** `KATMAI` (class S1)
- **Primary motif:** A brown bear standing in the lip of a waterfall
- **Secondary motif:** A leaping sockeye salmon
- **Palette:** Sky `#D9C7A8` · Light `#F7EBD3` · Mid `#6D8B74` · Deep `#2B2A26` · Pop `#E2543B`
- **Landscape language:** Wide low falls in front, ash-grey volcanic valley behind
- **Wildlife or plant:** Brown bear and salmon
- **Atmosphere:** River spray and a thin volcanic haze
- **Silly moment:** A salmon leaps, the bear opens its mouth, and the salmon sails clean past and out of the frame
- **Construction (pour):** Ash falls and piles into the back hills, then the river pours across and fills the window like a bowl
- **Celebration kit:** Salmon-red ribbons, water drops, ash flecks
- **Unlock message:** "The bears saved you a spot. At a distance."
- **Park fact:** The 1912 Novarupta eruption here was the largest volcanic eruption of the 20th century.
- **Crest variation:** caldera
- **Complexity:** Tier 3, complex (9.6 s)
- **Hidden hopper:** On a wet rock beside the falls

### № 45 Kenai Fjords

`kenai-fjords` · Alaska · established as a national park 1980-12-02

- **Plate:** `KENAI FJORDS` (class L1)
- **Primary motif:** A tufted puffin on a sea stack
- **Secondary motif:** A river of ice spilling from an icefield between two headlands
- **Palette:** Sky `#C5D8D9` · Light `#F5F3E7` · Mid `#5C9A9E` · Deep `#17363C` · Pop `#F2B632`
- **Landscape language:** Steep drowned valleys, sea stacks, ice behind and sea in front
- **Wildlife or plant:** Tufted puffin
- **Atmosphere:** Sideways drizzle that clears
- **Silly moment:** The puffin lands too fast, skids along the frame ledge and stops one toe short of the edge
- **Construction (freeze):** Ice tongue slides down and freezes in place, sea stacks pop up through the water one at a time
- **Celebration kit:** Puffin feathers, sea foam, ice chips
- **Unlock message:** "Sea, ice, puffin. A complete set."
- **Park fact:** Nearly 40 glaciers flow from the Harding Icefield above these fjords.
- **Crest variation:** wave
- **Complexity:** Tier 2, standard (8.6 s)
- **Hidden hopper:** Behind the puffin's foot

### № 46 Kobuk Valley

`kobuk-valley` · Alaska · established as a national park 1980-12-02

- **Plate:** `KOBUK VALLEY` (class L1)
- **Primary motif:** Golden sand dunes with spruce trees at their feet
- **Secondary motif:** A winding line of caribou crossing the crest
- **Palette:** Sky `#F0BDB0` · Light `#FFF6DF` · Mid `#C9954C` · Deep `#3A2E27` · Pop `#6FB3C4`
- **Landscape language:** The surprise of desert dunes above the Arctic Circle: sand, then spruce, then river
- **Wildlife or plant:** Migrating caribou herd
- **Atmosphere:** Low endless sun with very long shadows
- **Silly moment:** The last caribou in line stops, looks at the user, realises it is alone and trots to catch up
- **Construction (drift):** Sand blows in from the left and drifts into dune curves; hoofprints stitch across them
- **Celebration kit:** Sand sparkles, spruce sprigs, hoofprint stamps
- **Unlock message:** "Sand dunes. In the Arctic. We checked twice."
- **Park fact:** The Great Kobuk Sand Dunes cover about 25 square miles above the Arctic Circle.
- **Crest variation:** horizon
- **Complexity:** Tier 2, standard (8.6 s)
- **Hidden hopper:** Halfway up the largest dune, leaving tiny tracks
- **Review flag:** Onion Portage is a living and archaeological Iñupiaq hunting place. Do not depict it or its people as decoration.

### № 47 Lake Clark

`lake-clark` · Alaska · established as a national park 1980-12-02

- **Plate:** `LAKE CLARK` (class M1)
- **Primary motif:** A red floatplane resting on a turquoise lake
- **Secondary motif:** A steaming snow-streaked volcano
- **Palette:** Sky `#9FC4C7` · Light `#F4EFD9` · Mid `#3F8F8B` · Deep `#1C2F33` · Pop `#D96C3F`
- **Landscape language:** Long lake as a mirror, volcano reflected upside down
- **Wildlife or plant:** Loon on the water
- **Atmosphere:** Glass-calm dawn mist
- **Silly moment:** The loon lands on the plane's float, the plane tips slightly, the loon pretends nothing happened
- **Construction (unfold):** The picture unfolds along the waterline so the landscape opens upward and its reflection opens downward
- **Celebration kit:** Water rings, paper planes, fireweed petals
- **Unlock message:** "Arrived by air, water, or stubbornness."
- **Park fact:** There is no highway to this park; most visitors arrive by small plane or boat.
- **Crest variation:** caldera
- **Complexity:** Tier 2, standard (8.6 s)
- **Hidden hopper:** On the propeller hub

### № 48 Wrangell–St. Elias

`wrangell-st-elias` · Alaska · established as a national park 1980-12-02

- **Plate:** `WRANGELL– / ST. ELIAS` (class T2)
- **Primary motif:** A red mill building stepping down a mountainside
- **Secondary motif:** Peaks behind peaks behind peaks, nine layers deep
- **Palette:** Sky `#B9C8DE` · Light `#F7F4EC` · Mid `#6B7FA3` · Deep `#222B3D` · Pop `#E8694F`
- **Landscape language:** Overcrowded mountain ranks, with the red timber mill as the only warm shape
- **Wildlife or plant:** Dall sheep on an impossible ledge
- **Atmosphere:** Fast cloud shadows sliding over the ranges
- **Silly moment:** One more mountain tries to squeeze in at the back, finds no room, and ducks down again
- **Construction (stack):** Range after range stacks up behind the last like cards, then the red mill drops down the front in clattering steps
- **Celebration kit:** Copper flakes, snow puffs, red shingles
- **Unlock message:** "Biggest park of them all. You are very small. Well done."
- **Park fact:** At more than 13 million acres, this is the largest national park in the United States.
- **Crest variation:** gable
- **Complexity:** Tier 3, complex (9.6 s)
- **Hidden hopper:** In a top-floor window of the mill

## Pacific Islands (3 parks)

### № 50 National Park of American Samoa

`american-samoa` · American Samoa · established as a national park 1988-10-31

- **Plate:** `AMERICAN / SAMOA` (class T2)
- **Primary motif:** A sharp green island ridge dropping into a coral lagoon, half above and half below water
- **Secondary motif:** A fruit bat hanging in a broad-leafed tree
- **Palette:** Sky `#F6C98A` · Light `#FFF4DA` · Mid `#2FA39A` · Deep `#103B3F` · Pop `#E85D75`
- **Landscape language:** Split-level view: rainforest ridge on top, coral garden below the waterline
- **Wildlife or plant:** Fruit bat (peʻa), reef fish, coral
- **Atmosphere:** Warm trade-wind rain with sun behind it
- **Silly moment:** The hanging fruit bat opens one eye, sees the user upside down, and politely turns the right way up to look again
- **Construction (grow):** Coral grows up from the bottom while leaves grow down from the crest until they meet at the waterline
- **Celebration kit:** Hibiscus petals, tiny reef fish, warm raindrops
- **Unlock message:** "South of the equator, and worth every mile."
- **Park fact:** This is the only US national park south of the equator.
- **Crest variation:** wave
- **Complexity:** Tier 3, complex (9.6 s)
- **Hidden hopper:** On a coral head just below the waterline
- **Review flag:** The land is leased from Samoan villages. No siapo, tatau or imitation patterns; any patterned border must be commissioned from a Samoan artist.

### № 29 Haleakalā

`haleakala` · Hawaiʻi · established as a national park 1961-07-01

- **Plate:** `HALEAKALĀ` (class M1)
- **Primary motif:** The sun rising out of a sea of cloud above a rust-red crater
- **Secondary motif:** A silversword plant, spiky and silver, in the foreground
- **Palette:** Sky `#F7A072` · Light `#FFF0D6` · Mid `#9A5B6E` · Deep `#2A1B2E` · Pop `#F9D648`
- **Landscape language:** Above the clouds: cinder cones, red slopes, cloud ocean
- **Wildlife or plant:** Haleakalā silversword (ʻāhinahina)
- **Atmosphere:** Cloud sea rolling over the crater rim
- **Silly moment:** A row of bundled-up hikers in blankets all lean the same way to see the sun, then lean back
- **Construction (rise):** Cinder cones rise through a cloud floor and the sun climbs into the crest and becomes its medallion
- **Celebration kit:** Silver leaf spears, gold sun flecks, cloud puffs
- **Unlock message:** "You got up early. The sun noticed."
- **Park fact:** The Haleakalā silversword can live for decades, flowers once, and then dies.
- **Crest variation:** caldera
- **Complexity:** Tier 2, standard (8.6 s)
- **Hidden hopper:** At the base of the silversword
- **Review flag:** The summit is sacred to Native Hawaiians. No jokes about the mountain, the sun or their stories.

### № 10 Hawaiʻi Volcanoes

`hawaii-volcanoes` · Hawaiʻi · established as a national park 1916-08-01

- **Plate:** `HAWAIʻI / VOLCANOES` (class T2)
- **Primary motif:** A river of lava folding into ropes and meeting the sea in steam
- **Secondary motif:** A red ʻōhiʻa blossom growing from black rock
- **Palette:** Sky `#5B2A3C` · Light `#FFE3B0` · Mid `#C8452B` · Deep `#1A1216` · Pop `#FF9F1C`
- **Landscape language:** Night scene: black rock, orange seams, purple sky, white steam
- **Wildlife or plant:** ʻŌhiʻa lehua and the nēnē goose
- **Atmosphere:** Steam column and drifting glow
- **Silly moment:** A nēnē walks through the foreground, stops on the maker's mark and refuses to move until the badge is nearly done
- **Construction (pour):** Molten colour pours into the empty window, crusts from the edges inward, then the crust cracks to show the finished picture glowing beneath
- **Celebration kit:** Ember sparks, red blossom threads, steam curls
- **Unlock message:** "The ground here is newer than you are."
- **Park fact:** Kīlauea and Mauna Loa, two of the world's most active volcanoes, are both in this park.
- **Crest variation:** caldera
- **Complexity:** Tier 3, complex (9.6 s)
- **Hidden hopper:** On a cooled lava rope
- **Review flag:** The volcano is the home of Pele in living Hawaiian belief. Never personify the lava, never use Pele imagery, and keep the gag with the goose.

## Pacific Northwest (4 parks)

### № 05 Crater Lake

`crater-lake` · Oregon · established as a national park 1902-05-22

- **Plate:** `CRATER LAKE` (class L1)
- **Primary motif:** An impossibly blue round lake with a small cone-shaped island
- **Secondary motif:** Gnarled whitebark pine leaning over the rim
- **Palette:** Sky `#BFD9E8` · Light `#F8F5EA` · Mid `#2457A6` · Deep `#10203F` · Pop `#E9A23B`
- **Landscape language:** Looking down into a bowl; sky and water nearly the same shape
- **Wildlife or plant:** Clark's nutcracker
- **Atmosphere:** Snow on the rim, still air
- **Silly moment:** The nutcracker drops a pine nut into the lake; the ripple is comically enormous
- **Construction (pour):** An empty stone bowl is set down, then blue fills it from the bottom until it reaches the brim with a wobble
- **Celebration kit:** Blue droplets, pine nuts, snow puffs
- **Unlock message:** "That blue is real. We asked."
- **Park fact:** This is the deepest lake in the United States, at more than 1,900 feet.
- **Crest variation:** caldera
- **Complexity:** Tier 1, simple (7.6 s)
- **Hidden hopper:** Perched on the island's peak

### № 04 Mount Rainier

`mount-rainier` · Washington · established as a national park 1899-03-02

- **Plate:** `MOUNT RAINIER` (class L1)
- **Primary motif:** Wildflower meadow rising up to meet a glacier-draped volcano
- **Secondary motif:** A hoary marmot sitting among lupine
- **Palette:** Sky `#F4C9D0` · Light `#FFF8EE` · Mid `#6FA06B` · Deep `#24383A` · Pop `#C58BDB`
- **Landscape language:** Flowers take two thirds of the window; the mountain is a pale presence behind
- **Wildlife or plant:** Marmot, lupine, paintbrush
- **Atmosphere:** A lens-shaped cloud hat on the summit
- **Silly moment:** The marmot whistles, every flower ducks, then they all slowly stand back up
- **Construction (grow):** Meadow grows upward in rows of blossom until it lifts the mountain into the crest
- **Celebration kit:** Lupine and paintbrush petals, glacier glints
- **Unlock message:** "The wildflowers stood up for you."
- **Park fact:** Mount Rainier is the most glaciated peak in the contiguous United States.
- **Crest variation:** gable
- **Complexity:** Tier 2, standard (8.6 s)
- **Hidden hopper:** On the tallest lupine

### № 32 North Cascades

`north-cascades` · Washington · established as a national park 1968-10-02

- **Plate:** `NORTH / CASCADES` (class T2)
- **Primary motif:** Jagged saw-tooth ridges cut around a jade-green lake
- **Secondary motif:** Larch trees turned gold
- **Palette:** Sky `#8FB7B5` · Light `#EEF4EC` · Mid `#2E8C86` · Deep `#18302F` · Pop `#E0B33C`
- **Landscape language:** Tight, steep, faceted planes with a slot of turquoise at the bottom
- **Wildlife or plant:** Mountain goat
- **Atmosphere:** Glacial flour glow in the water, mist in the notches
- **Silly moment:** A goat stands on a peak far too small for it, and a second goat arrives anyway
- **Construction (carve):** A solid block is chiselled into teeth, one strike per peak, and green water wells up in the gap
- **Celebration kit:** Gold larch needles, stone chips, jade drops
- **Unlock message:** "Sharp peaks. Sharper goats. Nice work."
- **Park fact:** More than 300 glaciers cling to these mountains.
- **Crest variation:** facet
- **Complexity:** Tier 2, standard (8.6 s)
- **Hidden hopper:** Between the goats

### № 22 Olympic

`olympic` · Washington · established as a national park 1938-06-29

- **Plate:** `OLYMPIC` (class S1)
- **Primary motif:** A moss-draped bigleaf maple forming an archway
- **Secondary motif:** Sea stacks glimpsed through the arch
- **Palette:** Sky `#B8CDB0` · Light `#F1F3DC` · Mid `#4E7F45` · Deep `#1B2D22` · Pop `#E07A3F`
- **Landscape language:** Three worlds in depth: rainforest in front, surf in the middle, faint snow at the back
- **Wildlife or plant:** Banana slug, sword fern, Roosevelt elk
- **Atmosphere:** Constant fine drip and drifting mist
- **Silly moment:** A banana slug attempts to cross the badge. By the end of the animation it has moved one centimetre and looks proud
- **Construction (grow):** Moss creeps over a bare frame, sprouts ferns, then parts to show the coast
- **Celebration kit:** Fern curls, moss tufts, slow raindrops
- **Unlock message:** "Rainforest, coast, and snow. Pick three."
- **Park fact:** One park holds glacier-capped mountains, a temperate rainforest and wild Pacific coast.
- **Crest variation:** canopy
- **Complexity:** Tier 2, standard (8.6 s)
- **Hidden hopper:** Under a sword fern

## California (9 parks)

### № 40 Channel Islands

`channel-islands` · California · established as a national park 1980-03-05

- **Plate:** `CHANNEL / ISLANDS` (class T2)
- **Primary motif:** A small island fox on a flowering sea cliff
- **Secondary motif:** A natural rock arch standing in the sea
- **Palette:** Sky `#F5D7A1` · Light `#FFF7E3` · Mid `#3C8DAA` · Deep `#1D3345` · Pop `#F0C419`
- **Landscape language:** Yellow coreopsis on cliffs, blue channel, arch island on the horizon
- **Wildlife or plant:** Island fox and giant coreopsis
- **Atmosphere:** Marine layer peeling back
- **Silly moment:** The fox tries on the badge ribbon as a scarf, considers it, and gives it back
- **Construction (rise):** Islands surface one by one from the water with a bubble pop, then flowers burst open on top
- **Celebration kit:** Yellow petals, kelp ribbons, bubbles
- **Unlock message:** "A tiny fox approves of your crossing."
- **Park fact:** The island fox lives on these islands and nowhere else, and is about the size of a house cat.
- **Crest variation:** wave
- **Complexity:** Tier 2, standard (8.6 s)
- **Hidden hopper:** In the fox's shadow

### № 53 Death Valley

`death-valley` · California, Nevada · established as a national park 1994-10-31

- **Plate:** `DEATH VALLEY` (class L1)
- **Primary motif:** White salt flats cracked into polygons, running to a hazy horizon
- **Secondary motif:** A lone sailing stone with its long track
- **Palette:** Sky `#BFD8EC` · Light `#FFF9EC` · Mid `#E0A45E` · Deep `#47301F` · Pop `#B48AD6`
- **Landscape language:** Extreme flatness, banded badlands behind, huge empty sky
- **Wildlife or plant:** Desert gold wildflower
- **Atmosphere:** Heat shimmer
- **Silly moment:** The stone creeps forward half an inch whenever the light passes over it, then freezes when it is lit
- **Construction (drift):** Salt crystals snap together polygon by polygon until the floor locks, then colour sinks into the hills
- **Celebration kit:** Salt crystals, gold petals, heat-shimmer sparkles
- **Unlock message:** "Lowest, hottest, driest. You brought water, right?"
- **Park fact:** Badwater Basin, 282 feet below sea level, is the lowest point in North America.
- **Crest variation:** horizon
- **Complexity:** Tier 1, simple (7.6 s)
- **Hidden hopper:** Riding on the sailing stone

### № 54 Joshua Tree

`joshua-tree` · California · established as a national park 1994-10-31

- **Plate:** `JOSHUA TREE` (class L1)
- **Primary motif:** A Joshua tree with its arms thrown up
- **Secondary motif:** A pile of rounded granite boulders
- **Palette:** Sky `#F2A488` · Light `#FFEFD9` · Mid `#C98A5E` · Deep `#33283A` · Pop `#5FA777`
- **Landscape language:** Boulder heaps and spiky trees against a dusty pink dusk
- **Wildlife or plant:** Joshua tree and its yucca moth
- **Atmosphere:** First stars coming out
- **Silly moment:** Two Joshua trees hold a pose, decide it is wrong, and swap arm positions
- **Construction (stack):** Boulders drop and wobble into a stack, then the tree sprouts and flings its arms into the crest
- **Celebration kit:** Cream blossoms, stars, tiny boulders
- **Unlock message:** "The trees were waving first."
- **Park fact:** Joshua trees depend on tiny yucca moths for pollination.
- **Crest variation:** horizon
- **Complexity:** Tier 1, simple (7.6 s)
- **Hidden hopper:** On the top boulder

### № 23 Kings Canyon

`kings-canyon` · California · established as a national park 1940-03-04

- **Plate:** `KINGS CANYON` (class L1)
- **Primary motif:** A deep glacier-cut granite canyon with a river thread at its base
- **Secondary motif:** A sequoia trunk forming one whole side of the window
- **Palette:** Sky `#C4B7D3` · Light `#F6F1DF` · Mid `#7D8E7A` · Deep `#26302E` · Pop `#C8553D`
- **Landscape language:** Looking down a U-shaped canyon with one giant trunk close at hand
- **Wildlife or plant:** American dipper bobbing on a river rock
- **Atmosphere:** Cool canyon shadow with a single light shaft
- **Silly moment:** The dipper does its knee-bends in perfect time and the canyon echoes bob back
- **Construction (carve):** A smooth block is scooped by one broad glacier stroke, then the river scratches the last fine line
- **Celebration kit:** Granite flecks, sequoia cones, water beads
- **Unlock message:** "Down here, even the echo is tall."
- **Park fact:** The General Grant Tree here is known as the Nation's Christmas Tree.
- **Crest variation:** arch
- **Complexity:** Tier 2, standard (8.6 s)
- **Hidden hopper:** On the dipper's rock

### № 11 Lassen Volcanic

`lassen-volcanic` · California · established as a national park 1916-08-09

- **Plate:** `LASSEN / VOLCANIC` (class T2)
- **Primary motif:** Bubbling mud pots and steaming, mineral-stained ground
- **Secondary motif:** A smooth plug-dome volcano with snow in its creases
- **Palette:** Sky `#C9DDCB` · Light `#FBF4DC` · Mid `#D8A03D` · Deep `#3B2A20` · Pop `#58A6A6`
- **Landscape language:** Ochre, cream and turquoise hydrothermal ground; the volcano sits back
- **Wildlife or plant:** Sooty grouse at the forest edge
- **Atmosphere:** Sulphur steam in drifting puffs
- **Silly moment:** A mud pot blows one perfect bubble, everyone waits, and it goes plip
- **Construction (drip):** Coloured mud drips down from the crest, each drip landing as a terrace, a pool, then a volcano
- **Celebration kit:** Mud splats that become dots, steam rings, gold flecks
- **Unlock message:** "It bubbles. It burbles. You belong."
- **Park fact:** All four main types of volcano can be found in this one park.
- **Crest variation:** caldera
- **Complexity:** Tier 2, standard (8.6 s)
- **Hidden hopper:** Safely on the boardwalk rail

### № 59 Pinnacles

`pinnacles` · California · established as a national park 2013-01-10

- **Plate:** `PINNACLES` (class M1)
- **Primary motif:** A California condor with wings spread across the whole width
- **Secondary motif:** Rust-coloured rock spires
- **Palette:** Sky `#E9C9A0` · Light `#FFF5E1` · Mid `#B5653F` · Deep `#30261F` · Pop `#4A86A8`
- **Landscape language:** Spires below, wedged-boulder cave opening at the base, chaparral
- **Wildlife or plant:** California condor
- **Atmosphere:** Rising warm thermals drawn as loose curls
- **Silly moment:** The condor glides past majestically, then has to flap absurdly hard to get back into frame
- **Construction (stack):** Spires stack up from tumbled boulders, one boulder wedges overhead to make the cave roof, wings open to seal the top
- **Celebration kit:** Dark feathers, rock chips, poppy petals
- **Unlock message:** "Nine and a half feet of wing says hello."
- **Park fact:** Endangered California condors, with wingspans near nine and a half feet, fly free here.
- **Crest variation:** grotto
- **Complexity:** Tier 2, standard (8.6 s)
- **Hidden hopper:** Wedged between two boulders in the cave

### № 33 Redwood

`redwood` · California · established as a national park 1968-10-02

- **Plate:** `REDWOOD` (class S1)
- **Primary motif:** Vertical red trunks that run past the top of the window
- **Secondary motif:** Fog moving between the trees
- **Palette:** Sky `#AFC3B2` · Light `#F0EFDD` · Mid `#8A4B36` · Deep `#202A22` · Pop `#D9A441`
- **Landscape language:** Pure verticals, no sky, ferns only at the very bottom
- **Wildlife or plant:** Roosevelt elk among sword ferns
- **Atmosphere:** Sea fog in horizontal bands
- **Silly moment:** The view pans up a tree, keeps going, keeps going, gets tired and comes back down
- **Construction (rise):** Trunks shoot up through the crest; the frame has to stretch, then settles back to size
- **Celebration kit:** Tiny cones, fern tips, fog wisps
- **Unlock message:** "Look up. More. Keep going."
- **Park fact:** The tallest trees on Earth grow here, some more than 370 feet high.
- **Crest variation:** canopy
- **Complexity:** Tier 1, simple (7.6 s)
- **Hidden hopper:** Low on the nearest trunk, looking up

### № 02 Sequoia

`sequoia` · California · established as a national park 1890-09-25

- **Plate:** `SEQUOIA` (class S1)
- **Primary motif:** The massive base of a single giant sequoia, cinnamon red
- **Secondary motif:** Growth rings used as a halo behind the tree
- **Palette:** Sky `#F0CFA0` · Light `#FFF6E0` · Mid `#B4532A` · Deep `#38231A` · Pop `#6F9A4E`
- **Landscape language:** One trunk nearly fills the window, tiny people-sized trees around it for scale
- **Wildlife or plant:** Douglas squirrel with a cone
- **Atmosphere:** Warm shafts of light and floating dust
- **Silly moment:** A squirrel tries to hug the trunk, looks both ways at how far it still goes, and gives up
- **Construction (carve):** Growth rings are cut from the centre outward, then turn upright into the trunk
- **Celebration kit:** Cinnamon bark curls, cones, light motes
- **Unlock message:** "A few thousand years old and still showing up."
- **Park fact:** The General Sherman Tree is the largest living tree on Earth by volume.
- **Crest variation:** canopy
- **Complexity:** Tier 1, simple (7.6 s)
- **Hidden hopper:** In a fold of the bark

### № 03 Yosemite

`yosemite` · California · established as a national park 1890-10-01

- **Plate:** `YOSEMITE` (class M1)
- **Primary motif:** A tall ribbon waterfall leaping from a granite wall
- **Secondary motif:** A rounded granite dome catching the last light
- **Palette:** Sky `#F3BE8E` · Light `#FFF4E2` · Mid `#8D97A6` · Deep `#2A3140` · Pop `#4E9A6B`
- **Landscape language:** Sheer grey walls each side, meadow floor, waterfall as the centre line
- **Wildlife or plant:** Mule deer in the meadow
- **Atmosphere:** Mist rainbow at the base of the falls
- **Silly moment:** The falls blow sideways in the wind, soak a tiny hiker who had just opened an umbrella on the wrong side
- **Construction (pour):** Granite slabs slide in like stage flats and water pours down the seam until it fills the valley floor
- **Celebration kit:** Mist beads, dogwood petals, rainbow ribbons
- **Unlock message:** "Granite, water, light. That is the whole trick."
- **Park fact:** Yosemite Falls drops 2,425 feet in three sections.
- **Crest variation:** arch
- **Complexity:** Tier 2, standard (8.6 s)
- **Hidden hopper:** On the umbrella
- **Review flag:** Avoid the exact Ansel Adams and Tunnel View compositions.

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
- **Crest variation:** facet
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
- **Crest variation:** gable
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
- **Crest variation:** gable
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
- **Crest variation:** horizon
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
- **Crest variation:** mesa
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
- **Crest variation:** gable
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
- **Crest variation:** arch
- **Complexity:** Tier 2, standard (8.6 s)
- **Hidden hopper:** On the rock at lower left

## Colorado Plateau (8 parks)

### № 34 Arches

`arches` · Utah · established as a national park 1971-11-12

- **Plate:** `ARCHES` (class S1)
- **Primary motif:** A freestanding red sandstone arch with sky through it
- **Secondary motif:** Snow-topped mountains small in the distance, seen through the opening
- **Palette:** Sky `#86B9D6` · Light `#FFF0D8` · Mid `#D9683A` · Deep `#4A2018` · Pop `#F1C453`
- **Landscape language:** Smooth red slickrock curves with one clean hole of blue
- **Wildlife or plant:** Collared lizard
- **Atmosphere:** Crisp sun with a drifting single cloud
- **Silly moment:** A cloud tries to fit through the arch, gets stuck, holds its breath and pops through
- **Construction (carve):** A solid red fin is rubbed away from the middle until the hole opens and light floods the frame
- **Celebration kit:** Red sand, cloud puffs, juniper berries
- **Unlock message:** "Somebody forgot to fill in the middle."
- **Park fact:** More than 2,000 natural stone arches have been recorded here, the densest collection anywhere.
- **Crest variation:** arch
- **Complexity:** Tier 1, simple (7.6 s)
- **Hidden hopper:** On top of the arch's left foot
- **Review flag:** Do not copy the license-plate view of Delicate Arch.

### № 17 Bryce Canyon

`bryce-canyon` · Utah · established as a national park 1928-02-25

- **Plate:** `BRYCE CANYON` (class L1)
- **Primary motif:** A crowd of orange hoodoos in an amphitheatre
- **Secondary motif:** A small arched window cut through a fin
- **Palette:** Sky `#7FB0D8` · Light `#FFF1DE` · Mid `#F08A4B` · Deep `#5A2A22` · Pop `#F6C7A6`
- **Landscape language:** Dense rank of vertical spires with pale tops and glowing sides
- **Wildlife or plant:** Utah prairie dog
- **Atmosphere:** Dusting of snow on orange rock
- **Silly moment:** The hoodoos shuffle together as if for a group photo and one at the back hops up to be seen
- **Construction (drip):** Wet clay drips upside down into spires, each gets a hard little cap with a tap
- **Celebration kit:** Orange clay beads, snow puffs, pine needles
- **Unlock message:** "You have joined the crowd of hoodoos."
- **Park fact:** Bryce Canyon has the largest concentration of hoodoos on Earth.
- **Crest variation:** mesa
- **Complexity:** Tier 2, standard (8.6 s)
- **Hidden hopper:** Wearing a hoodoo cap, third row
- **Review flag:** Hoodoos have meaning in Paiute tradition. Keep them as rocks: no faces and no spirits.

### № 31 Canyonlands

`canyonlands` · Utah · established as a national park 1964-09-12

- **Plate:** `CANYONLANDS` (class L1)
- **Primary motif:** Two rivers meeting in a Y deep inside layered canyons
- **Secondary motif:** Stair-step mesas running to the horizon
- **Palette:** Sky `#8E7FB0` · Light `#FFF3DF` · Mid `#B4552F` · Deep `#3B1E22` · Pop `#3D8C84`
- **Landscape language:** View from above: concentric canyon rims like a contour map
- **Wildlife or plant:** Bighorn sheep
- **Atmosphere:** Long evening shadow climbing the walls
- **Silly moment:** A tiny rafter at the meeting of the rivers flips a coin to choose, and drops it in the water
- **Construction (carve):** Contour lines are cut one level at a time, deeper and deeper, until two rivers run in and join
- **Celebration kit:** Paper contour strips, sandstone chips, river ribbons
- **Unlock message:** "A map that goes down instead of across."
- **Park fact:** The Colorado and Green rivers meet in the heart of this park.
- **Crest variation:** mesa
- **Complexity:** Tier 2, standard (8.6 s)
- **Hidden hopper:** Sitting at the exact point where the rivers join

### № 35 Capitol Reef

`capitol-reef` · Utah · established as a national park 1971-12-18

- **Plate:** `CAPITOL REEF` (class L1)
- **Primary motif:** A giant tilted wrinkle of striped rock
- **Secondary motif:** A fruit orchard branch heavy with cherries
- **Palette:** Sky `#9CC6D9` · Light `#FFF5E2` · Mid `#C97B4A` · Deep `#43261F` · Pop `#E8798C`
- **Landscape language:** Diagonal rock bands across the whole window, orchard green at the base
- **Wildlife or plant:** Fremont cottonwoods and fruit blossom
- **Atmosphere:** Blossom drifting on a warm breeze
- **Silly moment:** A cherry falls, rolls down every single stripe of the rock with a xylophone note each, and lands in a pie
- **Construction (unfold):** Flat striped cloth is shoved from one side and buckles into a stone fold that keeps its shape
- **Celebration kit:** Blossom petals, cherries, striped ribbons
- **Unlock message:** "The Earth wrinkled. Someone planted cherries."
- **Park fact:** The Waterpocket Fold, a wrinkle in the Earth's crust, runs for nearly 100 miles.
- **Crest variation:** wave
- **Complexity:** Tier 2, standard (8.6 s)
- **Hidden hopper:** On a cherry stem
- **Review flag:** Fremont petroglyphs are here. Never reproduce or imitate them.

### № 14 Grand Canyon

`grand-canyon` · Arizona · established as a national park 1919-02-26

- **Plate:** `GRAND CANYON` (class L1)
- **Primary motif:** Endless layered canyon walls receding into violet haze
- **Secondary motif:** A raven riding the wind at the rim
- **Palette:** Sky `#F9B384` · Light `#FFEFD8` · Mid `#B8503C` · Deep `#3A1F2B` · Pop `#4C7FA8`
- **Landscape language:** Seven or more overlapping rims in red, cream, green-grey and violet; a hair-thin river
- **Wildlife or plant:** Raven
- **Atmosphere:** Cloud shadow racing over the layers
- **Silly moment:** The raven drops a pebble and leans over to listen. The celebration starts and the tiny clack only arrives at the end
- **Construction (carve):** A flat plain is cut layer by layer in time with a low drum, each cut revealing an older colour
- **Celebration kit:** Coloured strata strips, dark feathers, dust gold
- **Unlock message:** "It is bigger than that. Yes, still bigger."
- **Park fact:** The canyon follows the Colorado River for 277 miles and reaches about a mile deep.
- **Crest variation:** mesa
- **Complexity:** Tier 3, complex (9.6 s)
- **Hidden hopper:** On the rim, listening beside the raven

### № 07 Mesa Verde

`mesa-verde` · Colorado · established as a national park 1906-06-29

- **Plate:** `MESA VERDE` (class M1)
- **Primary motif:** A great sandstone alcove sheltering stone walls and square towers, seen from respectful distance
- **Secondary motif:** Pinyon and juniper along the mesa top
- **Palette:** Sky `#D8B98C` · Light `#FBF1DA` · Mid `#A9714B` · Deep `#35241F` · Pop `#6E8F5E`
- **Landscape language:** Dark overhang as a broad brow, warm lit masonry within, green mesa above
- **Wildlife or plant:** Wild turkey and pinyon pine
- **Atmosphere:** Late sun reaching slowly into the alcove
- **Silly moment:** Out on the mesa top, a wild turkey struts along the rim with great importance and trips on a pinecone
- **Construction (stack):** Shaped sandstone blocks are laid course by course, quietly and carefully, then evening light enters the alcove
- **Celebration kit:** Juniper berries, pinyon needles, warm light motes
- **Unlock message:** "Many hands built this. Walk gently."
- **Park fact:** The park protects nearly 600 cliff dwellings built by Ancestral Pueblo people.
- **Crest variation:** mesa
- **Complexity:** Tier 2, standard (8.6 s)
- **Hidden hopper:** On a pinyon branch, never on the dwellings
- **Review flag:** Quiet mode park. The gag stays on the mesa top, never at the dwellings. No figures, kivas, pottery patterns or rock art. Seek Pueblo review.

### № 30 Petrified Forest

`petrified-forest` · Arizona · established as a national park 1962-12-09

- **Plate:** `PETRIFIED / FOREST` (class T2)
- **Primary motif:** The cut end of a stone log, glittering with crystal colours
- **Secondary motif:** Striped lavender and grey badlands
- **Palette:** Sky `#D9A5B3` · Light `#FFF4E6` · Mid `#8C6BA0` · Deep `#38253F` · Pop `#D9A021`
- **Landscape language:** Broken log segments like fallen columns across pastel hills
- **Wildlife or plant:** A Triassic crocodile-like reptile, only as a shadow
- **Atmosphere:** Clear dry light and a small dust devil
- **Silly moment:** The shadow of a log quietly walks off on four short legs, then returns to being a log
- **Construction (freeze):** A brown wooden log turns to crystal ring by ring, from bark to heart, chiming as it goes
- **Celebration kit:** Quartz shards, lavender dust, amber chips
- **Unlock message:** "These trees are rocks now. Take only the badge."
- **Park fact:** The colourful logs here are trees that lived more than 200 million years ago, now mostly quartz.
- **Crest variation:** horizon
- **Complexity:** Tier 2, standard (8.6 s)
- **Hidden hopper:** Frozen in a crystal at the log's edge

### № 15 Zion

`zion` · Utah · established as a national park 1919-11-19

- **Plate:** `ZION` (class S1)
- **Primary motif:** Towering red canyon walls closing over a green river
- **Secondary motif:** Hanging gardens of fern and columbine on a weeping wall
- **Palette:** Sky `#A9D3E0` · Light `#FFF1DC` · Mid `#C7583B` · Deep `#40211E` · Pop `#4F9D69`
- **Landscape language:** Seen from the river, looking up: walls left and right, slot of sky at the top
- **Wildlife or plant:** Canyon wren and golden columbine
- **Atmosphere:** Spring water weeping out of the rock
- **Silly moment:** A tiny hiker wades in with a stick, steps in a deeper bit, and only the hat floats on
- **Construction (drip):** Water beads drip down red walls and wherever they land a fern uncurls, until green lines the river
- **Celebration kit:** Columbine petals, water beads, red dust
- **Unlock message:** "Walk in the river. It's the trail."
- **Park fact:** In the Narrows, canyon walls rise about 1,000 feet above a river that serves as the trail.
- **Crest variation:** arch
- **Complexity:** Tier 2, standard (8.6 s)
- **Hidden hopper:** On the floating hat

## Desert Southwest (6 parks)

### № 26 Big Bend

`big-bend` · Texas · established as a national park 1944-06-12

- **Plate:** `BIG BEND` (class S1)
- **Primary motif:** A river sweeping in a huge U through a limestone canyon
- **Secondary motif:** A greater roadrunner mid-stride
- **Palette:** Sky `#3B4A7A` · Light `#F9EBCF` · Mid `#B9774A` · Deep `#1F2036` · Pop `#E8553F`
- **Landscape language:** Canyon slot at the left, desert flats, blocky mountains, giant star field above
- **Wildlife or plant:** Roadrunner and ocotillo in red bloom
- **Atmosphere:** Exceptionally dark sky with thick stars
- **Silly moment:** The roadrunner sprints around the river bend so fast it has to run back for its own shadow
- **Construction (carve):** The river draws one bold bend and the canyon walls are cut to follow it
- **Celebration kit:** Stars, ocotillo blooms, dust puffs
- **Unlock message:** "The river turned. So did your whole week."
- **Park fact:** Big Bend has some of the darkest night skies of any national park in the lower 48 states.
- **Crest variation:** mesa
- **Complexity:** Tier 2, standard (8.6 s)
- **Hidden hopper:** On an ocotillo tip
- **Review flag:** The roadrunner must be a naturalistic bird, not a cartoon homage.

### № 19 Carlsbad Caverns

`carlsbad-caverns` · New Mexico · established as a national park 1930-05-14

- **Plate:** `CARLSBAD / CAVERNS` (class T2)
- **Primary motif:** A spiral of bats leaving a cave mouth at dusk
- **Secondary motif:** Stalagmite columns lit from below in gold
- **Palette:** Sky `#E98E6B` · Light `#F7E7C6` · Mid `#A67C52` · Deep `#191320` · Pop `#6C5BA7`
- **Landscape language:** Dark cave interior in the lower half, sunset opening at the top
- **Wildlife or plant:** Brazilian free-tailed bat
- **Atmosphere:** Slow drip, glow, dust in a light beam
- **Silly moment:** The bats form a perfect spiral except one, who goes the wrong way, says sorry to everyone, and joins in
- **Construction (drip):** Drips land in darkness and each one raises a golden column; the last drip opens the ceiling and the bats pour out
- **Celebration kit:** Bat silhouettes, gold drips, mineral sparkles
- **Unlock message:** "Mind your head. Mind the bats."
- **Park fact:** The Big Room is the largest single cave chamber by volume in North America.
- **Crest variation:** grotto
- **Complexity:** Tier 3, complex (9.6 s)
- **Hidden hopper:** On top of a small stalagmite

### № 64 Chiricahua

`chiricahua` · Arizona · established as a national park 2026-10-20

- **Plate:** `CHIRICAHUA` (class M1)
- **Primary motif:** Hundreds of balanced grey-gold rock columns on a wooded slope
- **Secondary motif:** An elegant trogon, red and green, on an oak branch
- **Palette:** Sky `#F2D06B` · Light `#FFF7E0` · Mid `#8E9B6B` · Deep `#34302B` · Pop `#C65B7C`
- **Landscape language:** Lichen-green stone pillars among oaks and pines, not red rock
- **Wildlife or plant:** Trogon, coati and Mexican jays
- **Atmosphere:** Monsoon cloud with sunlight under it
- **Silly moment:** A coati walks along the column tops, tail straight up; every rock wobbles, none fall, and it looks surprised too
- **Construction (stack):** Stones hop onto each other into columns, each wobbling, and the last tiny rock balances on the crest
- **Celebration kit:** Lichen flakes, bright feathers, monsoon drops
- **Unlock message:** "Every rock held still for you. Barely."
- **Park fact:** Redesignated on October 20, 2026, Chiricahua is the 64th US national park.
- **Crest variation:** mesa
- **Complexity:** Tier 2, standard (8.6 s)
- **Hidden hopper:** Holding up the smallest balanced rock
- **Review flag:** Chiricahua Apache homeland. No Apache figures, dress or symbols, and no Old West clichés.

### № 36 Guadalupe Mountains

`guadalupe-mountains` · Texas · established as a national park 1972-09-30

- **Plate:** `GUADALUPE / MOUNTAINS` (class T2)
- **Primary motif:** A blunt pale limestone prow rising over the desert
- **Secondary motif:** Maple leaves turned scarlet in a hidden canyon
- **Palette:** Sky `#F1C9A5` · Light `#FFF6E4` · Mid `#C2A878` · Deep `#3A3330` · Pop `#F07A63`
- **Landscape language:** Flat salt desert, one massive cliff; ghost reef shapes hidden within its layers
- **Wildlife or plant:** Bigtooth maple
- **Atmosphere:** Strong wind with streaming cloud
- **Silly moment:** Wind takes a hiker's hat, blows it once around the cliff, and puts it back on the wrong way round
- **Construction (rise):** A coral reef builds underwater, the sea drains out of the window, and the reef is left standing as a mountain
- **Celebration kit:** Scarlet leaves, fossil spirals, sand streaks
- **Unlock message:** "You climbed a reef. The sea left early."
- **Park fact:** These mountains are part of a fossil reef formed in a sea more than 260 million years ago.
- **Crest variation:** horizon
- **Complexity:** Tier 1, simple (7.6 s)
- **Hidden hopper:** Tucked in a fossil spiral
- **Date note:** Uses the 1972 establishment, not the 1966 authorization.

### № 52 Saguaro

`saguaro` · Arizona · established as a national park 1994-10-14

- **Plate:** `SAGUARO` (class S1)
- **Primary motif:** One tall many-armed saguaro against a banded sunset
- **Secondary motif:** A Gila woodpecker looking out of a hole in the trunk
- **Palette:** Sky `#F58F5C` · Light `#FFF0CF` · Mid `#5E8C4A` · Deep `#2C2333` · Pop `#D43F6B`
- **Landscape language:** Cactus forest on rolling desert, flat shapes, sunset stripes
- **Wildlife or plant:** Saguaro, Gila woodpecker, prickly pear
- **Atmosphere:** Big striped dusk with a warm afterglow
- **Silly moment:** The woodpecker pops out of the wrong hole, looks around, ducks in, and pops out of the right one
- **Construction (grow):** The cactus grows from a thumb-sized sprout; the arms arrive one at a time, each with a soft pop
- **Celebration kit:** White cactus blossoms, sunset ribbons, tiny spines as stars
- **Unlock message:** "Arms take 50 years. You were just in time."
- **Park fact:** A saguaro may take 50 to 75 years or longer to grow its first arm.
- **Crest variation:** horizon
- **Complexity:** Tier 1, simple (7.6 s)
- **Hidden hopper:** In the lower woodpecker hole
- **Review flag:** Saguaros are honored by the Tohono Oʼodham. The gag stays with the bird, not the cactus.

### № 62 White Sands

`white-sands` · New Mexico · established as a national park 2019-12-20

- **Plate:** `WHITE SANDS` (class L1)
- **Primary motif:** Bright white dunes with violet shadows
- **Secondary motif:** A single soaptree yucca standing tall on a dune pedestal
- **Palette:** Sky `#C9B6DD` · Light `#FFFFFF` · Mid `#E9E4EE` · Deep `#3D3557` · Pop `#F2A65A`
- **Landscape language:** Almost no detail: white, lilac and one dark plant
- **Wildlife or plant:** Bleached earless lizard, white on white
- **Atmosphere:** Pastel twilight with a huge moon
- **Silly moment:** The empty dune blinks. It was a white lizard the whole time
- **Construction (drift):** The window starts pure white; shadows drift in and turn blankness into dunes
- **Celebration kit:** White sparkles, lilac ribbons, moon flecks
- **Unlock message:** "Not snow. Don't put it in your drink."
- **Park fact:** This is the world's largest gypsum dunefield, about 275 square miles.
- **Crest variation:** horizon
- **Complexity:** Tier 1, simple (7.6 s)
- **Hidden hopper:** White on white, hardest one in the set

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
- **Crest variation:** mesa
- **Complexity:** Tier 2, standard (8.6 s)
- **Hidden hopper:** Beside the last burrow
- **Review flag:** Lakota homeland. The South Unit is Oglala Lakota land with sacred sites: never show or mention Stronghold Table. Use North Unit scenery only. Never show a chase

### № 56 Cuyahoga Valley

`cuyahoga-valley` · Ohio · established as a national park 2000-10-11

- **Plate:** `CUYAHOGA / VALLEY` (class T2)
- **Primary motif:** A bridal-veil waterfall over layered shale, with a red covered bridge
- **Secondary motif:** A great blue heron on its nest
- **Palette:** Sky `#CFE0C3` · Light `#FBF5DE` · Mid `#5F9355` · Deep `#2C3527` · Pop `#D2562F`
- **Landscape language:** Soft green valley, river, towpath and farm fields; gentle and lived-in
- **Wildlife or plant:** Great blue heron
- **Atmosphere:** Low morning river mist
- **Silly moment:** A heron carries a stick far too long for the bridge, gets stopped at the entrance, and thinks about it
- **Construction (stitch):** The valley is quilted from fabric patches with running stitches; the river is one blue thread pulled tight
- **Celebration kit:** Maple leaves, fabric scraps, blue thread
- **Unlock message:** "The river came back. So did the herons."
- **Park fact:** The Towpath Trail here follows the historic route of the Ohio & Erie Canal.
- **Crest variation:** canopy
- **Complexity:** Tier 2, standard (8.6 s)
- **Hidden hopper:** On the covered bridge roof

### № 60 Gateway Arch

`gateway-arch` · Missouri · established as a national park 2018-02-22

- **Plate:** `GATEWAY ARCH` (class L1)
- **Primary motif:** The gleaming steel arch seen from its foot, curving out over the city
- **Secondary motif:** A river towboat on the brown Mississippi
- **Palette:** Sky `#F4B6A6` · Light `#FFF7EC` · Mid `#9FB1BF` · Deep `#26344A` · Pop `#EE6C7C`
- **Landscape language:** Built landscape: clean curve, small skyline, river; the only non-wild park
- **Wildlife or plant:** Mississippi kite riding the wind
- **Atmosphere:** Sunset sliding along polished steel
- **Silly moment:** Two halves of the arch rise and miss each other by an inch; both pause, shuffle over, and click
- **Construction (rise):** Steel triangles rise from both feet and meet at the top, and the keystone drops in to lock the frame
- **Celebration kit:** Steel glints, river ripples, city-window confetti
- **Unlock message:** "Two halves, one perfect meeting. Nicely timed."
- **Park fact:** At 630 feet, the Gateway Arch is the tallest human-made monument in the United States.
- **Crest variation:** arch
- **Complexity:** Tier 2, standard (8.6 s)
- **Hidden hopper:** In a window at the very top
- **Review flag:** Avoid heroic settler imagery. The dedication concerns westward expansion, which cost Native nations their land, and the Old Courthouse is where the Scotts' freedom suit began.

### № 61 Indiana Dunes

`indiana-dunes` · Indiana · established as a national park 2019-02-15

- **Plate:** `INDIANA DUNES` (class L1)
- **Primary motif:** A grassy dune stepping down to an inland sea
- **Secondary motif:** A steel-blue skyline dot far across the lake
- **Palette:** Sky `#F9D8A0` · Light `#FFF6DC` · Mid `#E3C27A` · Deep `#2F4250` · Pop `#8CCB8F`
- **Landscape language:** Marram grass, sand, freshwater waves, black oak; beach holiday mood
- **Wildlife or plant:** Sandhill cranes and marram grass
- **Atmosphere:** Lake breeze with quick little waves
- **Silly moment:** The sand squeaks under a tiny beachgoer. They stop. They step again. Squeak. They are delighted
- **Construction (drift):** Waves wash in left to right, each leaving a strip of sand, grass, then dune
- **Celebration kit:** Beach-ball dots, grass blades, lake sparkles
- **Unlock message:** "An ocean without the salt."
- **Park fact:** The park runs along about 15 miles of Lake Michigan's southern shore.
- **Crest variation:** wave
- **Complexity:** Tier 1, simple (7.6 s)
- **Hidden hopper:** On a blade of marram grass

### № 24 Isle Royale

`isle-royale` · Michigan · established as a national park 1940-04-03

- **Plate:** `ISLE ROYALE` (class M1)
- **Primary motif:** A forested island shaped by long parallel ridges in a cold dark lake
- **Secondary motif:** A moose and a wolf facing each other from opposite shores
- **Palette:** Sky `#7FA0A8` · Light `#EFF3E9` · Mid `#3F6B5C` · Deep `#162A2E` · Pop `#E9B44C`
- **Landscape language:** Island seen from the water in fog, spruce silhouettes, lighthouse glint
- **Wildlife or plant:** Wolf and moose
- **Atmosphere:** Heavy lake fog that lifts
- **Silly moment:** A swimming moose passes a canoe. Both parties nod
- **Construction (rise):** The island surfaces from fog like a whale's back, and spruce trees spring up along each ridge
- **Celebration kit:** Fog wisps, spruce tips, greenstone-coloured chips
- **Unlock message:** "Hard to reach. Harder to leave."
- **Park fact:** Scientists have studied the wolves and moose on this island since 1958.
- **Crest variation:** canopy
- **Complexity:** Tier 2, standard (8.6 s)
- **Hidden hopper:** In the bow of the canoe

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
- **Crest variation:** horizon
- **Complexity:** Tier 2, standard (8.6 s)
- **Hidden hopper:** On a tall grass stem near the foal
- **Review flag:** No portrait or caricature of Roosevelt. Horses live only in the South Unit, so use South Unit scenery and no cannonball stones. Tribal connections to check

### № 37 Voyageurs

`voyageurs` · Minnesota · established as a national park 1975-04-08

- **Plate:** `VOYAGEURS` (class M1)
- **Primary motif:** A pale wooden canoe on black water beneath northern lights
- **Secondary motif:** A common loon with its checkerboard back
- **Palette:** Sky `#23395B` · Light `#EAF2E3` · Mid `#3F7D74` · Deep `#121F30` · Pop `#A6E05A`
- **Landscape language:** Low pine islands scattered on glassy lakes, sky doubled below
- **Wildlife or plant:** Common loon
- **Atmosphere:** Northern lights mirrored in the lake
- **Silly moment:** The loon calls; its reflection answers a beat late and slightly off key
- **Construction (stitch):** Threads of aurora stitch the islands to the sky, then pull tight to bring the scene together
- **Celebration kit:** Green light threads, birch leaves, water rings
- **Unlock message:** "Leave the car. Bring the paddle."
- **Park fact:** More than a third of this park is water, and much of it can only be reached by boat.
- **Crest variation:** canopy
- **Complexity:** Tier 2, standard (8.6 s)
- **Hidden hopper:** On the canoe paddle
- **Review flag:** Ojibwe homeland. Do not depict traditional canoe makers or decorate the canoe.

### № 06 Wind Cave

`wind-cave` · South Dakota · established as a national park 1903-01-09

- **Plate:** `WIND CAVE` (class M1)
- **Primary motif:** A honeycomb of boxwork crystal fins on a cave ceiling
- **Secondary motif:** Mixed-grass prairie rippling on top of the ground
- **Palette:** Sky `#D7C48A` · Light `#FFF4DA` · Mid `#A8643F` · Deep `#2A1C1A` · Pop `#5D93A6`
- **Landscape language:** Two storeys: sunny prairie above, lantern-lit lattice below
- **Wildlife or plant:** Bison above, nothing but lattice below
- **Atmosphere:** The cave breathing in and out
- **Silly moment:** The cave breathes in and takes a plain felt hat with it; it breathes out and returns two
- **Construction (unfold):** Thin paper fins fold out into a honeycomb lattice and prairie grass unrolls across the top
- **Celebration kit:** Boxwork cells, grass blades, tiny hats
- **Unlock message:** "The cave breathed out. It knew you were here."
- **Park fact:** Wind Cave holds most of the world's known boxwork, a rare honeycomb-like formation.
- **Crest variation:** grotto
- **Complexity:** Tier 2, standard (8.6 s)
- **Hidden hopper:** In one cell of the boxwork
- **Review flag:** Sacred to the Lakota as a place of emergence. Do not reference the story, and use a plain hat, not an NPS uniform hat.

## Appalachia & the East (7 parks)

### № 13 Acadia

`acadia` · Maine · established as a national park 1919-02-26

- **Plate:** `ACADIA` (class S1)
- **Primary motif:** Pink granite steps descending into crashing surf
- **Secondary motif:** A lighthouse beam above the spruce line
- **Palette:** Sky `#F8B8A5` · Light `#FFF5E4` · Mid `#6D8FA0` · Deep `#26313F` · Pop `#EB6A5E`
- **Landscape language:** Blocky pink rock, dark spruce, cold blue sea at sunrise
- **Wildlife or plant:** Common eider and wild blueberry
- **Atmosphere:** Fog rolling off, first sun
- **Silly moment:** A wave crashes, and when it clears there is a surprised lobster on the top step
- **Construction (stack):** Granite blocks slide and stack from the sea up, and a wave slaps each one flush
- **Celebration kit:** Sea spray, blueberries, spruce tips
- **Unlock message:** "First light, coast to coast. Good morning."
- **Park fact:** For part of the year, Cadillac Mountain is among the first places in the US to see the sunrise.
- **Crest variation:** wave
- **Complexity:** Tier 1, simple (7.6 s)
- **Hidden hopper:** On the lighthouse railing
- **Review flag:** Invent the lighthouse; do not trace Bass Harbor Head.

### № 57 Congaree

`congaree` · South Carolina · established as a national park 2003-11-10

- **Plate:** `CONGAREE` (class M1)
- **Primary motif:** Flared bald cypress trunks standing in tea-coloured water
- **Secondary motif:** Clusters of knobbly cypress knees
- **Palette:** Sky `#3E4F3C` · Light `#F0EBCB` · Mid `#7A7F4C` · Deep `#1A2119` · Pop `#F5D547`
- **Landscape language:** Flooded forest, mirror water, no horizon at all
- **Wildlife or plant:** Synchronous fireflies, barred owl
- **Atmosphere:** Fireflies pulsing in unison
- **Silly moment:** All the fireflies blink together. One blinks late. All of them turn to look at it
- **Construction (grow):** Knees poke up through the water, trunks swell from them, and fireflies light the crest
- **Celebration kit:** Firefly dots, amber ripples, cypress leaves
- **Unlock message:** "The swamp turned the lights on for you."
- **Park fact:** Congaree protects the largest intact old-growth bottomland hardwood forest left in the southeastern US.
- **Crest variation:** canopy
- **Complexity:** Tier 2, standard (8.6 s)
- **Hidden hopper:** On a cypress knee, faintly glowing

### № 20 Great Smoky Mountains

`great-smoky-mountains` · Tennessee, North Carolina · established as a national park 1934-06-15

- **Plate:** `GREAT SMOKY / MOUNTAINS` (class T2)
- **Primary motif:** Rounded blue ridges fading one behind another into haze
- **Secondary motif:** A black bear cub in a tulip tree
- **Palette:** Sky `#BCC9E2` · Light `#F7F3E6` · Mid `#6A7FA8` · Deep `#2A3350` · Pop `#D9573F`
- **Landscape language:** Soft, low, layered horizontals; never pointed peaks
- **Wildlife or plant:** Black bear and salamander
- **Atmosphere:** Blue mist rising from the hollows
- **Silly moment:** A cub climbs to the crest of the badge, bumps it crooked, looks guilty, and pushes it straight
- **Construction (unfold):** Ridges unroll like long blue paper waves from back to front, each breathing out mist
- **Celebration kit:** Mist puffs, tulip-tree leaves, tiny salamanders
- **Unlock message:** "The smoke is just the trees breathing."
- **Park fact:** About 30 species of salamander live here, one of the most varied groups anywhere.
- **Crest variation:** gable
- **Complexity:** Tier 2, standard (8.6 s)
- **Hidden hopper:** On a salamander's back

### № 16 Hot Springs

`hot-springs` · Arkansas · established as a national park 1921-03-04

- **Plate:** `HOT SPRINGS` (class M1)
- **Primary motif:** An elegant tiled bathhouse front with steam curling from its windows
- **Secondary motif:** A stone fountain running with hot water
- **Palette:** Sky `#E7D3C0` · Light `#FFF8EA` · Mid `#6FA7A5` · Deep `#3A2E36` · Pop `#C76B4A`
- **Landscape language:** Town and forest together: striped awnings, tile, magnolia, wooded hill
- **Wildlife or plant:** Magnolia blossom and a wren
- **Atmosphere:** Curling, polite steam
- **Silly moment:** A wren tests the fountain with one toe, approves, and settles in with a tiny towel
- **Construction (pour):** Tiles click down in a pattern, taps turn, and warm water fills the window as steam becomes the crest
- **Celebration kit:** Tile chips, steam curls, magnolia petals
- **Unlock message:** "You've earned a soak."
- **Park fact:** The springs here were set aside for public use in 1832, forty years before Yellowstone.
- **Crest variation:** wave
- **Complexity:** Tier 2, standard (8.6 s)
- **Hidden hopper:** On the edge of the fountain

### № 25 Mammoth Cave

`mammoth-cave` · Kentucky · established as a national park 1941-07-01

- **Plate:** `MAMMOTH CAVE` (class L1)
- **Primary motif:** A lantern lighting a vast smooth oval passage
- **Secondary motif:** A tangled line of passages drawn like a scribbled map
- **Palette:** Sky `#5A4A42` · Light `#F3E3BF` · Mid `#9A7450` · Deep `#1C1715` · Pop `#E8A33D`
- **Landscape language:** Rounded tunnels leading into more tunnels, warm lantern light against brown-black
- **Wildlife or plant:** Eyeless cavefish
- **Atmosphere:** Lantern flicker and long moving shadows
- **Silly moment:** The map line keeps drawing itself past the edge of the frame until the frame clears its throat and it comes back
- **Construction (carve):** A lantern moves through blackness and the passage is carved wherever the light touches
- **Celebration kit:** Lantern sparks, map-line ribbons, pale little fish
- **Unlock message:** "Still not finished exploring. Neither are you."
- **Park fact:** Mammoth Cave is the longest known cave system in the world, with more than 420 miles mapped.
- **Crest variation:** grotto
- **Complexity:** Tier 2, standard (8.6 s)
- **Hidden hopper:** Just at the edge of the lantern light
- **Review flag:** The cave's first famous guides were enslaved men, including Stephen Bishop. Treat that history in park facts, never as a gag.

### № 63 New River Gorge

`new-river-gorge` · West Virginia · established as a national park 2020-12-27

- **Plate:** `NEW RIVER / GORGE` (class T2)
- **Primary motif:** A long steel arch bridge spanning a deep green gorge
- **Secondary motif:** A raft punching through whitewater
- **Palette:** Sky `#B5D2C6` · Light `#F9F5E3` · Mid `#4C8A5C` · Deep `#24332F` · Pop `#E2703A`
- **Landscape language:** Gorge in dense leaf green, bridge as one strong curve near the top
- **Wildlife or plant:** Peregrine falcon and rhododendron
- **Atmosphere:** Morning fog filling the gorge, bridge floating above it
- **Silly moment:** The raft hits a wave and everyone aboard switches seats in mid-air
- **Construction (stitch):** Girders are riveted stitch by stitch from both rims until they meet, then fog drops away to show the drop
- **Celebration kit:** Rivets, rhododendron petals, whitewater beads
- **Unlock message:** "The New River is ancient. It's a whole thing."
- **Park fact:** Despite its name, the New River is thought to be among the oldest rivers on the continent.
- **Crest variation:** arch
- **Complexity:** Tier 2, standard (8.6 s)
- **Hidden hopper:** Halfway across the bridge

### № 21 Shenandoah

`shenandoah` · Virginia · established as a national park 1935-12-26

- **Plate:** `SHENANDOAH` (class L1)
- **Primary motif:** A ridge road winding through blazing autumn trees
- **Secondary motif:** A stone overlook wall with a view of the valley
- **Palette:** Sky `#F3C27B` · Light `#FFF5DE` · Mid `#C8642E` · Deep `#3A2B25` · Pop `#5C7FA3`
- **Landscape language:** Warm quilted hills, one curving road, blue valley beyond
- **Wildlife or plant:** White-tailed deer and red oak
- **Atmosphere:** Falling leaves on a slow breeze
- **Silly moment:** One leaf refuses to fall. A breeze tries twice. A deer looks up. It falls on the deer's nose
- **Construction (stitch):** Leaves gather and stitch themselves into a hillside quilt with the road as the seam
- **Celebration kit:** Red, amber and gold leaves, acorns, thread ends
- **Unlock message:** "Drive slow. The leaves insist."
- **Park fact:** Skyline Drive follows the crest of the Blue Ridge for 105 miles.
- **Crest variation:** canopy
- **Complexity:** Tier 1, simple (7.6 s)
- **Hidden hopper:** Riding a falling leaf

## South Florida & Caribbean (4 parks)

### № 41 Biscayne

`biscayne` · Florida · established as a national park 1980-06-28

- **Plate:** `BISCAYNE` (class S1)
- **Primary motif:** Mangrove roots reaching down through clear turquoise water
- **Secondary motif:** A leaning old shipwreck timber hosting coral
- **Palette:** Sky `#8ADAD9` · Light `#FCFBEA` · Mid `#1FA5B5` · Deep `#0F3B52` · Pop `#FF7F6A`
- **Landscape language:** Almost all underwater, only a thin strip of sky at the top
- **Wildlife or plant:** Manatee, parrotfish, red mangrove
- **Atmosphere:** Rippling light nets on the sea floor
- **Silly moment:** A manatee drifts slowly into the badge, bumps it, and drifts just as slowly back out
- **Construction (drift):** Sand settles through the water, roots walk down into it, and fish school into the plate border
- **Celebration kit:** Bubbles, parrotfish scales, coral sprigs
- **Unlock message:** "Most of this park is wet. Dive in."
- **Park fact:** About 95 percent of this park is water.
- **Crest variation:** wave
- **Complexity:** Tier 2, standard (8.6 s)
- **Hidden hopper:** Inside a bubble

### № 51 Dry Tortugas

`dry-tortugas` · Florida · established as a national park 1992-10-26

- **Plate:** `DRY TORTUGAS` (class L1)
- **Primary motif:** A six-sided brick fort alone on a tiny island in open sea
- **Secondary motif:** A sea turtle passing beneath
- **Palette:** Sky `#7CC9E6` · Light `#FFF7E2` · Mid `#D07B5A` · Deep `#16405B` · Pop `#F4D35E`
- **Landscape language:** Graphic geometry: hexagon of brick, ring of moat, endless blue
- **Wildlife or plant:** Loggerhead sea turtle, frigatebird
- **Atmosphere:** Dazzling flat noon light and sea glitter
- **Silly moment:** A seaplane drops off one traveller with an enormous suitcase, and a turtle overtakes them
- **Construction (stack):** Bricks click into a hexagon from above, water fills the moat, and the sea spreads outward
- **Celebration kit:** Tiny bricks, sea glitter, turtle-shell plates
- **Unlock message:** "Seventy miles out. Worth the boat."
- **Park fact:** Fort Jefferson was built from more than 16 million bricks, about 70 miles west of Key West.
- **Crest variation:** horizon
- **Complexity:** Tier 2, standard (8.6 s)
- **Hidden hopper:** On one brick, slightly out of line
- **Review flag:** Enslaved people helped build the fort and it later held prisoners. Keep gags on the water, not at the fort.

### № 27 Everglades

`everglades` · Florida · established as a national park 1947-12-06

- **Plate:** `EVERGLADES` (class M1)
- **Primary motif:** Sawgrass prairie flooded to the horizon with one cypress dome
- **Secondary motif:** A roseate spoonbill in flight
- **Palette:** Sky `#F7C6A3` · Light `#FDF6DF` · Mid `#8FA65A` · Deep `#26392F` · Pop `#E3557A`
- **Landscape language:** River of grass: horizontal strokes, cloud reflections, no height at all
- **Wildlife or plant:** Alligator, roseate spoonbill, sawgrass
- **Atmosphere:** Towering afternoon cloud reflected in still water
- **Silly moment:** A log blinks. The spoonbill standing on it gives the user a look, and stays where it is
- **Construction (grow):** Sawgrass grows in from both sides in long strokes and parts slowly to let the water through
- **Celebration kit:** Pink feathers, grass blades, water rings
- **Unlock message:** "It's a river. It's grass. It's both."
- **Park fact:** South Florida is the only place where alligators and crocodiles live side by side in the wild.
- **Crest variation:** horizon
- **Complexity:** Tier 2, standard (8.6 s)
- **Hidden hopper:** On a sawgrass blade, well away from the log
- **Review flag:** Miccosukee and Seminole homeland. No patchwork imitation.
- **Date note:** Uses the 1947 establishment; some lists use the 1934 authorization.

### № 28 Virgin Islands

`virgin-islands` · U.S. Virgin Islands · established as a national park 1956-08-02

- **Plate:** `VIRGIN / ISLANDS` (class T2)
- **Primary motif:** A curved white bay between green hills with a small cay in the middle
- **Secondary motif:** A green sea turtle grazing over seagrass
- **Palette:** Sky `#FFD58A` · Light `#FFF9E8` · Mid `#25B7A8` · Deep `#1B4356` · Pop `#F26B4E`
- **Landscape language:** Crescent beach shape, layered turquoise bands, green headlands
- **Wildlife or plant:** Green sea turtle, brown pelican
- **Atmosphere:** Passing sun-shower with a rainbow
- **Silly moment:** A pelican dives with great style, comes up with a snorkel, and is thrilled
- **Construction (unfold):** Turquoise bands fan open like a paper fan and the beach lands as the fan's rim
- **Celebration kit:** Seagrape leaves, shell bits, sun drops
- **Unlock message:** "The water is showing off."
- **Park fact:** Trunk Bay has an underwater snorkel trail with signs along the reef.
- **Crest variation:** wave
- **Complexity:** Tier 1, simple (7.6 s)
- **Hidden hopper:** On the pelican's snorkel
- **Review flag:** Taíno petroglyphs and sugar-estate ruins, worked by enslaved people, are here. Never used as decoration.
