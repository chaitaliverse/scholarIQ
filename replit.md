# ScholarIQ

AI-powered Academic Analytics & Student Success Prediction SaaS platform for universities.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 8080, proxied at `/api`)
- `pnpm --filter @workspace/scholariq run dev` — run the React frontend (proxied at `/`)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string

## Demo Credentials

| Role    | Email                    | Password      |
|---------|--------------------------|---------------|
| Admin   | admin@scholariq.com      | Admin123!     |
| Faculty | faculty@scholariq.com    | Faculty123!   |
| Student | student@scholariq.com    | Student123!   |

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- API: Express 5 (port 8080, `artifacts/api-server`)
- DB: PostgreSQL + Drizzle ORM (`lib/db`)
- Frontend: React + Vite + Wouter + TanStack Query + Tailwind v4 + Shadcn UI + Recharts + Framer Motion
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec in `lib/api-spec`)
- Auth: JWT stored in localStorage; setAuthTokenGetter wired in main.tsx

## Where things live

- `artifacts/api-server/src/` — Express API routes, middleware
- `artifacts/scholariq/src/` — React frontend pages and components
- `lib/db/` — Drizzle schema (source of truth for data model)
- `lib/api-spec/` — OpenAPI YAML spec (source of truth for API contract)
- `lib/api-client-react/src/generated/` — Generated React Query hooks (do not edit)
- `lib/api-zod/src/generated/` — Generated Zod schemas (do not edit)

## Architecture decisions

- **JWT auth**: Token stored in localStorage, injected into every API call via `setAuthTokenGetter` from `@workspace/api-client-react`. The `useGetMe` hook is used to validate the session on mount.
- **Light theme as default**: `defaultTheme="light"` in App.tsx, dark mode available via settings toggle. Sidebar stays intentionally dark for contrast.
- **Contract-first API**: OpenAPI spec lives in `lib/api-spec`, Orval generates hooks + schemas. Always run codegen after spec changes.
- **Role-based access**: Admin, Faculty, Student roles. Sidebar nav adapts per role. All endpoints are accessible to authenticated users.
- **Proxy routing**: The Replit proxy routes `/api` → port 8080 (API server) and `/` → frontend. No hardcoded URLs needed.

## Product

- **Landing page**: Full marketing site with features, stats, testimonials, pricing, CTA
- **Dashboard**: KPI cards (students, CGPA, at-risk, attendance) + AreaChart trends + BarChart dept breakdown + at-risk list
- **Students**: Searchable table with risk badges, links to profiles
- **Student Profile**: CGPA trend chart, subject radar, AI dropout prediction gauge, recommendations, study plan
- **Analytics**: Performance trends, CGPA distribution, department radar, leaderboard
- **Attendance**: Mark attendance form, bar chart overview, summary + records tables
- **Courses**: Grid view with pass rate / attendance badges, detail page with grade distribution pie chart
- **AI Chat**: Conversational interface with suggested prompts and real API integration
- **Notifications**: Typed notifications with mark-read functionality
- **Activity Log**: Full audit trail with search
- **Leaderboard**: Podium for top 3 + full rankings table
- **Settings**: Profile, dark mode toggle, notification preferences

## User preferences

- Premium light theme (white/soft blue/purple gradient) with dark sidebar for contrast
- Real data everywhere — no placeholders, no mock data
- TypeScript strict, no `any` types

## Gotchas

- Deep imports from `@workspace/api-client-react/src/...` fail (Vite resolves via `exports` map). Always import from `@workspace/api-client-react` root.
- After changing `lib/api-spec`, always run `pnpm --filter @workspace/api-spec run codegen` before testing.
- `pnpm run typecheck` (not `build`) is the right way to verify — `build` needs `PORT`/`BASE_PATH` env vars.

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
