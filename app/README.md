# MET — Belgium Weather

A live weather web app for Belgium inspired by [meteo.be](https://www.meteo.be/). Built with the WAT framework (Workflows, Agents, Tools).

**Live site:** https://app-sigma-rouge-67.vercel.app

**GitHub:** https://github.com/studyjay00785-pixel/MET-weather

---

## Features

- **Current conditions** — temperature, humidity, wind speed & direction, precipitation
- **Hourly forecast** — 24-hour rolling strip starting from your current local time, with a temperature line chart
- **7-day forecast** — daily min/max, weather icon, rain sum
- **Live radar map** — animated precipitation radar over Belgium (RainViewer, 13 frames, play/pause)
- **Weather warnings** — MeteoAlarm Belgium feed with colour-coded alerts (green / yellow / orange / red)
- **City search** — Nominatim autocomplete, Belgium only, with debounce
- **Auto geolocation** — detects your location on load, shows your city in the search bar
- **4 languages** — EN / FR / NL / DE switcher, full UI translation
- **Dark mode** — toggle in the navbar
- **Responsive** — mobile-first layout with hamburger menu

---

## Tech Stack

| Layer | Choice |
|---|---|
| Frontend | React 19 + TypeScript |
| Bundler | Vite 8 |
| Styling | Tailwind CSS v4 |
| Charts | Recharts |
| Maps | Leaflet.js + react-leaflet |
| State | Zustand |
| Routing | React Router v6 |
| i18n | react-i18next |
| Hosting | Vercel |

---

## APIs (all free, no key required)

| API | Purpose |
|---|---|
| [Open-Meteo](https://open-meteo.com/) | Hourly + daily forecast, historical data |
| [RainViewer](https://www.rainviewer.com/api.html) | Animated precipitation radar tiles |
| [MeteoAlarm](https://www.meteoalarm.org/) | Weather warnings for Belgium |
| [Nominatim](https://nominatim.openstreetmap.org/) | City search and reverse geocoding |
| [suncalc](https://github.com/mourner/suncalc) | Sunrise / sunset times |

---

## Project Structure

```
MET/
├── app/                        # React frontend (Vite)
│   ├── src/
│   │   ├── api/                # Typed API clients
│   │   │   ├── openMeteo.ts
│   │   │   ├── nominatim.ts
│   │   │   ├── rainViewer.ts
│   │   │   └── meteoAlarm.ts
│   │   ├── components/
│   │   │   ├── CurrentWeather/
│   │   │   ├── HourlyForecast/
│   │   │   ├── DailyForecast/
│   │   │   ├── RadarMap/
│   │   │   ├── SearchBar/
│   │   │   ├── Navbar/
│   │   │   ├── Skeleton/
│   │   │   └── ErrorBoundary/
│   │   ├── pages/              # Home, Forecast, Radar, Warnings, Climate
│   │   ├── hooks/              # useWeather, useGeolocation, useWarnings
│   │   ├── store/              # Zustand store
│   │   ├── types/              # Shared TypeScript types
│   │   ├── utils/              # weatherCodes, formatters
│   │   └── i18n/               # EN / FR / NL / DE locale files
│   ├── vercel.json             # SPA rewrite rules
│   └── vite.config.ts
├── workflows/                  # WAT framework SOPs
├── tools/                      # Python API validation scripts
└── plan.md                     # Build plan
```

---

## Pages & Routes

| Route | Page |
|---|---|
| `/` | Homepage — current conditions + hourly + daily |
| `/forecast` | Full hourly + 7-day forecast |
| `/radar` | Animated precipitation radar map |
| `/warnings` | MeteoAlarm weather warnings |
| `/climate` | Climate data (coming soon) |

---

## Local Development

```bash
cd app
npm install
npm run dev
```

Dev server runs at `http://localhost:5173`.

The MeteoAlarm warnings feed is proxied through Vite in development (CORS workaround). In production on Vercel, warnings silently return empty — a serverless proxy function is the next step.

---

## Deploy

```bash
cd app
vercel deploy --prod
```

Requires [Vercel CLI](https://vercel.com/docs/cli) and a Vercel account.

---

## WAT Framework

This project uses the WAT (Workflows, Agents, Tools) architecture:

- **Workflows** (`workflows/`) — Markdown SOPs that define each build phase
- **Agent** — Claude coordinates execution by reading workflows and calling tools
- **Tools** (`tools/`) — Python scripts for deterministic tasks (API validation, data export)

See `CLAUDE.md` for full agent instructions.
