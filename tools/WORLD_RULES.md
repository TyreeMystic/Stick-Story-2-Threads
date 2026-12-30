# Scars: rules for building places (from the owner)

1. No random holes in the ground. Every hole leads to a real place or helps her get to one; the only other kind is an obvious hazard (melt, sludge) that is on the way somewhere.
2. Nothing floats, overlaps, sits inside something else or gets cut off. Ropes always show whole and never pop in.
3. No pointless or sealed places. Every dead end has loot, a fight, an upgrade or an outfit (not story notes).
4. No long flat floors or empty boxes. Rooms change height and shape; mix sizes, keep some open.
5. Big areas have two or more routes that loop back on themselves.
6. One-way doors open shortcuts between fires. Fast travel only once she has the triangle.
7. Too early = weapon locks, smooth walls/overhangs, one-way doors, story doors. Skilled players can get into 1-2 areas early.
8. Lots of swinging, plus lifts, crumbling floors, bouncy things, wind.
9. Jumping gets harder from area to area.
10. Secrets: some walls crack open, some you walk through.
11. Inside and outside mixed, never all underground. A long run across the top with things in the sky.
12. Lived in. Things match the backgrounds.
13. Getting properly lost is fine: quest arrow on a button, active quest picked in the journal.

`SC5.L.check()` catches 1 and 2; run it on every region after changing one.

## Weather

- No rain or snow inside, ever. If you can see a roof on a small space, it stays dry (`BIG` in `part5_scars_sky.js`: the roof has to be 12 blocks up).
- Big caves can drip. Small ones and crawlways can't.
- Anything that hangs up moves in the wind (`sw` on a prop). Big landings push the air (`SC5.blow`).
- When it rains, the wind's strong. Stronger in a storm.

## The map (30 Dec)

- He wanted Scars' map to feel like a second version of Threads' map and it doesn't yet. Some places are far too open.
- He likes open places, but only where they make sense, like outside. In between he wants tight, winding places like Threads.
- No random holes in a wall or a ceiling. A hole going up has to lead to a real secret, never a dead end.
- No little floating things, nothing popping in, nothing glitching. Polished.
