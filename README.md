# LPG Logistics Simulator Indonesia

A mobile-first 3D logistics and small-business simulator prototype set in North Sumatra.

## Build 0.2
- Three.js WebGL 3D scene with a Medan-inspired starter district (fictional layout, not a surveyed map)
- Improved pickup truck silhouette, visible LPG cylinder cargo rack and wheel animation
- Third-person chase camera and first-person driver camera
- Touch and keyboard driving controls
- Depot loading and customer delivery gameplay loop
- Cash, cargo, fuel, speed and in-game clock HUD
- Local save/load in browser storage

## Run
Serve the repository root using GitHub Pages or another static web host and open it in landscape mode. The Three.js module currently loads from jsDelivr, so the first load requires internet access.

## Scope and limitations
This is a playable prototype, not a finished ultra-realistic simulator. The map is an original fictional starter district and must not be mistaken for accurate Medan geography. Vehicle geometry is custom low-poly placeholder art, not a scanned or production-grade vehicle model. There is no multiplayer, cloud save, verified road network, full business management, traffic AI, or complete offline asset bundle yet.

## Next production milestones
1. Replace placeholder district with licensed geographic road and terrain data for Medan and Deli Serdang.
2. Add detailed optimized vehicle and depot assets, audio and driving physics.
3. Expand deliveries, stock, customers, permits, staff and business upgrades.
4. Add traffic, pedestrians, weather, day/night and regional streaming.
5. Bundle dependencies and assets for true offline PWA play; add optional online services and multiplayer.
6. Profile and optimize on real Android devices before Play Store release.
