# Stick Story 2 · Threads

Work from source in `tools/`. Never open `game/index.html`, `tools/vendor/`, `part5_sounds.js` or `part5_music.js`.

## Spend little

- Find code: `python tools/context.py SYMBOL` (`--files`, `-f player`, `-n 3`). Read it: `python tools/context.py FILE:LINE --at "text" -w 800`. Many lines are thousands of characters, so don't cat files or grep without a length limit.
- Later modules wrap functions (`const x0=x;x=function…`), so check for wrappers before editing.
- Look at a bug in the running game with `tools/probe.cjs` (usage at its top). Don't write new harnesses.
- Edit in place with small exact replacements. Don't reformat or rewrite whole files.
- Do one job, check once, report in a few lines. Ask before guessing what the owner meant.
- Don't use extra agents (subagents or teams); do the work yourself.
- When compacting, keep the task, the files changed and any failing check.

## Owner's rules

- Working on Scars: read `tools/SCARS_PLAN.md` for what is done and what is left, and tick things off.
- Read `tools/OWNER_TASTE.md` before writing dialogue, drawing, or designing anything. Add to it when he says what he likes or doesn't.
- Test Scars fights in the arena: `python3 tools/scars_test/bench.py test.js` (`arena()`, `summon('hound')`, `fight()`; the bot's memory is in that folder).
- Never break saves.
- No switch-back settings for changes. Each build keeps its own release instead. Leave existing settings alone.
- Pictures of the game show regular Yellow, not the K.ealo skin.

## Where to edit under tools/

- Movement and gliding live in `core/player.js`. See `core/physics.js` for collisions and `part5_ch4.js` for glider drawing.
- Combat starts in `core/attacks.js`, `core/enemies.js` and `core/defence.js`. Check `part5_weap.js`, `part5_combat.js` and `part5_fight.js` for overrides.
- Boss logic lives in `core/bram.js`, `part5_lair.js` and chapter files.
- Use `core/state.js` for startup, `part5_life.js` for respawn, `core/loop.js` for updates, `core/render.js` for drawing and `part5_living.js` for world effects.
- Use `core/title.js`, `core/hud.js`, `core/menus.js` and `own_front.js` for UI. Input polling lives in `engine.html`.
- Cloth and animation use `part5_rig.js`. Outfits use `part5_fits*.js`. Kira stays separate in `part5_kira.js`.
- Multiplayer uses `part5_net.js`, `part5_crew.js` and `part5_vs.js`.

## Changes and checks

Files in `tools/core/` share the Part5 closure. To add a subsystem, register its file once in `CORE` in `tools/game_sources.py` in dependency order. Use the existing update and draw paths. Preserve tick rate, solver passes, save keys and network compatibility.

- While working: `python tools/check.py --quick` (syntax and build).
- Before pushing: `python tools/check.py` (all tests, one line each).

A push to main releases to players. Raise `tools/version.txt` for game changes, and push only when asked.
