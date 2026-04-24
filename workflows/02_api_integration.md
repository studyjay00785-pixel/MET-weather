# Workflow: 02 — API Integration

## Objective
Validate all four external APIs, save sample responses to `.tmp/`, then build typed TypeScript clients in `app/src/api/`.

## APIs

| API | Base URL | Auth |
|---|---|---|
| Open-Meteo | `https://api.open-meteo.com/v1/forecast` | None |
| RainViewer | `https://api.rainviewer.com/public/weather-maps.json` | None |
| MeteoAlarm | `https://feeds.meteoalarm.org/feeds/meteoalarm-legacy-atom-belgium` | None |
| Nominatim | `https://nominatim.openstreetmap.org/search` | None (rate-limited) |

## Steps

1. **Validate APIs** — run each tool in `tools/`, save JSON to `.tmp/`
   ```bash
   python tools/test_open_meteo.py
   python tools/test_nominatim.py
   python tools/test_rainviewer.py
   python tools/test_meteoalarm.py
   ```

2. **Build TypeScript clients** in `app/src/api/`
   - `openMeteo.ts` — typed forecast + historical fetcher
   - `nominatim.ts` — city search / geocoding
   - `rainViewer.ts` — radar tile manifest fetcher
   - `meteoAlarm.ts` — Belgium warnings feed parser

3. **Build shared types** in `app/src/types/weather.ts`

## Constraints
- Nominatim: max 1 req/sec, must send `User-Agent: MET-weather-app`
- MeteoAlarm: RSS/Atom XML — parse in browser using DOMParser
- RainViewer: tile URLs expire; always fetch fresh manifest before rendering
- Open-Meteo: Belgium default = lat 50.85, lon 4.35 (Brussels)

## Expected Output
- `.tmp/open_meteo_sample.json`
- `.tmp/nominatim_sample.json`
- `.tmp/rainviewer_sample.json`
- `.tmp/meteoalarm_sample.xml`
- `app/src/api/openMeteo.ts`
- `app/src/api/nominatim.ts`
- `app/src/api/rainViewer.ts`
- `app/src/api/meteoAlarm.ts`
- `app/src/types/weather.ts`
