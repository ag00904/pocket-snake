# Snake Life: improvement plan (December 2026)

This plan is built from three research reports (Steam/PC reviews, mobile app-store reviews, community and developer
postmortems plus a tech-stack comparison) and an audit of the current game. The owner's direction:
**browser first, native app later; performance and smooth movement are top priority.**

---

## Status (10 December 2026)

| Phase | Status |
|---|---|
| 0 Foundation and performance | Done: 467 to ~120 draw calls, 1.17M to ~0.4M triangles, models 10.1 to 3.5 MB, bundled build, adaptive resolution, battery saver, autosave/resume, automated smoke test gate. Deferred: full module split of main.js |
| 1 Snake feel | Done: slither/creep/swim/sidewind/climb, coiling, three-beat strike with hit-stop, tap-to-go controls, threat-aware camera, calm HUD |
| 2 Living world | Done: synthesised soundscape, prey senses/alarm calls/freezing, constriction struggle, predator telegraphs, scent trail, heat vision, rain |
| 3 Decision systems | Done: King of the Ghats chapter (6 missions), basking/shedding/cold trade-offs, difficulty and offspring settings, legacy |
| 4 Art (batch 1) | Done: grey mongoose, king cobra bands, bamboo, terrain variation, water depth and foam, camera occlusion. Backlog: Blender-scripted rat and eagle, tree billboards, post-processing on High, sampled animal sounds |
| Free extras | Done: rat snakes as prey (King Cobra eats snakes) with Snake Eater mission; field rat, jungle babbler and crested serpent eagle (code-built, eagle model download removed); bloom/grade/vignette on High; distant tree impostors (Medium/High); KTX2 GPU-compressed textures; settings and effects split into modules |
| World design | Done: bounded island with 5 designed regions, river, waterfall, 17 named places with gameplay effects and animal hotspots, discovery rewards, fog-of-war island map (tap minimap or M), sea boundary |
| 5 Launch readiness | Done: landing page, Snake Life branding, guided first hunt, one-time tips, motion setting. Waiting on owner: domain, analytics choice, real-phone playtest |

## 1. The verdict in one paragraph

The idea is right. The best-reviewed animal games (WolfQuest: 97% positive on Steam) win on **believable behaviour,
a family/legacy loop and real stakes**, which is the direction we already chose. What is missing is **execution**:
movement feel, living AI, sound, a consistent art direction, and quality. The research is clear that **the engine
is not the bottleneck**. WolfQuest runs on Unity with modest visuals and a small team; Path of Titans runs on
Unreal 5 and is still called "empty". So we **stay on the web (three.js)** for now, rebuild the core with a
performance-first architecture, and **narrow the scope to one species in one region done excellently** before
expanding again.

## 2. What the research says players care about

