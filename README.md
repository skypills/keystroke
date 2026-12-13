# keystroke

A terminal-styled typing trainer. Type a text against the clock and measure your WPM and accuracy.
React 19 + TypeScript + Vite, no backend.

## Features

- Three modes: **Time** (15/30/60s), **Words**, **Quote** (loaded from an API with retry)
- English and Russian word/text pools
- Live WPM, accuracy and a caret; per-character correct/incorrect highlighting
- Results screen, personal best, and run history in `localStorage`
- Hidden input with focus lock, paste blocked
- Self-hosted JetBrains Mono; accessible focus styles and reduced-motion support

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Preview the production build |
| `npm run typecheck` | `tsc -b` |
| `npm run lint` | Run oxlint |
| `npm test` | Run unit tests (node:test) |

## Deploy

Pushes to `main` build the app and deploy to GitHub Pages via `.github/workflows/deploy.yml`.
Enable it once in **Settings → Pages → Source: GitHub Actions**.

## Docs

- Spec: [`docs/SPEC.md`](docs/SPEC.md)
