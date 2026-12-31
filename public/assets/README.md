# Optional licensed 3D assets

Place optimized `.glb` / `.gltf` assets in this folder. Use only assets whose license permits redistribution inside an app (for example CC0 or an explicit commercial redistribution license). Keep each asset under a practical mobile budget (preferably 2–8 MB), use compressed textures where possible, and avoid huge 4K maps.

The app exposes `window.gameRoomAssetLoader.load('/assets/model.glb', [x, 0, z])` for loading a local GLB model. The current built-in furniture remains procedural fallback geometry; no third-party models are bundled by default.
