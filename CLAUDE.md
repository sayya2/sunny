@AGENTS.md

## Commands
- Dev: `npm run dev`
- Build: `npm run build`
- Lint: `npm run lint` (ESLint 9)
- Type-check: `npx tsc --noEmit`

## Notes
- Static export (`output: "export"`) — no server-side features
- Tailwind v4 — config is in `app/globals.css` via `@theme {}`, no `tailwind.config.*`
- Images must use `unoptimized: true` (static export constraint)