| Rank | Players love | Players punish |
|---|---|---|
| 1 | Raising a family; offspring as emotional stakes (WolfQuest, Shelter) | Sluggish, "vehicle-like" movement; beautiful games still fail with bad controls (Spirit of the North) |
| 2 | Researched, believable animal behaviour | Repetitive "eat 10 X, kill 14 Y" missions (Maneater, Goat Sim 3) |
| 3 | Growing from vulnerable to apex: real fear and tension (The Isle) | Empty, lifeless worlds (Path of Titans) |
| 4 | Readable, physical animation; a fun "body" (Goose's honk, Snake Pass's physics) | Unresponsive touch steering, bad cameras (#2 and #3 mobile complaints) |
| 5 | Art direction and sound | Intrusive ads; lost progress; crashes; phones overheating |
| 6 | Instant-to-learn controls (Slither.io: under 5 seconds) | Grind; bloat; unfair offspring deaths without options |

**There is no successful 3D snake life sim on Steam.** The niche is open.

## 3. Honest audit of the current game

- **Movement:** kinematic path-following; no momentum, climbing, coiling, real swimming or underwater; strike is a distance check.
- **AI:** prey flee in a straight line; no senses (sight, sound, vibration), no alarm calls, no struggle; predators are hit-point counters.
- **Senses:** a glowing-dot "Sense"; heat vision and scent trails are not real mechanics.
- **Systems:** heat, water and shedding are bars, not decisions; missions are mostly checklists; 2–16 never played end to end.
- **Sound:** almost none (synth beeps). This is the single biggest "lifeless" factor.
- **Art:** mixed styles (stylised Quaternius models next to code-built snakes and prey); no finishing effects; tiled ground.
- **UX:** no tutorial; crowded HUD (5 bars and labels); no settings for camera or control scheme.
- **Performance:** never measured on a real phone; about 10 MB to download; no adaptive quality; frame-rate-dependent simulation.
- **Quality:** two load-breaking bugs reached the live site; no automated tests; one large main file patched many times.

## 4. Tech-stack decision

| Option | Phone visuals | PC visuals | Who can do the work | When to use |
|---|---|---|---|---|
| **Web: three.js (chosen now)** | Good mid-range (WebGL2; WebGPU where stable) | Medium–high | Almost all AI; owner tests on a phone | Now, for the vertical slice and launch |
| Native wrap (Capacitor) of the web build | Same as web | n/a | AI | When we want Play Store / App Store listings quickly |
| Godot 4 port | Mid | Medium–high | Mostly AI (text scenes, headless builds) | If we target Steam/PC realism later |
| Unity 6 | Good | High (WolfQuest tier) | About 50% needs the owner in the editor on their PC | If we hire or partner with an artist |
| Unreal 5 | Mobile renderer only | Highest | Needs a human technical artist and a GPU PC | Only with a funded team |

The snake locomotion technique is the same in every engine (a spline or physics chain driving a skinned body), so
everything we build now carries over to any later port.

## 5. The plan, in phases

Principle: **a vertical slice first.** One species (Ball Python or King Cobra), one region (Western Ghats forest),
one complete life loop, polished to a marketable standard, then expand to the other species and regions already
designed.

### Phase 0: Foundation and performance (first)
- **Build system:** move to Vite with code splitting; compress textures (KTX2/Basis) and meshes (meshopt); lazy-load
  regions and animals. Target first load under 4 MB and playable in under 5 s on 4G.
- **Performance budget:** 60 fps on a mid-range phone (about an iPhone 11 or Pixel 6a), a 30 fps battery saver,
  at most 150 draw calls and 500k triangles, pixel ratio at most 1.5.
- **Adaptive quality:** dynamic resolution and automatic preset choice from measured frame time.
- **Smoothness:** fixed-timestep simulation with render interpolation (no jitter at any frame rate); critically
  damped spring cameras; no snapping.
- **Built-in performance overlay** (fps, frame time, draw calls) plus automated performance runs.
- **Never lose progress:** autosave on every meal and level-up and on `visibilitychange`/`pagehide`.
- **Quality gates:** automated tests that load the game and play every mission start to finish in headless Chrome
  before any push; error reporting.
- **Code:** split `main.js` into systems (input, camera, player, AI, audio, UI, save) with clear interfaces, ready for a later port.

### Phase 1: The snake must feel amazing (the core)
- **Real locomotion modes:**
  - lateral undulation that scales with speed
  - slow rectilinear creeping when stalking
  - concertina on slopes and climbing
  - sidewinding on sand
  - proper swimming at the surface and underwater
- **Physical body:** the body collides with and drapes over rocks and logs, coils when resting, and wraps prey when
  constricting.
- **Strike with weight:** S-coil wind-up, timed lunge, hit-stop, camera punch and haptics; misses are possible.
- **Controls:**
  - two schemes (floating joystick; drag toward a point), plus sensitivity settings
  - a smart camera that swings behind on turns, frames the target in strikes and fights, and avoids grass and
    branches
  - a second finger orbits the camera
- **Minimal HUD:** needs shown only when they matter, plus an optional "immersive" mode.

### Phase 2: A living world
- **Prey AI with senses:**
  - sight cones, hearing that reacts to your speed, and scent
  - behaviour states: graze, alert, freeze, flee, alarm call (which warns others), herd
  - a struggle when caught
- **Predator AI:** stalking, telegraphed attacks you can read and dodge, and retreat when hurt.
- **Senses as mechanics:**
  - tongue-flick scent trails (visible particles leading to prey)
  - thermal vision for pit vipers (a screen effect)
  - ground-vibration rings when large animals walk
- **Full sound pass:**
  - ambience per region and time of day (birds by day, insects and frogs at night, wind, water)
  - animal calls; snake sounds (hiss, rattle, scales sliding on different surfaces)
  - light music stingers
- **Weather:** rain and wind, which feed into body heat and hunting.

### Phase 3: Systems that create decisions, not chores
- **Body heat:** basking warms you but exposes you to eagles; cold makes strikes slower.
- **Shedding:** cloudy eyes before a shed raise your risk, so you choose where to hide while shedding.
- **Family and legacy:**
  - eggs, then hatchlings with inherited traits
  - a family tree, and "legacy" unlocks
  - fair, readable losses, with an "offspring can die" setting
- **Missions rebuilt** as handcrafted scenarios that combine systems, Goose-style: ambush at the waterhole,
  escape the fox, guide hatchlings to cover before the eagle returns. No checklists.
- **Difficulty and realism settings.**

### Phase 4: Art upgrade (one consistent direction)
- **Choose one art direction** (the owner's decision):
  - **A. Polished stylised** (Shelter/Goose look): cohesive, cheaper, ages well, best on phones.
  - **B. Semi-realistic:** Megascans plants and rocks (free on Fab since November 2026, usable in any engine) plus
    purchased realistic animal packs.
- **Snake:** high-resolution per-scale shader (scale normals, roughness, iridescence), a better head sculpt, eye
  shine, a fuller tongue animation. Optionally license a rigged snake model ($12–129) as a base.
- **Environment:**
  - terrain texture blending (no visible tiling)
  - a water shader with depth, foam and ripples
  - better sky and fog
  - High-preset effects: ambient occlusion, bloom, colour grading, anti-aliasing

### Phase 5: Launch readiness
- **Onboarding:** a 60-second guided first hunt, then one need taught at a time with contextual hints.
- **Delivery:** offline-capable app (PWA), clear settings, accessibility options.
- **Domain:** own domain and a landing page with a short trailer of emotional moments (a first hatchling, a narrow
  escape), since those drive sharing.
- **Analytics:** privacy-friendly; track D1/D7 retention against benchmarks (median D1 about 22%, top 10% about 40%).
- **Monetisation (later):** cosmetic skins, opt-in rewarded ads, a cheap "remove ads". Never forced ads mid-hunt.

### Phase 6: Native apps (later)
- Wrap the web build with Capacitor for Google Play and the App Store (iOS needs a Mac for the final build).
- For Steam or PC realism: port to Godot 4 (AI-friendly) or Unity 6 (needs the owner's PC), reusing all designs.

## 6. What the owner needs to provide

1. **Test phones:** the model(s) to target, and quick playtests after each phase.
2. **Art direction:** A (polished stylised) or B (semi-realistic).
3. **Asset budget:** about $100–400 for animal packs, a snake base model and sound libraries (optional for A).
4. **Accounts and downloads:** Fab and Sketchfab downloads, and approving network access for asset sites
   (Fab, Poly Haven, Freesound) so assets can be fetched here.
5. **Domain** (see the domain price research), once the slice is ready.

## 7. Effort and order

| Phase | Rough effort (focused sessions) | Done when |
|---|---|---|
| 0 Foundation and performance | 1–2 weeks | 60 fps on the target phone, under 4 MB load, autosave, automated mission tests pass |
| 1 Snake feel | 2–3 weeks | Blind playtest: movement described as "smooth" and "satisfying" |
| 2 Living world | 2–3 weeks | Prey and predators react believably; full soundscape in the slice region |
| 3 Decision systems | 2 weeks | Each need creates a trade-off; 6 handcrafted missions |
| 4 Art upgrade | 2–4 weeks (depends on assets) | One consistent look; snake close-ups hold up |
| World design | Done: bounded island with 5 designed regions, river, waterfall, 17 named places with gameplay effects and animal hotspots, discovery rewards, fog-of-war island map (tap minimap or M), sea boundary |
| 5 Launch readiness | 1–2 weeks | Tutorial, domain, landing page, analytics |

About **2–3 months to a marketable vertical slice**, then expand to the other species, regions and missions.

## 8. Sources

Research reports (summarised above) drew on, among others:
- [WolfQuest AE on Steam](https://store.steampowered.com/app/926990/WolfQuest_Anniversary_Edition/)
- [Notebookcheck on WolfQuest's launch](https://www.notebookcheck.net/A-whole-life-as-a-wolf-New-wildlife-simulator-launches-on-Steam-with-97-positive-reviews-and-1-on-SteamDB.1066756.0.html)
- [The Isle in 2026 (Nerdbot)](https://nerdbot.com/2026/11/03/the-isle-in-2026-why-a-dinosaur-survival-game-became-one-of-the-most-intense-experiences-on-steam/)
- [Path of Titans on OpenCritic](https://opencritic.com/game/14640/path-of-titans)
- [Spirit of the North review (Third Coast Review)](https://thirdcoastreview.com/2020/11/26/game-review-spirit-of-the-north)
- [Maneater review (TechRaptor)](https://techraptor.net/gaming/reviews/maneater-review)
- [Snake Pass physics movement (PCGamesN)](https://www.pcgamesn.com/snake-pass/snake-pass-noodle-physics-movement)
- [Shelter postmortem (Game Developer)](https://www.gamedeveloper.com/audio/shelter-a-post-mortem)
- [Untitled Goose Game (Wikipedia)](https://en.wikipedia.org/wiki/Untitled_Goose_Game)
- [Slither.io design lessons (Game Developer)](https://gamedeveloper.com/design/what-can-teach-us-slither-io-about-game-design-and-what-would-i-change-)
- [Pocket Gamer on Slither.io](https://www.pocketgamer.com/slither-io/7-reasons-why-slither-io-sucks)
- [The Wolf discussion (TouchArcade forum)](https://toucharcade.com/community/threads/300831)
- [Snake Simulator on the App Store](https://apps.apple.com/app/id933295763)
- [WildCraft reviews (gamebrain)](https://gamebrain.co/game/wildcraft-animal-sim-online)
- [GameAnalytics benchmarks (GameDevReports)](https://gamedevreports.substack.com/p/gameanalytics-mobile-gaming-benchmarks)
- [Lumen on mobile (Epic)](https://dev.epicgames.com/documentation/unreal-engine/using-lumen-global-illumination-on-mobile-in-unreal-engine)
- [Godot rendering limitations](https://docs.godotengine.org/en/4.2/tutorials/3d/3d_rendering_limitations.html)
- [Unity cancels the runtime fee](https://unity.com/en/blog/unity-is-canceling-the-runtime-fee)
- [Megascans free on Fab (CG Channel)](https://cgchannel.com/2026/11/epic-has-made-megascans-free-again-for-good-this-time)
- [Web engine comparison (Utsubo)](https://www.utsubo.com/blog/threejs-vs-babylonjs-vs-playcanvas-comparison)
- [Path of Titans dev blog on mobile LODs](https://pathoftitans.com/blog/dev-blog-9)
