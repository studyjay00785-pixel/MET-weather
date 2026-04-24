# MET — Weather Website Build Plan
> Inspired by [meteo.be](https://www.meteo.be/) — Royal Meteorological Institute of Belgium

---

## WAT Framework Overview

This project follows the **WAT architecture**: Workflows define what to do, the Agent (Claude) orchestrates execution, and Tools (Python scripts or shell commands) do the deterministic work.

```
workflows/      # SOPs per build phase (scaffold, API integration, component build, deploy)
tools/          # Scripts for code generation, API testing, deployment
.tmp/           # Intermediate exports, API response samples
.env            # API keys (if any needed later)
```

Deliverables (production build) go to **Vercel**. Everything in `.tmp/` is disposable.

---

## Layer 1: Workflows (SOPs to create)

Each phase below maps to a workflow file in `workflows/`.

| Workflow File | Purpose |
|---|---|
| `workflows/01_scaffold.md` | Initialize React + TypeScript + Tailwind + Router project |
| `workflows/02_api_integration.md` | Connect Open-Meteo, RainViewer, MeteoAlarm, Nominatim |
| `workflows/03_core_components.md` | Build all UI components in order |
| `workflows/04_state_and_routing.md` | Set up Zustand store, React Router pages |
| `workflows/05_map_radar.md` | Leaflet + RainViewer animated radar |
| `workflows/06_i18n.md` | Language switcher (FR / NL / DE / EN) |
| `workflows/07_polish.md` | Dark mode, responsiveness, accessibility, animations |
| `workflows/08_deploy.md` | Vercel deployment and environment config |

---

## Layer 2: Agent Build Order

The agent (Claude) executes these phases in sequence, reading the relevant workflow before each phase.

### Phase 1 — Scaffold
1. Read `workflows/01_scaffold.md`
2. Run scaffold tool: `create-react-app` / Vite + TypeScript + Tailwind + React Router
3. Verify dev server starts cleanly

### Phase 2 — API Integration
1. Read `workflows/02_api_integration.md`
2. Test each API endpoint manually (save sample responses to `.tmp/`)
3. Build typed API client functions in `src/api/`

### Phase 3 — Core Components
1. Read `workflows/03_core_components.md`
2. Build in this order (each depends on the previous):
   - `SearchBar` + Nominatim geocoding hook
   - `useGeolocation` hook (browser GPS)
   - `CurrentWeather` card
   - `HourlyForecast` strip + Recharts temperature curve
   - `DailyForecast` 7-day cards
   - `WMO code → icon/label` utility (`weatherCodes.ts`)

### Phase 4 — State & Routing
1. Read `workflows/04_state_and_routing.md`
2. Set up Zustand store (location, language, forecast cache, warnings)
3. Wire up React Router pages

### Phase 5 — Radar Map
1. Read `workflows/05_map_radar.md`
2. Integrate Leaflet + RainViewer animated radar tiles
3. Add toggleable layers (precipitation, temperature, wind, clouds)

### Phase 6 — Warnings
1. Parse MeteoAlarm RSS/GeoJSON feed
2. Build color-coded `WarningBanner` component
3. Add region/province filter

### Phase 7 — i18n
1. Read `workflows/06_i18n.md`
2. Add language switcher (FR / NL / DE / EN)
3. Externalize all UI strings

### Phase 8 — Polish
1. Read `workflows/07_polish.md`
2. Dark/light mode toggle
3. Mobile-first responsive layout audit
4. ARIA labels and accessibility pass
5. Weather icon animations

### Phase 9 — Deploy
1. Read `workflows/08_deploy.md`
2. Production build + Vercel deploy
3. Verify all API calls work from production domain

---

## Layer 3: Tools

| Tool | Purpose |
|---|---|
| `tools/test_open_meteo.py` | Hit Open-Meteo API, save sample JSON to `.tmp/` |
| `tools/test_meteoalarm.py` | Fetch MeteoAlarm RSS, parse and save to `.tmp/` |
| `tools/test_nominatim.py` | Test geocoding queries, validate response shape |
| `tools/test_rainviewer.py` | Fetch radar tile manifest, validate timestamps |

---

## Decisions & Constraints

| Decision | Choice |
|---|---|
| Bundler | **Vite** |
| App location | `MET/app/` (inside this repo) |
| Geographic scope | **Belgium only** (Brussels default, MeteoAlarm Belgium feed) |
| Languages | **FR / NL / DE / EN** (i18n required in MVP) |
| Hosting | **Vercel** (account already set up) |

---

## Tech Stack

| Layer | Choice |
|---|---|
| Frontend | React + TypeScript (Vite) |
| Styling | Tailwind CSS |
| Charts | Recharts |
| Maps | Leaflet.js + OpenStreetMap tiles |
| Weather API | Open-Meteo (free, no key) |
| Radar | RainViewer (free, no key) |
| Warnings | MeteoAlarm RSS/GeoJSON (Belgium feed) |
| Geocoding | Nominatim (free, rate-limited) |
| Sunrise/Sunset | `suncalc` npm package |
| State | Zustand |
| Routing | React Router v6 |
| i18n | `react-i18next` |
| Hosting | Vercel |

---

## Pages & Routes

```
/                        → Homepage (auto-detects location)
/weather/forecast        → Hourly + daily forecast
/weather/observations    → Current conditions / station data
/weather/warnings        → Severe weather alerts
/climate                 → Historical climate data
/radar                   → Live radar map
/search?q=[city]         → City search results
```

---

## Folder Structure (Frontend)

```
src/
├── api/
│   ├── openMeteo.ts        ← typed API client
│   ├── rainViewer.ts
│   ├── meteoAlarm.ts
│   └── nominatim.ts
├── components/
│   ├── CurrentWeather/
│   ├── HourlyForecast/
│   ├── DailyForecast/
│   ├── RadarMap/
│   ├── WarningBanner/
│   └── SearchBar/
├── pages/
│   ├── Home.tsx
│   ├── Forecast.tsx
│   ├── Warnings.tsx
│   ├── Radar.tsx
│   └── Climate.tsx
├── hooks/
│   ├── useWeather.ts
│   ├── useGeolocation.ts
│   └── useWarnings.ts
├── store/
│   └── useStore.ts         ← Zustand store
├── utils/
│   ├── weatherCodes.ts     ← WMO code → label/icon map
│   ├── formatters.ts
│   └── geocoding.ts
└── context/
    └── LocationContext.tsx
```

---

## Free API Summary

| API | Purpose | Cost |
|---|---|---|
| Open-Meteo | Forecast + historical data | Free, no key |
| RainViewer | Radar map tiles | Free, no key |
| MeteoAlarm | Weather warnings (Belgium + Europe) | Free RSS/GeoJSON |
| Nominatim | City search / geocoding | Free (rate-limited) |
| Suncalc | Sunrise/sunset calculation | Free npm library |

---

## Self-Improvement Loop

When a tool or API call fails:
1. Read the full error
2. Fix the script in `tools/`
3. Retest (check with user before re-running if it uses paid credits)
4. Update the relevant workflow with what was learned
5. Continue

---

> **Status:** Ready to build. Phase 1 (scaffold) is next.
