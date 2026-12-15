# keystroke — Roadmap & learning plan

> Single source of truth for goals, phases and the next actions. Keep this in the repo:
> the OS may change, but the plan (and code) live here.

## Goal

Reach a confident **junior** level (frontend + Node backend basics) and start applying for
internships/junior roles. The flagship portfolio project is **keystroke cloud** — a full-stack
extension of this app (accounts, synced history, leaderboard).

## Constraints

- Time: **1–2.5 h/day** (occasional 3 h), never at the cost of sleep.
- Location: **remote** preferred, other options considered.
- English: good enough to read docs and job posts.
- School: backend semester from January — C#, OOP, Linux, XML, Node.js + API.
- No internships through school (assume none) → apply directly.
- **Node** chosen for the backend (matches the course).

## Phases

| Phase | When | Outcome |
|---|---|---|
| **0. Recover + portfolio** | 15–31 Dec | Rest, no new topics. `keystroke` done; bring `gym-landing-page` and `shop-practice` to README + deploy. Three clean projects. |
| **1. Course = project base** | Jan – mid Feb | Follow the backend course. Frontend width: `react-router`, fetch patterns (loading/error/retry), forms + validation, component tests (Vitest + RTL). Build the API for the flagship along the way. |
| **2. Full-stack flagship** | mid Feb – Mar | React + Node/Express + SQLite/Postgres: auth, CRUD, error handling. Deploy (frontend Pages, backend Render/Railway free tier). Polish the two frontend projects. |
| **3. Offer mode** | from Mar, in parallel | CV, GitHub, hh.ru / Habr Career / LinkedIn / Telegram channels, internships, mock interviews. Apply early and often. |

## Weekly cadence

- 4–5 days: course/study (1–1.5 h) + project (0.5–1 h).
- 1–2 days: one career action (apply / read a vacancy / networking) + rest.
- Cap: ~2 h normally, 3 h occasionally. Weekends: sleep and life.

## Skills checklist

### Frontend
- [ ] React 19 + TypeScript (components, hooks, refs, controlled inputs)
- [x] Deployed project with build pipeline
- [ ] `react-router` (and `HashRouter` for Pages deep links)
- [ ] Data fetching: loading / error / retry / cancellation (~React Query basics)
- [ ] Forms + validation
- [ ] Shared state (Context; Zustand optional)
- [ ] CSS: grid/flex, responsive, design tokens
- [ ] Component tests (Vitest + React Testing Library)
- [ ] Git collaboration: branches, PRs, review
- [ ] Accessibility and performance basics

### Backend (course + extras)
- [ ] Node.js + Express
- [ ] REST + HTTP fundamentals
- [ ] Auth (JWT / sessions)
- [ ] SQL database (SQLite → Postgres)
- [ ] Validation and error handling
- [ ] `.env` / secrets, CORS
- [ ] OWASP basics (XSS, CSRF, SQL injection)
- [ ] Linux CLI, Docker basics
- [ ] C# / OOP / XML (from the course)

### TypeScript
- [ ] Generics
- [x] Type narrowing (`startedAt === null` guards etc.)

## Flagship: keystroke cloud

Extension of this repo, not a new unrelated project.

- [ ] **M1 — API scaffold:** Express + `/health`, repo layout (`server/`).
- [ ] **M2 — Auth:** register/login, user model, password hashing, JWT.
- [ ] **M3 — Sync:** push/pull run history per user.
- [ ] **M4 — Leaderboard:** best WPM per mode.
- [ ] **M5 — Deploy:** backend on a free tier, connect the React app, CORS + env secrets.
- [ ] **M6 — Harden:** input validation, rate limiting, OWASP basics, README + demo.

Security angle (ties to the interest in cyber): auth, tokens, XSS/CSRF, safer API.

## Career

- Channels: hh.ru, Habr Career, LinkedIn (good English helps), Telegram job channels, local product companies, open-source contributions.
- CV: 1 page, 3 projects, live demos, GitHub link.
- Apply early; rejections are normal. Mock interviews before real ones.
- **Age 17:** formal hiring/contracts can be restricted until 18 — internships, open source, freelance and contributions tolerate age better. Do not accept exploitative offers (e.g. ~15k).

## Burnout guardrails

- Rest is part of the plan, not a failure.
- Cut scope, not sleep.
- One project, one focus at a time.
- Re-check the direction (frontend vs security) after a rested week — not in a low point.

## Next 3 actions

1. Take a 2–4 day pause.
2. Bring `gym-landing-page` and `shop-practice` to README + deploy.
3. Start the flagship API scaffold in January (align with the Node course).

## Decision log

- 2026-12-15 — Flagship = extend `keystroke` into a full-stack app (keystroke cloud).
- 2026-12-15 — Backend = Node.js.
- 2026-12-15 — Plan lives in the repo (`docs/ROADMAP.md`).
