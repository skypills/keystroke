<div align="center">

# keystroke

**A terminal-styled typing trainer — type a passage against the clock and measure your WPM and accuracy.**

[Live demo](https://skypills.github.io/keystroke/) · [Spec](docs/SPEC.md)

[![Deploy](https://github.com/skypills/keystroke/actions/workflows/deploy.yml/badge.svg?branch=main)](https://github.com/skypills/keystroke/actions/workflows/deploy.yml)
![React 19](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=white)
![TypeScript strict](https://img.shields.io/badge/TypeScript-strict-3178c6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)
![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)

![keystroke screenshot](docs/screenshot.png)

</div>

## What it is

A small, dependency-light typing trainer. Pick a mode, start typing, and get live **WPM**, **accuracy**,
per-character feedback and a results card. Three modes, English/Russian texts, a personal best and run
history. No backend — everything runs in the browser.

## Features

- **Three modes:** Time (15/30/60s), Words, and Quote (fetched from an API with loading/error/retry)
- **Live metrics:** WPM, accuracy and correct-character count, updated while you type
- **Per-character feedback:** correct / incorrect (with an underline, not colour only) / pending
- **Caret** and **word-level wrapping** — words never break mid-way
- **Results card** with final WPM, accuracy and time; **personal best**
- **Run history** in `localStorage` (last 50 runs)
- **Reliable capture:** hidden input with focus lock; paste is blocked
- **Accessibility:** visible focus, `prefers-reduced-motion`, errors not conveyed by colour alone
- **Self-hosted** JetBrains Mono (no external CDN)

## Tech stack

React 19 · TypeScript (strict) · Vite · oxlint · `node:test` · GitHub Actions → GitHub Pages

## How it works

The React state lives in `App`, while the interesting logic is kept as **pure functions** in `lib` —
so it can be unit-tested without a DOM:

```
keyboard → hidden input → App state → pure helpers (lib) → UI
```

- `lib/stats.ts` — `countCorrect`, `computeWpm`, `computeAccuracy`. WPM = `(correct / 5) / (seconds / 60)`; accuracy = `correct / typed`.
- `lib/typing/game.ts` — `isFinished`: **Time** ends on the timer, **Words/Quote** end when the text is typed. One rule per mode, so the modes never interfere.
- `lib/typing/text.ts` — EN/RU text pools; Time builds a longer passage from several texts.
- `lib/storage.ts` — history persistence with a safe `localStorage` fallback.

A few deliberate choices:

- **Pure logic vs UI** — metrics and completion rules are plain functions, tested independently.
- **Hidden input + focus lock** — keystrokes are captured reliably; `readOnly` blocks typing after finish.
- **Word-level wrapping** — characters are grouped into `white-space: nowrap` words, so the caret (an atomic inline element) can't split a word across lines.
- **Quote mode race guard** — switching modes during a fetch is ignored, so a late response can't overwrite the current text.

## Project structure

```
src/
  App.tsx            # state, handlers, layout
  components/
    TextDisplay.tsx  # per-character rendering + caret
  lib/
    stats.ts         # WPM / accuracy
    storage.ts       # localStorage history
    typing/
      game.ts        # isFinished (mode-aware)
      text.ts        # text pools, generators
  assets/fonts/      # JetBrains Mono (woff2 + OFL)
docs/SPEC.md
.github/workflows/deploy.yml
```

## Getting started

```bash
git clone https://github.com/skypills/keystroke.git
cd keystroke
npm install
npm run dev
```

| Command | What it does |
|---|---|
| `npm run dev` | Dev server |
| `npm run build` | Type-check + production build |
| `npm run preview` | Preview the build |
| `npm run typecheck` | `tsc -b` |
| `npm run lint` | oxlint |
| `npm test` | Unit tests (`node:test`) |

## Deploy

Pushing to `main` builds and deploys to GitHub Pages via `.github/workflows/deploy.yml`
(enable once under **Settings → Pages → Source: GitHub Actions**).

## Roadmap

- Code mode (needs a `textarea` + newline rendering)
- Stats page with `react-router` (`HashRouter`, so deep links work on Pages)
- Mobile virtual-keyboard polish

See [`docs/ROADMAP.md`](docs/ROADMAP.md) for the full plan (keystroke cloud: accounts, synced
history and a leaderboard).

## License

MIT — see [LICENSE](LICENSE). The bundled **JetBrains Mono** font is licensed under the
SIL Open Font License 1.1 (`src/assets/fonts/OFL.txt`). Quotes are provided by
[dummyjson.com](https://dummyjson.com).

---

Built by [@skypills](https://github.com/skypills) as a learning project.
