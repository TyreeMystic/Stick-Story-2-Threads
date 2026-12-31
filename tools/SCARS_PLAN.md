# The big Scars update

One huge release at the end. Nothing goes to main until the owner says yes. Read `OWNER_TASTE.md` first. Tick things off here as they're finished. Story secrets are left out because this repo is public: they're in the owner's private memory notes.

## How to work on it
- Build it all without stopping to ask. Quality first, size over time. If it isn't good, redo it, and keep the old one in git.
- Quick tests in the arena: `tools/scars_test/`. At the end: full checks, then short clips of everything new, then ask to push.
- Never slow or freeze time. No switch-back settings. Never break saves.

## Done (on the scars-real branch)
- [x] Borders only cross at borders, long ropes stay, chain pulls people in, triangle leads the way, bosses wait in their rooms (1.34.0, released)
- [x] Scenery painted ahead of her, place names settle, one mission name at a time
- [x] Moves (`part5_scars_moves.js`): weapon wheel (tap = next, hold = wheel, move weapons about in it), swap strike, up + attack launch and air combos, slam, chain throw (keep hold), yank to heavy foes, square cage block and freezing parry (after the First only), The Triangle weapon (10 mini bosses, bounces through everyone close, uses the ring)

## Fighting
- [x] Weapons page in the pause menu with reordering
- [x] Her wounds: cuts and blood ON the clothes and the unscarred side of the face, never the scar. By share of health lost: one hit = a little, nearly dead = the most, whatever her max is. Goes back when healed. Must work on every machine
- [x] Enemy wounds: stabs, bruises, cuts; more blood; sometimes guts; the big sword can split people in half
- [x] Bodies and dropped weapons fall, stay on the floor, then melt. Big bosses' bodies stay until she comes back
- [x] The triangle on her back goes faint as she gets hurt, along with the blood, and comes back when she heals (his idea)
- [x] Dying leaves a triangle with her teeth in it to collect
- [x] Smarter foes: block, dodge, punish spamming. Harder the deeper she goes
- [x] New foes: an ambusher in the dark; elites with boss moves (High Command masked hunters, fighters after the triangle, one of its own in each area)
- [x] Bosses get more moves, and do something while they wait
- [x] Difficulty picked at the start: easy, normal, hard, Open Wound
- [x] Foes' weapons go through the floor when they stand about

## Looks
- [x] Redraw every plain mini boss as grand as the main ones
- [x] Chests, rocks and props that match the backgrounds. Backgrounds up to Threads
- [x] Smoother run and turns, hair and clothes react more, better hurt and tired poses
- [x] Menus: dark and clean with big art of Kira, red light and triangles. Look at how similar games do it first

## Places
- [x] Orphan house. Boss: the matron who sold the children, sweet voice, "darling". Somebody Kira knows was sold there. Small and frightening
- [x] Drowned quarter. Boss: something huge under the ice
- [x] The ribs. Boss: a parasite the giant caught as it rotted, still beating
- [x] Old battlefield. Boss: a general who thinks the war is still on
- [x] The Returning Man's own secret place, with notes on the way ("returns", "I'll always be"). Scarred, angry, no ink in him, talks normally: "Another one. Always another one." "You smell like him." Zips across, and higher up, twice at a time. One of the hardest. Dies sadly and Kira doesn't care. Gives his katana look, his double zip as a charm and his coat
- [ ] More caves. Longer, taller areas. Secret rooms everywhere. Other hidden bosses. Ways that open with later weapons. New places are side places **(done: secret rooms in the five new places, caves under every area. Not done: more hidden bosses besides the Returning Man)**
- [ ] The whole map as big as it can be and still be good

## Town
- [x] Hatch in her burnt house: press up, it lifts, drop in, it closes. Leads to the Shrine with no loading
- [x] Rebuilt as jobs get done: market with the new shops, a graveyard. Her house stays gone
- [x] Four shopkeepers, anime, no horns, each knows a little of something bigger: sleepy girl in a huge coat (charms), quiet boy in a fox mask (weapon looks), loud one-armed woman with a red braid (upgrades), polite man with his eyes shut (secrets and maps)
- [x] Charms: one worn at a time. Change a move, big risk for big reward, weird ones, exploring ones
- [x] The Eyes: casino (roulette, cards, betting on prisoners running for their freedom), fight club, masked ball, robbing mansions. Kill everyone if you like, but the next one is guarded harder, and dying on a job loses that loot for good **(done: roulette, the Run, cards, the Pit. Three houses to rob, more and tougher guards each time, a safe, an alarm. masked ball: `part5_scars_ball.js`)**
- [ ] Teeth harder to come by, or prices up
- [x] Sad people: waiting for somebody dead, freezing or ill, sorry for something, forgotten
- [x] Hints about how the giant fell: people disagree, very rare paintings by mad people, bits of body you notice

