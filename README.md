# Stick Story 2: Threads

The war is over. The ink disagrees.

A 2D action game by TyreeMystic, with one connected underground world, seven chapters, three endings, Boss Rush, co-op and online fights.

**Play it:** download `StickStory2-Setup.exe` from [the latest release](../../releases/tag/latest). It updates itself.

## For working on it
- `tools/engine.html` is the small engine: screen, input, sound, save, clock.
- `tools/part5_*.js` is the game. `tools/part5_game.js` is the middle of it and pulls in the others.
- `tools/own_front.js` is the front door: updates, Screen and Controls.
- `python tools/build_game.py` makes `game/index.html`. Open that in a browser to play.
- `node tools/smoke.cjs` and `node tools/sim/online.cjs` test it.
- `app/` is the Windows app. Every push to `main` builds and publishes a new version.
- Saves live under `threads2_save`. Never rename it.

Sound and music credits: [SOUND_CREDITS.md](SOUND_CREDITS.md)

[Terms of Service](TERMS.md) · [Privacy Policy](PRIVACY.md)
