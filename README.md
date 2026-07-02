# Meeting Cost Clock

A small showcase app built by [ORANGETRIBE](https://github.com/hugo-andre-dev) on our
[standard client starter template](https://github.com/hugo-andre-dev/client-starter-template),
demonstrating our design and quality bar for prospective clients.

Start a meeting, enter the headcount and average hourly rate, and watch the running cost tick up
in real time. Stop the clock to log it — logged meetings and their running total persist locally
so you can see the cumulative cost of your recurring meetings.

**Live demo:** see the repo's About section / GitHub Pages link.

## Stack

- `apps/web` — Vite + React + TypeScript (the demo app; deployed to GitHub Pages)
- `apps/api` — Express + TypeScript (kept from the starter template scaffold; unused by this demo)
- ESLint (flat config) + Prettier, shared at the root
- Vitest + Testing Library for tests
- GitHub Actions: CI (format check, lint, test, build) on every push, plus a Pages deploy on push
  to `main`

## Local development

```
npm install
npm run dev
```

Opens the app on `http://localhost:5173`.

## Scripts (run from the repo root)

| Command                | What it does                                  |
| ---------------------- | --------------------------------------------- |
| `npm run dev`          | Run web + api locally, one command            |
| `npm run build`        | Type-check and build both apps for production |
| `npm test`             | Run both apps' test suites (Vitest)           |
| `npm run lint`         | ESLint across the whole repo                  |
| `npm run format`       | Prettier — write                              |
| `npm run format:check` | Prettier — check only (used in CI)            |

## Deploying

`apps/web` builds to a static bundle and deploys to GitHub Pages via
`.github/workflows/deploy.yml` on every push to `main`.
