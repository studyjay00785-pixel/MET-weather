# Workflow: 07 — Polish

## Objective
Harden the UI: code-split heavy libraries, fix mobile layout, add proper loading/error states, accessibility, and subtle animations.

## Steps

1. **Code splitting** — lazy-load Radar page (Leaflet ~400kb) so homepage stays fast
2. **Mobile** — navbar collapses on small screens, cards stack properly
3. **Accessibility** — ARIA live regions for loading, focus trapping in search dropdown
4. **Loading skeleton** — shimmer placeholder while forecast fetches
5. **Error boundary** — catch render crashes, show friendly fallback
6. **Animations** — fade-in on page load, subtle hover states

## Constraints
- Dark mode uses Tailwind `dark:` class strategy (class on root div) — already wired
- Lazy load with React.lazy + Suspense; Radar is the only heavy page
- Keep animations CSS-only (no extra animation library)
