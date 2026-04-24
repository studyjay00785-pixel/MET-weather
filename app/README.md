# MET — Belgium Weather

A live weather web app for Belgium inspired by [meteo.be](https://www.meteo.be/). Built with the WAT framework (Workflows, Agents, Tools).

**Live site:** https://app-sigma-rouge-67.vercel.app

---

## Features

- **Current conditions** — temperature, humidity, wind, precipitation
- **Hourly forecast** — 24h rolling strip from your current local time + temperature chart
- **7-day forecast** — daily min/max, weather icon, rain sum
- **Live radar map** — animated precipitation radar over Belgium (play/pause)
- **Weather warnings** — MeteoAlarm Belgium alerts (green/yellow/orange/red)
- **City search** — autocomplete for Belgian cities, auto-detects your location
- **4 languages** — EN / FR / NL / DE
- **Dark mode** — toggle in the navbar
- **Responsive** — mobile-first with hamburger menu

---

## Tech Stack

| Layer | Choice |
|---|---|
| Frontend | React 19 + TypeScript |
| Bundler | Vite 8 |
| Styling | Tailwind CSS v4 |
| Charts | Recharts |
| Maps | Leaflet.js + RainViewer |
| State | Zustand |
| Routing | React Router v6 |
| i18n | react-i18next |
| Hosting | Vercel |

---

## APIs (all free, no key required)

| API | Purpose |
|---|---|
| [Open-Meteo](https://open-meteo.com/) | Hourly + daily forecast |
| [RainViewer](https://www.rainviewer.com/api.html) | Animated radar tiles |
| [MeteoAlarm](https://www.meteoalarm.org/) | Weather warnings |
| [Nominatim](https://nominatim.openstreetmap.org/) | City search + geocoding |

---

## Local Development

```bash
cd app
npm install
npm run dev
```

Dev server runs at `http://localhost:5173`

---

## Deploy

```bash
cd app
vercel deploy --prod
```
