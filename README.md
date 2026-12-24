# Flatzi

Flatzi is a local-first study cockpit with a midnight-ocean identity for working through twelve hands-on engineering curricula in one focused place. It combines a Today view, complete course paths, a focused lesson workspace, progress analytics, and a resource library into a single responsive web app.

Everything runs in the browser. There is no account, backend, or analytics, and all study progress stays in `localStorage`.

## Curriculum

| Course | Units / lessons | Required time | Required tasks | Optional tasks |
| --- | ---: | ---: | ---: | ---: |
| HF Agents | 5 units | 29 h | 35 | 0 |
| TypeScript AI Agents | 1 | 40m | 1 | 5 |
| Agentic Engineering with Pi | 2 blocks | 94m | 11 | 0 |
| Hello Minikube | 1 unit | 3 h | 7 | 0 |
| Kubernetes Basics | 6 units | 7.5 h | 6 | 0 |
| Networking in 25 Minutes | 1 lesson | 26m | 7 | 0 |
| Yazi File Manager | 1 lesson | 19m | 1 | 0 |
| Rust desde cero | 7 units | 16.9 h | 26 | 0 |
| Go with Gin Framework | 2 blocks | 122m | 10 | 0 |
| Why Your AI Generates Crap Code | 1 lesson | 24m | 7 | 0 |
| Another Hackathon Win! | 1 lesson | 12m | 12 | 0 |
| Learn Go with Tests | 4 units | 30.1 h | 37 | 0 |
| **Total** | **32** | **92.1 h** | **160** | **5** |

Required time and progress exclude optional practice. Checked optional tasks still count as studied time: TypeScript AI Agents adds up to 2 h across its 5 optional tasks. The other courses have no optional filler.

## Features

- **Today = home:** one "Up next" card with the next lesson's remaining required tasks and time, followed by a compact "Your path" list of all twelve courses with progress and a direct link into each. `#/courses` serves Today and existing `#/plan` / `#/dashboard` aliases remain valid.
- **Course = complete path:** a compact course hero with progress ring, then a week accordion where the current week starts open. Opening a week reveals its lessons with one lesson open at a time. A lesson leads with required tasks, folds optional practice and "Your work" (notes, deliverable, scratchpad), and shows an inline completion CTA to the next lesson when done. Unit-based courses such as HF Agents, Hello Minikube, Kubernetes Basics, Rust desde cero and Learn Go with Tests use one accordion per official unit with a single checkbox per topic, without a nested day layer.
- **Progress = review:** global overview separating studied time from required plan estimates, course-by-course rings and week bars, a visible Study rhythm heatmap, and closed-by-default folds for Deliverables, Badges, Assessments and Data and backup.
- **Trackers = simple counters:** Today carries lightweight day counters outside the course totals, such as the 60-day Anki Italiano · Pokémon Nero e Bianco It tracker, with manual mark/undo/reset controls saved in the same local backup.
- **Resources = library:** grouped official references, the source videos for the agent-engineering, networking, Yazi, Gin, AI-config and hackathon courses, the Rust and Learn Go with Tests books, and the Pokémon Black/White script corpus for future Anki decks, with per-set notes. Assessments live only in Progress.
- **Ocean identity:** sea-blue palette, original whale brand mark, low-opacity background SVG bubbles rising toward a faint surface glow, and a route-aware top-bar boat scene that hides on narrow phones.
- **Local persistence:** automatic saves, cross-tab sync, corrupt-data backup, JSON export, previewed import, and a confirmed two-step reset.
- **Accessible interface:** keyboard-focused dialogs, skip navigation, visible focus states, reduced-motion support, responsive layouts, and touch-friendly 44 px controls.

## Getting started

Requires Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

Open the URL printed by Vite, then start checking off tasks. Progress is saved automatically in the current browser.

### Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Type-check and build the production bundle into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run Oxlint |
| `npm run typecheck` | Run the TypeScript project build |
| `npm test` | Run the Vitest suite once |
| `npm run check` | Run lint, typecheck, and tests together |

## Data and backups

- Progress is stored under the `flatzi.progress.v1` local storage key. Required and optional task checks share the same state, so optional study time survives reloads and backups.
- If saved data cannot be parsed, Flatzi preserves the raw value under `flatzi.progress.v1.backup` and starts with clean state.
- Open tabs synchronize changes through storage events.
- The Progress page's Data and backup fold can export a versioned JSON backup containing required and optional task checks, notes, snippets, deliverables, assessments, and resource notes.
- Import accepts the exported JSON format, previews what will be restored, and asks before replacing existing progress.
- Resetting progress requires confirmation and clears persisted Flatzi state.

Changing browsers, profiles, or devices does not transfer data automatically; export a backup first.

## Project structure

```text
src/
  components/   Shared layout, dialogs, ocean scenes, toasts, icons, and UI pieces
  data/         Courses, lessons, tasks, badges, and resources
  lib/          Progress calculations, storage, routing, dates, formatting, and focus helpers
  state/        Progress reducer, provider, and context hook
  styles/       Design tokens, base layout, ocean atmosphere, components, and view styles
  tests/        Vitest coverage for curriculum and progress logic
  views/        Today (Catalog), Course, Progress, and Resources
```

## Stack

- React 19 and TypeScript
- Vite 8
- Oxlint
- Vitest
- Lucide icons
- Self-hosted Bricolage Grotesque and Plus Jakarta Sans fonts

## Documentation

- [`PRODUCT.md`](PRODUCT.md) describes the product purpose, audience, and principles.
- [`DESIGN.md`](DESIGN.md) documents the visual system and interaction patterns.
- [`.opencode/skills/flatzi-course-authoring/SKILL.md`](.opencode/skills/flatzi-course-authoring/SKILL.md) defines how to add or realign courses from official curricula, docs, tutorials, or YouTube videos.
