# High Alert

An original 3D emergency crew game. Command fire, medic and police units over the made-up harbor city of Port Calder from above, then tap a vehicle to zoom in, drive it and work the scene by hand.

- **Engine 4:** drive, hook up to the hydrant, aim the hose, force doors, carry people out.
- **Medic 2:** drive, find a pulse, stop bleeding, bandage, splint, CPR, oxygen, push the cot.
- **Patrol 7:** drive, set cones, direct traffic, calm people down, move a crowd, chase, tackle, cuff.

Ten calls, each with its own place, weather and hands-on work:

1. Pileup on Fifth (day)
2. Smoke on Mercer Row (dusk)
3. Runaway on Harbor Road (night)
4. Cold Water at Dawn (mist on the fishing dock)
5. Live Wire (thunderstorm)
6. Hanging on Fuller (bright noon, five floors up)
7. Lost in the Park (night mist, search dog)
8. The Ticking Case (overcast, robot)
9. Sinkhole on Dock Street (sunset)
10. Cloud at the Ice House (snow at dusk)

Call ids in `js/missions.js` and `js/missions2.js` are used by saved scores, so never change them.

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
- `LINK` in `js/title.js` is the public address the Share button sends (`js/share.js`: the phone's share sheet, then a copied link, then a screen with the link). Change it if the game moves.
- `game-accounts/firebase-config.js` turns on sign-in once real Firebase details replace the placeholders. Until then progress is saved on the device.
- `tools/bakeall.sh` rebuilds the sculpted models in `assets/`.
- `tools/play-test/pose.mjs`, `faces.mjs`, `mv.mjs`, `reach.mjs`, `slide.mjs` and `ba.mjs` picture and measure the people: poses, faces, steps, hands on their marks, foot slip and matched before and after pictures.
- `tools/play-test/` plays the calls through real inputs in Node: `npm i`, then `node any.mjs <call id>` for calls 1 and 4 to 10, `node m2.mjs` and `node m3.mjs` for the other two, `node kp2.mjs key|pad` for the hands-on moments. `pictures.mjs` retakes the call pictures and faces. `host.mjs` holds the path to the game folder.

## People

- `tools/human/` is a reduced copy of the MakeHuman base body (CC0, see its LICENSE.txt). `tools/people.mjs` cuts the uniforms and clothes, `tools/heads.mjs` the heads and hair, `tools/anatomy.mjs` the bones and joints.
- `js/face.js` gives each person their own face from the recipe in `js/cast.js`, `js/street.js` does the same for passersby.
- `assets/moves.json` holds recorded walking, running, standing and talking, made by `tools/moves.mjs`. The motion data used in this project was obtained from mocap.cs.cmu.edu. The database was created with funding from NSF EIA-0196217. It is free to use, also commercially.

Uses three.js (MIT) and the Barlow typefaces (SIL Open Font License).

The logo art is `art/high-alert-logo-original.jpeg`. `tools/play-test/logo.mjs` cuts the title art, icons and share picture from it.
