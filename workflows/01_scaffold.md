# Workflow: 01 — Scaffold

## Objective
Bootstrap the MET weather app using Vite + React + TypeScript inside `MET/app/`, install all core dependencies, and verify the dev server runs cleanly.

## Required Inputs
- Project root: `MET/`
- App directory: `MET/app/`
- Node.js and npm must be available on PATH

## Steps

1. **Scaffold Vite app**
   ```bash
   cd "MET/"
   npm create vite@latest app -- --template react-ts
   cd app
   npm install
   ```

2. **Install core dependencies**
   ```bash
   npm install react-router-dom zustand react-i18next i18next suncalc recharts leaflet
   npm install @types/leaflet @types/suncalc --save-dev
   ```

3. **Install and configure Tailwind CSS**
   ```bash
   npm install -D tailwindcss @tailwindcss/vite
   ```
   - Add `@tailwindcss/vite` plugin to `vite.config.ts`
   - Add `@import "tailwindcss"` to `src/index.css`
   - Remove boilerplate from `src/App.css` and `src/App.tsx`

4. **Verify**
   ```bash
   npm run dev
   ```
   Dev server should start on `http://localhost:5173` with no errors.

## Expected Output
- `MET/app/` contains a working Vite + React + TypeScript project
- Tailwind utility classes render correctly
- All imports resolve without TypeScript errors

## Known Constraints
- Nominatim has a rate limit: max 1 request/second, must include a `User-Agent` header
- MeteoAlarm RSS feed may require a CORS proxy in development; note if encountered
