# High Alert

An original 3D emergency crew game. Command fire, medic and police units over the made-up harbor city of Port Calder from above, then tap a vehicle to zoom in, drive it and work the scene by hand.

- **Engine 4:** drive, hook up to the hydrant, aim the hose, force doors, carry people out.
- **Medic 2:** drive, find a pulse, stop bleeding, bandage, splint, CPR, oxygen, push the cot.
- **Patrol 7:** drive, set cones, direct traffic, calm people down, move a crowd, chase, tackle, cuff.

Three calls: Pileup on Fifth (day), Smoke on Mercer Row (dusk), Runaway on Harbor Road (night).

## Controls

| | Touch | Keyboard | Controller |
|---|---|---|---|
| Move or steer | left thumb | WASD | left stick |
| Look | drag | drag | right stick |
| Go / brake | buttons | W / S | RT / LT |
| Act | lime button | E | A |
| Spray | Spray button | Space | RT |
| Zoom out | corner button | Q | B |
| Swap crew | round badges | 1 2 3, Tab | LB RB |

## Run it

Static files with no build step. Serve the folder over http and open `index.html`.

- `js/title.js` holds the name and city. Change the name there, in `index.html` and in `manifest.webmanifest`. Leave `SAVE_ID` alone or saved progress is lost.
- `game-accounts/firebase-config.js` turns on sign-in once real Firebase details replace the placeholders. Until then progress is saved on the device.
- `tools/bakeall.sh` rebuilds the sculpted models in `assets/`.
- `tools/play-test/` plays all three calls through real inputs in Node (`npm i`, then `node m1.mjs`). `host.mjs` holds the path to the game folder.

Uses three.js (MIT) and the Barlow typefaces (SIL Open Font License).

The logo art is `art/high-alert-logo-original.jpeg`. `tools/play-test/logo.mjs` cuts the title art, icons and share picture from it.
