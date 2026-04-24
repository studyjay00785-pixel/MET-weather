# Workflow: 03 — Core Components

## Objective
Build the Zustand store, data hooks, utility functions, and all core UI components. By the end, the homepage shows live Brussels weather.

## Build Order (each step depends on the previous)

1. Zustand store — location, language, forecast cache, warnings
2. React Router shell — page layout + routes
3. Hooks — useGeolocation, useWeather, useWarnings
4. Utils — weatherCodes.ts (WMO → label/icon), formatters.ts
5. SearchBar — Nominatim autocomplete
6. CurrentWeather — current conditions card
7. HourlyForecast — 48h scrollable strip + Recharts temperature line
8. DailyForecast — 7-day cards

## Constraints
- WMO codes reference: https://open-meteo.com/en/docs (codes 0–99)
- Default location: Brussels (lat 50.85, lon 4.35)
- All text strings must go through i18next (even in MVP components)
- Dark mode: use Tailwind `dark:` variants throughout