## Story
- [x] New opening: red sunrise through the eye, slow look over the place, Kira talking (she's heard stories, doesn't believe them, cares about who took her mum), then she wakes up in bed, gets up, and nobody tells you anything
- [x] Every boss gets a proper entrance and death scene
- [x] Every line in Scars rewritten to the voices in OWNER_TASTE.md
- [x] No kind last words from bosses
- [x] After the credits Yellow's line is "You're letting the cold in."
- [x] Foe book: Kira's own notes and drawings
- [ ] Music and sounds for all of it, whatever suits each place **(done: a song each for the five new places. the five new bosses have their own warning noises, in `part5_scars_audio.js`, made from recordings already in the game. Not done: new recordings, and noises for the new ordinary enemies)**

## Where the newest things live
- `part5_scars_dig.js`: the digger (`SC5.DIG`) that makes rooms, tunnels, drops, shelves, secrets. New props and foes. `part5_scars_l_orphan.js`, `part5_scars_l_side.js`: the five new places, their doors (`gt`) and `SC5.UP` (which area each belongs to). `SC5.L.check()` finds holes and floating things.
- `part5_scars_wards.js`: Matron, the Undertow, the Lodger, General Always, the Returning Man.
- `part5_scars_things.js`: charms (`SC5.CM`), weapon looks (`SC5.LK`), the four shopkeepers, What you carry (`SC5.BAG`), the foe book's notes (`NT`).
- `part5_scars_folk.js`: sad people, wall paintings, his notes, the Pit, the tables, the graves, the hatch. `part5_scars_open.js`: the opening.
- `scars_audio/places.py`: the five new songs. They land in `part5_scars_songs2.js`.

## After his first look (30 Dec)
- [x] Hole goes through the real wall at the end of the street, not the background
- [x] Nothing floats round any boss. `person()` in grand3 no longer draws `halo` for anybody
- [x] `part5_scars_dark.js`: the Undertow is an ancient shark, and Matron, the Parasite, the General and the Returning Man are nearly black
- [x] `part5_scars_people.js`: all four shopkeepers again, as adults, with real joints. `SC5.ACT(id,'greet'|'look'|'buy'|'no',ticks)` makes them react; `pose` in each one is what they do; idle routine in `IDLE`
- [x] `part5_scars_rock.js`: each new area has its own rock, roof, walls, shelves and soil (`R.lk`)
- [x] `part5_scars_front.js`: pause, journal, clothes, shops and bag all share `SC5.MB` / `SC5.BIG` / `SC5.SLASH`
- [x] `part5_scars_step.js`: turning, breathing, limping, being hit
- [x] `part5_scars_rob.js`: Pennick in the market, three houses

## Makeover, first part (1.36.0, released 30 Dec)
- [x] Title: the card, outfit, place, song and triangle all come from the save that's showing. Wiping one needs asking twice, and moving off it cancels
- [x] Pause, health ring, shop messages and weapon swap run on the game's clock (`S.t`), not on how often the screen draws. Drawing extra frames changes nothing on any menu screen
- [x] A job she's pinned (`k9.pn`) isn't replaced when she finds a new one. The guide forgets old routes when the save changes
- [x] `SC5.L.check()`: 59 down to 15. `shore` and `tidy` in `part5_scars_land.js`. The 15 left are the lake's stones, one shaft, a long rope, and a desk, a cell and a bell stood in front of things on purpose
- [x] Crossing a border: 13 on foot and 8 shafts all keep her speed, and the picture doesn't jump
- [x] All 25 bosses start, use their moves and never hit twice at once. First swings slowed for the General, the Masked Man, the Returning Man, the White Hare, the wrong one and the knitter
- [x] `part5_scars_alive.js`: swings, the shark under the ice, a heartbeat in the ribs, far-off shelling, lamps going out behind her
- [ ] Still to do from the makeover list: a new look at each main area and the opening, chests and crates redrawn, Kira's own animation, camera while fighting, the 30 jobs and the skill triangle gone through one by one, teeth prices, Rime with the sound off, a run from start to credits by hand, the Windows app itself

