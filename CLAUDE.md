# Stick Story 2 · Threads

Work from source in `tools/`. Start with `python tools/context.py SYMBOL` for up to eight short matches, definitions first. Use `--files` for a file list, `-f player` to narrow, or `-n 3` to limit output. Search assignments too, since later modules wrap functions. Read only the relevant lines. Skip generated `game/index.html`, vendor files and embedded media during code searches.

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

- Quick syntax and manifest check: `python tools/build_game.py --check` (Python 3 and Node).
- Build before runtime tests: `python tools/build_game.py`.
- Browser smoke test: `node tools/smoke.cjs` with Chrome available.
- Multiplayer check: `node tools/sim/online.cjs quick`.

A push to main triggers a release.
