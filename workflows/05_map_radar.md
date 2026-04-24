# Workflow: 05 — Radar Map

## Objective
Build an animated radar map centered on Belgium using Leaflet.js and RainViewer tile overlays with play/pause controls.

## Steps

1. Create `RadarMap` component using `react-leaflet`
2. Fetch RainViewer manifest via `src/api/rainViewer.ts`
3. Render past radar frames as animated tile layer
4. Add play/pause + frame scrubber controls
5. Fix Leaflet default marker icon CSS issue (known Vite incompatibility)
6. Wire into `pages/Radar.tsx`

## Constraints
- Must install `react-leaflet` (wrapper around leaflet for React)
- Leaflet CSS must be imported — missing it breaks the map entirely
- Default marker icons break in Vite builds; fix by importing icon assets manually
- RainViewer tile URL format: `{host}{frame.path}/{size}/{z}/{x}/{y}/{color}/1_1.png`
- Belgium bounding box: lat 49.5–51.5, lon 2.5–6.4; center Brussels lat=50.85 lon=4.35, zoom=7
- Tile layer opacity should be ~0.6 so base map stays visible beneath radar

## Expected Output
- `app/src/components/RadarMap/RadarMap.tsx`
- Updated `app/src/pages/Radar.tsx`
