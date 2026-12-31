# Game Room Studio

A mobile-first 3D gaming-room designer built with Three.js, Vite and Capacitor.

## Current features
- Interactive 3D room with orbit, zoom and touch-friendly furniture movement
- Material improvements: procedural wood/fabric-like textures, physically based materials, environment reflections and improved shadow resolution
- Add desk, gaming chair, monitor, PC case, sofa, plant, shelf, bed, RGB keyboard, mouse, headset, console and floor lamp
- Select, rotate, move and delete placed objects
- Change wall and floor colors, room dimensions and RGB lighting
- Save and load one room design locally on the device
- Optional GLB/GLTF asset loader for future high-detail licensed models
- Responsive Persian UI

## Important visual-quality note
This upgrade improves lighting, material response, shadows and procedural furniture detail. Built-in furniture is still generated geometry, not photorealistic scanned/artist-made furniture. For a substantially more realistic result, add optimized, licensed GLB/GLTF assets to `public/assets` with PBR maps (base color, normal, roughness, metallic and ambient occlusion). The project includes an asset-loading hook; it does not bundle third-party models or claim AAA photorealism.

## Android APK build
1. Upload the project files to the GitHub repository.
2. Open **Actions** → **Build Android APK** → **Run workflow**.
3. When the workflow finishes, download the `Game-Room-Studio-APK` artifact.

The debug APK is for testing. Play Store release requires a signed release build.

## Local development
```bash
npm install
npm run dev
```