## Painted pass (1.37.0, released 30 Dec)
- [x] Brush strokes, stains and scratches over every wall, floor and prop (`part5_scars_paint.js`)
- [x] Stalls, barrels and crates painted the same way
- [x] People: cloth grain, a light side and a dark side, thinner line. Heads stay clean
- [x] Animals shaded too. Stag, hound, hare, mole and crow redrawn with real bodies (`part5_scars_beasts.js`)

## The whole list (1.38.0, released 30 Dec)
- [x] Her window (`part5_scars_home.js`): the sun finds the picture, then the quilt. Same shot the first time she stands there after the fire (`k9.wnd9`)
- [x] Crab, frog, owl, little hollow, lantern mouth and mite redrawn. Gates, lifts, lanterns, crystals and chests painted
- [x] Something going on a long way off in each main area, and three things she does when she's stood still (`part5_scars_far.js`)
- [x] Fight camera keeps her and the boss in the picture (`part5_scars_home.js`)
- [x] The next area no longer covers rooms near a shaft (`side` in `part5_scars_join.js`). The lower mine was black before
- [x] Six people in the Crown had somebody else's name. Ids in `part5_scars_folk.js` start with f now
- [x] All 30 jobs: marker in a real place, person talks, games open and close. All 25 skills do something. Rime keeps time without sound. Shops about 40% dearer
- [x] The masked ball: Ysolde in the market, `k9.mb9` counts wins
- [x] Hidden bosses: the Landlord (crown 177,60), the Huntsman (wood 22,17), Shift Nine (mine 20,73), and the Guest of Honour at the ball. `k9.hb9`
- [x] Warning noises for ordinary enemies (`part5_scars_hide.js`)
- [x] The Ear (`part5_scars_l_ear.js`), off the crypt in High Command. Needs the chain. Ten rooms, seven horns to listen to, Lisle, and the Listener at the end
- [x] A bot has finished the jobs (it was moved to the end of the vine race), and the story from the first night to the credits. It cheats: it can't die, and it hops past jumps it can't do
- [x] The journal says to sit by the red fire after the triangle. It used to point through a solid wall
- [x] Shading on people is worked out at half size, so it costs less. The street now draws within about 7% of 1.35.0
- [ ] A person playing it through by hand. The Windows app itself. A real graphics card

## Tougher heavies (not released)
- [x] Driller (`part5_scars_heavy.js`): the drill blocks the front, slow to turn, charges and digs in if he misses, spins if she stays behind him or hammers the drill. Before this any hit cancelled his swing
- [x] The same for the sawyer and the stag, each with its own answer
- [x] Online: fight at the fight ring as your own person, with one of her weapons, teeth on it (part5_scars_ring.js). From the Scars menu, Play online, or Knuckle
- [x] Finish Threads and Scars once and Kira can be picked in the fighting mode
- [x] Online: the Scars story together. The host is Kira, everybody else is their own person (part5_scars_two.js, test: node tools/sim/two.cjs)
- [x] Online: cards and dice at a table, and races, for teeth. Bones, Queens and the Run (part5_scars_table.js, test: node tools/sim/table.cjs). Play online, The tables, or Madame Ivoire
- [x] Betting on a fight you're only watching (part5_scars_table.js, test: node tools/sim/ringbet.cjs)

## Weapons and the map (30 Dec, not released)
- [x] Every weapon flows when it's timed, has a hold move, and learns three more (`part5_scars_flow.js`)
- [x] 37 parts that change the whole weapon: seven for the Chain, six for each of the others. Timed hits find them
- [x] Triangle rings to throw the Chain at and swing from (`part5_scars_warren.js`)
- [x] The nine same-looking domes under six places are winding caves now, with shut rooms to find (`part5_scars_deep.js`)
- [x] Big empty insides closed in, the smelters split in two, little pointless holes filled (`part5_scars_warren.js`). Outsides left open
- [ ] A person playing it by hand: how each part feels, and the swing

## Menu, book and last polish (1.39.0)
- [x] Main menu redone: six big lines, pages inside pages, a picture for each. Scars shows for everybody, locked till the story's finished
- [x] "The story so far" repainted: all 18 pages in the new engine style (`part5_sofar.js`)
- [x] Kira and the words don't vanish and flash on the Scars menu in some outfits
- [x] No blank ground when she outruns the painter
