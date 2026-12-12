# Snake Life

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
An open-world 3D snake life simulator. Play it at https://ag00904.github.io/pocket-snake/sim/

**Modes**
- **Missions:** 16 missions over 4 chapters (Hatchling Days, Rule the Meadow, Predator Season, Apex): hunting, landmark exploration, ring races, fox and wolf fights, defending eggs from foxes and eagles, surviving a night of wolves, big-game hunts and growth goals. Each mission awards 1 to 3 stars (finish, beat par time or save eggs, take no damage), XP and coins, and unlocks the next.
- **Snake Life:** find a mate and lead them home, guard the eggs, feed your family by bringing prey back to the den, and raise your young through the seasons while foxes and eagles hunt them.
- **Survival:** start as a hatchling and evolve: Hatchling → Juvenile → Adult → Python → Anaconda → Titanoboa.

**3D models:** deer, stag, fox, wolf and eagle are animated models (walk, gallop, idle, eat, attack, death, flight), and the trees, pines, bushes, ferns, flowers, mushrooms and rocks come from the Stylized Nature MegaKit. All are by Quaternius, released as CC0 (public domain); see `sim/assets/CREDITS.md`. The game loads them in the background and uses built-in stand-ins until they arrive.

**World and characters**
- **Isle of Serpents:** a bounded, hand-designed island (about 330 m across) ringed by sea. Five regions: Western Ghats Forest at the centre, Nilgiri Peaks to the north, Sonoran Dunes to the east, Serengeti Plains to the south and Amazon Wetlands to the west. A river runs from Nilgiri Falls through the forest to Lotus Lagoon and the Mangrove Delta. Swim too far out and the waves push you back.
- **17 named places** to discover (Home Den, Sunken Temple, Paddy Terraces, Eagle Peak, Palm Oasis, Granite Kopje, Turtle Islet and more). Each has a real effect: sun rocks warm you fast, burrows let you hide and heal, water spots let you drink, rats and frogs gather at the temple and paddies, eagles nest on Eagle Peak, and mongooses live at the warren. Discoveries give XP, coins and the Explorer and Cartographer achievements.
- **Full island map:** tap the minimap or press M. Unexplored ground stays under fog until you visit it, and your progress is saved.
- Detailed ground, bark, leaf, needle and water textures
- Leafy and pine trees, bushes, rocks, fallen logs, flowers, and dense GPU grass that sways in the wind
- Day/night cycle with sky glow, sunsets, fog, shadows and real-time sky reflections
- A smooth-skinned python with a generated scale pattern, a shaped head, slit-pupil eyes and a flicking tongue
- 8 species: mouse, frog, rabbit, quail (flies off) and deer/stag as prey; fox, wolf and eagle as predators

**Snake species** (choose in the Snakes tab; most unlock by level)
| Species | Real-world basis | Skill |
|---|---|---|
| Ball Python | West African constrictor, tough | Constrict: double damage, swallow deer early |
| Western Diamondback | Desert pit viper, senses heat | Rattle: predators flee |
| King Cobra | Longest venomous snake | Hood display: scares all predators nearby |
| Black Mamba | Fastest snake in Africa | Burst: free sprint |
| Green Anaconda | Heaviest snake, Amazon rivers | Water ambush: hidden and fast in water |

**Snake anatomy:** each species has its own head shape based on real anatomy: broad triangular viper head with heat pits, long oval cobra head, narrow mamba head with round pupils, rounded python head with heat pits along the lips, and a flat anaconda head with eyes and nostrils on top. Jaws open when striking and eating (with fangs on venomous species), swallowed prey makes a bulge that travels down the body, and bodies have flat bellies and species-specific necks.

**Real snake life:** cold-blooded body heat (bask in sun, cool in shade or water), thirst (drink at shallow water), skin shedding (eyes cloud over; rub on a rock to shed, leaving the old skin behind), digestion after big meals, tongue-flick Sense to find prey, and Hide to ambush and avoid predators.

**Regions inspired by real places:** Sonoran Dunes (desert, cacti), Serengeti Plains (golden savanna, acacias), Amazon Wetlands (marsh pools), Western Ghats Forest (woodland). Each has its own temperature.

**Controls:** left side of the screen is a joystick (small pushes give a slow, precise creep), drag the right side to look around; Strike, Boost, Sense, Hide and the species Skill are on-screen buttons. Steering sensitivity is in the pause menu.

**Progression** (saved on the device, across all modes)
- Snake level and XP; coins; mission stars
- Upgrades: Swift scales (speed), Venom strike (reach and damage), Endurance (stamina), Slow metabolism (hunger)
- 6 skins unlocked by level, stars and achievements: ball python, emerald boa, coral snake, albino, black mamba, golden serpent
- 12 achievements, 3 daily challenges with coin rewards, eating combos and XP pop-ups
- The menu hub always shows the next mission, daily progress and the closest achievement

**Controls:** drag anywhere to steer, Boost to sprint, Strike to lunge (keyboard: WASD/arrows, Shift, Space).

**Code:** `sim/main.js` (game logic and modes), `sim/world.js` (terrain, sky, vegetation), `sim/snake.js` (snake body), `sim/animals.js` (species and AI), `sim/textures.js` (generated textures).
