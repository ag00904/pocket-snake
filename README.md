# Pocket Snake 3D

A 3D Snake game built for phones. Plain HTML/JS with [Three.js](https://threejs.org) (stored in the repo so the game works offline). There's no build step and no backend. It installs as a PWA and is hosted on GitHub Pages.

**Play:** https://ag00904.github.io/pocket-snake/

## Features
- 3D garden board with smooth snake movement, shadows, a bobbing apple, eat particles and a camera that gently follows the snake
- Three control schemes: swipe (default), tap left/right to turn, or an on-screen D-pad. Keyboard works too (arrow keys/WASD, Space/P/Esc to pause)
- Vibration and sound effects (each can be switched off), and the screen stays awake while you play
- Auto-pauses when you switch apps; top-5 local high scores
- **20 levels**: each needs more apples (5 → 24), runs faster and adds stone obstacles. Levels unlock one by one and your progress is saved
- **Endless mode**: walls or wrap-around edges, Chill / Normal / Fast speed, getting faster every 5 apples
- Installable app (Add to Home Screen) that works offline

## Run locally
`python3 -m http.server` then open http://localhost:8000 (ES modules don't load from `file://`).

## Files
`index.html` (the game), `three.module.min.js` (Three.js r170), `sw.js` (offline cache), `manifest.json` and icons (PWA).

## Serpent: Snake Simulator (`/sim/`)
An open-world 3D survival mode. Play it at https://ag00904.github.io/pocket-snake/sim/
- 360 m procedural world: hills, lakes, snowy mountains, forests, rocks and grass
- Day/night cycle (5 minutes per day) with sunsets, fog and a sky dome
- A patterned python that slithers freely, with a third-person chase camera that avoids trees
- Prey with simple AI that flees from you: mice, frogs, rabbits and (from Adult) deer
- Hunger, stamina and health; evolve from Hatchling → Juvenile → Adult → Python → Anaconda → Titanoboa
- Phone controls: floating joystick (drag anywhere) and a Boost button. Keyboard: WASD/arrows + Shift
- Rotating minimap, Low/Medium/High graphics settings, sound and vibration
