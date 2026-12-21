# Dusk Valley Run — flight game prototype

[![make.fun competition](https://make.fun/badge/best-flight-game-20261220-1200.svg)](https://make.fun/bounty/best-flight-game-20261220-1200)
[![rank](https://make.fun/badge/best-flight-game-20261220-1200/976497555/dusk-valley-run/rank.svg)](https://make.fun/bounty/best-flight-game-20261220-1200)
[![reward](https://make.fun/badge/best-flight-game-20261220-1200/976497555/dusk-valley-run/reward.svg)](https://make.fun/bounty/best-flight-game-20261220-1200)

A complete, self-contained browser flight game: chase view over a dusk valley,
a detailed rear-view aircraft, glowing instruments, and a 10-ring air race.
**One HTML file, no network requests, no assets, no dependencies** — it plays
offline in desktop Chrome straight from disk.

## How to play

Open `game/index.html` in desktop Chrome (double-click it, or drag it into a
Chrome window). Click **TAKE OFF** or press **Enter**.

You start airborne on approach over the runway at golden hour. Fly through the
**10 glowing rings in order** — the next ring is gold with a light beam and
chevrons; upcoming rings are cyan, cleared rings turn green. Centre hits earn
up to +600 bonus on top of the 1,000 base points. Finishing all 10 rings adds
a time bonus. Clip the terrain and the flight ends. Your best score is kept
in `localStorage` (where the browser allows it for local files).

Missed a ring? It resets ahead of you with a −250 point penalty, so a run is
always completable — follow the gold arrow around the reticle and the minimap.

### Controls

| Input | Action |
|---|---|
| `W` / `↑` | Climb |
| `S` / `↓` | Descend |
| `A` `D` / `←` `→` | Bank and turn |
| Mouse move | Gentle steering (offset from screen centre) |
| `Shift` / `R` / `+` | Throttle up |
| `Ctrl` / `F` / `−` | Throttle down |
| Mouse wheel | Throttle |
| `P` / `Esc` | Pause / resume |
| `M` | Mute / unmute |
| `Enter` | Start / fly again |

Slow down too much and you'll stall (nose drops, warning shows); the terrain
warning flashes when you're low over the ground. There's a soft ceiling too.

### Demo / screenshot modes

- `game/index.html?demo=1` — autopilot flies the course and loops forever;
  ideal for screenshots or a hands-free showcase. No sound until you interact.
- `game/index.html?shot=1` — demo mode, positioned so the runway, first ring
  and terrain are all in frame immediately, mute button hidden.

## What's complete

- **Full game loop**: start screen (with scenic autopilot behind it), flying,
  ordered ring objective, score + timer + best score, crash and finish
  states with stats, pause, instant restart.
- **Scene**: dusk gradient sky with stars, low sun with glow, crescent moon,
  three parallax mountain silhouette layers, a pseudo-3D heightfield terrain
  mesh (valley floor, ridges, fog blending), a reflective river, a road,
  pine trees, houses with lit windows, drifting pink-lit clouds, and a lit
  runway with threshold markings, centreline and glowing edge lights.
- **Aircraft**: detailed rear chase view — swept wings with panel lines,
  rivets, roundels and registration, orange tips, glass canopy with pilot
  silhouette, dorsal fin, propeller blur disc with spinning blade streaks,
  exhaust glow, red/green nav lights, tail strobe and beacon, wingtip vapour
  trails under G, ground shadow, speed lines at high velocity.
- **Instruments (all live)**: heading compass tape, speed tape (knots) with
  vertical speed, altitude tape (feet) with AGL readout, artificial horizon
  with bank pointer, heading-up minimap (runway, rings, north), throttle bar,
  centre reticle, next-ring direction arrow + distance, ring progress dots.
- **Audio**: WebAudio engine hum that follows throttle/speed, ring chimes
  (brighter for centre hits), miss buzz, crash noise. Starts only after a
  user gesture, mutable with `M` or the on-screen button.
- **Flight feel**: bank-to-turn, pitch/speed energy trade, stall behaviour,
  terrain collision, ceiling, camera counter-roll and crash shake.

## Verify / launch check

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts   # Node 22+; copies game/ + screenshots/ to out/, writes out/dossier.json
```

## Honest limits

- This is a **Canvas 2D pseudo-3D** renderer, not WebGL: terrain is a
  heightfield mesh, scenery is billboards/shapes, and there's no true
  occlusion sorting between every object (e.g. a near cloud can draw over a
  ring). It is tuned to look rich from the chase camera, not to be a sim.
- Flight model is arcade: no rudder, flaps, gear, wind, or landing; you
  start airborne and the runway is scenery/reference, not a landing target.
- Desktop keyboard + mouse only; no touch controls. Mouse steering is gentle
  and active while you move the mouse or hold its button (keep the cursor
  centred to fly straight).
- Rings are captured by proximity (within the ring radius), not exact plane
  crossing, and a missed ring teleports ahead rather than forcing a turn-back.
- Sound needs a first click/keypress (browser autoplay rules); demo mode is
  silent until you interact. Best-score persistence depends on the browser's
  `localStorage` policy for `file://` pages.
- Performance: draws a few hundred terrain quads plus scenery per frame;
  smooth on a typical desktop, but very large/4K windows at full
  device-pixel-ratio may dip on weak GPUs.

## Files

```
flight-game/
├── game/index.html        # the entire game (HTML + CSS + JS, offline)
├── screenshots/           # 4 real browser renders (1280×720 JPEG, first is cover)
├── vendor/makefun-game.ts # make.fun kit library, unchanged
├── main.ts                # hand-in: copies game/ + screenshots/, writes dossier.json
├── LICENSE                # MIT
└── README.md              # this file
```
