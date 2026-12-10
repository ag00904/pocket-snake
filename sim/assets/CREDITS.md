# Third-party 3D assets

All models in this folder are by **Quaternius** (https://quaternius.com) and released under
**CC0 1.0 Universal** (public domain). No attribution is required; credit is given with thanks.

| File | Source pack | Notes |
|---|---|---|
| Deer.glb, Stag.glb, Fox.glb, Wolf.glb | Ultimate Animated Animal Pack (poly.pizza/bundle/Animated-Animal-Pack-ILAPXeUYiS) | Unused clips removed; quantized and meshopt-compressed with glTF-Transform |
| Eagle.glb | Animal Pack Vol. 2 | Converted from FBX to GLB with three.js FBXLoader + GLTFExporter, then quantized |
| nature.glb | Stylized Nature MegaKit (free/standard edition) | 25 models merged; textures resized to 512 px and converted to WebP |

The snake, mice, frogs, rabbits and quail are generated in code (see `sim/snake.js` and `sim/prey.js`).
`sim/lib/` contains loaders from three.js r170 (MIT licence).
