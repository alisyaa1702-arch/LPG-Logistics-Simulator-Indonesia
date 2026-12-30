# LPG Logistics Simulator Indonesia

Mobile-first 3D logistics and business simulator prototype set in North Sumatra, Indonesia.

## Current foundation
- Three.js / WebGL browser prototype
- Landscape-oriented responsive interface
- Initial Medan-inspired 3D street block (placeholder geometry, not a verified geographic map)
- Basic pickup vehicle placeholder
- Third-person and first-person camera toggle
- Touch controls and keyboard controls
- Local save/load using browser localStorage

## Run
Open `index.html` through a static web server. GitHub Pages can host the prototype. Internet access is currently required to load the Three.js module from jsDelivr.

## Important scope notes
This is a first playable foundation, not a finished simulator. The current buildings, roads, depot, and vehicle are placeholder geometry. Accurate North Sumatra geography, real road data, detailed 3D assets, LPG inventory and logistics gameplay, robust offline asset caching, and online services are planned for later milestones.

## Roadmap
1. Project foundation and playable scene
2. Real geographic data pipeline and Medan / Deli Serdang region
3. Vehicle model and driving physics
4. LPG depot, cylinder inventory, loading and delivery
5. Business economy, customers, licenses and staff
6. Traffic, pedestrians, weather and day/night cycle
7. Regional streaming across North Sumatra
8. Offline PWA support, online services, optimization and release preparation
