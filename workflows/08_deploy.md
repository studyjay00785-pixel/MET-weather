# Workflow: 08 — Deploy

## Objective
Deploy the MET app to Vercel from the `app/` subdirectory.

## Steps

1. Add `vercel.json` in `app/` — rewrites all routes to `/index.html` (required for React Router SPA)
2. Install Vercel CLI globally if not present
3. Run `vercel` from `app/` — follow prompts to link project
4. Confirm production URL

## Constraints
- Build command: `npm run build`
- Output directory: `dist`
- Root directory must be set to `app/` (not repo root)
- SPA rewrite rule is mandatory — without it, direct URL loads like `/radar` return 404 on Vercel
- MeteoAlarm CORS proxy only works in dev (Vite server proxy). In production, the `/api/meteoalarm` path needs a Vercel serverless function or the warnings feature silently fails (acceptable for MVP)
