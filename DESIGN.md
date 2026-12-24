# Flatzi — Design

## Direction

**Night-mode ocean cockpit with a sea-blue signal.** Deep navy surfaces, flat quiet panels, big tight Bricolage Grotesque headlines and calm Plus Jakarta Sans body text. Sea blue is the signal for progress and primary action; course accents (sea blue for HF AI Agents, Pi and Why Your AI Generates Crap Code; teal for Hello Minikube, Networking in 25 Minutes and Go with Gin Framework; pink for Kubernetes Basics and Another Hackathon Win!; sand for TypeScript AI Agents, Yazi File Manager, Rust desde cero and Learn Go with Tests) tag the twelve courses consistently across catalog cards, course heroes and rows. A stylized whale anchors the brand, low-opacity SVG bubbles rise through the fixed page background toward a faint surface glow, and a small boat in the top bar changes its nautical detail with the active route.

The interface is deliberately restrained: thin lines and dividers do the structural work, radii stay compact, panel shadows and decorative glows are removed, and each view gets one clear job with one primary action where practical. Ocean atmosphere comes from the palette, typography and subtle backdrop motion rather than layered cards or extra effects.

Flatzi takes a dark educational vibe as inspiration only. No third-party logos, imagery, copy or trademarks are used; the whale mark, wording, nautical scenes and components are original.

## Tokens

Defined in `src/styles/tokens.css`.

- **Backgrounds:** `--bg: #060B12`, `--surface: #0C1622`, `--surface-2: #112030`, `--surface-3: #182B3F`, `--deep: #072B47`, `--deep-2: #063553`.
- **Signal:** `--neon: #38BDF8`, `--neon-2: #22D3EE`, `--neon-ink: #03131F` (text on signal), `--neon-soft: rgba(56, 189, 248, 0.12)`. The internal `--neon*` token names are retained for compatibility even though the signal is ocean blue.
- **Accents:** pink `#FF9FF2`, teal `#2DD4BF`, sand `#F2C94C`, red `#FC3554`, each with an `-ink` text variant that passes AA on dark surfaces. HF AI Agents uses the sea-blue `ocean` accent.
- **Text:** `--text: #FCFCFC`, `--muted: #C4C8CE`, `--faint: #8B9299`, `--ink-on-accent: #07111A`.
- **Lines:** `--line: rgba(252, 252, 252, 0.09)`, `--line-strong: rgba(252, 252, 252, 0.18)`.
- **Radii:** 8 / 12 / 16 / 20 / pill (`--radius-md: 16px`, `--radius-lg: 20px`).
- **Typography:** `--font-display: 'Bricolage Grotesque Variable', ...`, `--font-body: 'Plus Jakarta Sans Variable', ...`, `--font-mono: ui-monospace, 'SF Mono', Menlo, Consolas, monospace`.
- **Spacing scale:** 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80.
- **Effects:** `--shadow-panel: none`; panels stay flat and rely on 1 px lines and dividers. Only dialogs/toasts use `--shadow-pop`.
- **Motion:** 160 ms for controls and checkbox ticks, 320 ms for panels, folds, bars and rings, with a short check pop and fold fade. All disabled or simplified under `prefers-reduced-motion: reduce`.

## Typography

- Display: Bricolage Grotesque, weight 700, tight tracking (-0.03em to -0.02em), `text-wrap: balance`. Hero `clamp(2rem, 3.6vw, 3rem)`, course hero `clamp(1.9rem, 3.8vw, 2.75rem)`, page title `clamp(1.75rem, 3vw, 2.35rem)`, section title `clamp(1.25rem, 2vw, 1.5rem)`, card title around 1.05–1.3rem.
- Body: Plus Jakarta Sans, 14–17 px, line-height 1.5–1.6, max measure around 68ch. Muted by default in supporting copy.
- Numerals: display font with `font-variant-numeric: tabular-nums` on stat values and progress numbers.
- Labels: 12–13 px, weight 600, sentence case without decorative uppercase tracking.

## Layout

- Max content width 1180 px, 16–24 px side padding; mobile-first.
- **Top bar (desktop / tablet):** whale brand mark left, three nav links center (Today, Progress, Resources), a small route-aware boat companion and streak pill right. The companion swaps its SVG scene per route (whale tail, plotted route, lighthouse or book) with a gentle fade. On small screens the top nav is replaced by a fixed bottom nav with icons + labels, and the companion is hidden. A skip link jumps to `#main`.
- **Ocean layer:** a fixed SVG field of 23 low-opacity bubbles rises slowly toward a subtle top-of-page surface glow, fading in below the fold and out near the surface. It is decorative, pointer-inert and stops at varied depths under reduced motion. Heroes stay clean and compact with no extra bubbles or glows.
- **Today = home:** page heading "Today", then an "Up next" panel with lesson context, oversized title, summary, remaining tasks/time, one primary CTA and a small "Still to do" list beside it. A compact "Trackers" panel follows with a big day counter, progress bar and mark/undo/reset controls, then "Your path": a compact full-width list of the twelve courses with accent dot, title, next-lesson line, progress bar and right-edge arrow. No metric strip, heatmap, badges or extra panels. `#/courses` renders Today and legacy route aliases are preserved.
- **Course = complete path:** a back link to Today, then a compact course hero (state, provider/level/units or lessons/estimate, title, summary, primary lesson CTA, ghost official-course link, progress ring and task/time totals). Below, "Course plan" is a week accordion with the current week open initially and only one week open at a time; each week header shows its label (for example `W1`, `Tutorial`, `Module 1` or `Unit 0`), title, task count, progress meter and chevron. Inside regular courses, days form a single-open accordion. The open day places required tasks first, then a folded "Optional practice" panel, then a folded "Your work" panel holding notes, the deliverable editor and scratchpad. A complete day shows an inline completion row with a next-lesson CTA. Unit-based courses such as HF Agents, Hello Minikube and Kubernetes Basics render each official unit as a top-level accordion section with one checkbox per topic directly inside; no nested day header, optional panel or working panel appears when the unit has none. No course tabs, assessment checklists or duplicated progress/time blocks.
- **Progress = review:** overview panel (global ring plus five stats), course-by-course cards with unit/week bars, a visible Study rhythm heatmap, then closed-by-default folds for Deliverables, Badges, Assessments and Data and backup.
- **Resources = library only:** grouped official references, source videos, the Rust and Learn Go with Tests books and the Pokémon Black/White script corpus for future Anki decks, with per-set notes. Assessments do not appear here.

## Components

- **Panels:** `--surface` with 1 px `--line`, 16–20 px radius, no shadow. Feature panels (hero, course hero, overview) use the same flat treatment; data panels stay quiet. No nested identical card grids.
- **Buttons:** primary sea blue with dark ink; secondary dark with border; ghost text; danger red outline. Min height 44 px, pill radius, visible 2 px focus ring (sea blue at 0.78) offset 2 px.
- **Pills/badges:** small, 600 weight; tone by accent/neutral; never color-only — text carries the meaning.
- **Progress ring:** SVG circle with sea-blue stroke, rounded caps, centre slot for percent and caption; exposed with an accessible label.
- **Progress bar:** 8 px track (`rgba(255,255,255,.08)`), sea-blue fill, optional course accent; `role="progressbar"` with aria values.
- **Optional practice:** a closed-by-default native details fold below required tasks, summarising checked/total and extra minutes. Open, it explains that optional tasks never block completion but count as studied time. Required progress stays in the lesson header and rings.
- **Lesson work & completion:** "Your work" is a closed-by-default details fold unless it already has saved content or the day just became complete. Completion appears inline as a sea-blue confirmation row with a tick, next-step text and a primary CTA; no lesson modal interrupts the flow.
- **Week accordion:** week headers are full-width buttons with `aria-expanded` and `aria-controls`; the open panel reveals its goal and days. Only the destination week opens from a deep link, and the page scrolls to the target lesson.
- **Heatmap:** 18 week columns x 7 days, 12 px cells, five blue levels from empty `#16202B` to sea blue; month labels above, Mon/Wed/Fri on the left, legend "Less -> More". Container exposes a summary label; each cell has a tooltip title.
- **Badges:** tier ring, icon, title, description and state (date unlocked or hint). Locked badges desaturate but keep readable text.
- **Deliverables:** read-only rows inside the closed-by-default Progress fold show course/week/lesson meta, deliverable title, status pill, saved note and safe http(s) proof link, plus an "Open lesson" link. Editing happens only in the Course lesson editor.
- **Folds:** native `<details className="fold">` for Progress sections and `<details className="lesson-fold">` inside lessons, each with a full-width summary, right-aligned meta and rotating chevron. Dense Progress sections and lesson optional/work groups start closed; content remains available without JavaScript state.
- **Celebration dialog:** native `<dialog>` with display title, message, and 1–2 actions; dismiss with Escape or backdrop.
- **Toasts:** bottom-right (above the mobile nav), auto-dismiss, `aria-live="polite"` via one persistent region.

## Accessibility

- Semantic landmarks: header, nav, main, footer. One `h1` per view.
- Keyboard: skip link, native controls and details toggles, dialog focus trap via `<dialog>`, focus restored on close, no Tab hijacking in textareas.
- State is never conveyed by color alone: checkboxes use a tick + `aria-checked`, badges say Locked/Unlocked, completion shows text.
- Body and muted text meet AA on all surfaces; sea blue is used for large text or with dark ink on fill.
- Interactive controls meet a 44 px minimum height (including deliverable row links); inline text links are the exception.
- `prefers-reduced-motion` removes transforms, animations and long transitions; ring/bar animation uses stroke/dash transitions only.

## Voice

Plain, warm, concise English. Verb-first CTAs ("Start lesson 1", "Continue with lesson 3", "Next lesson", "Open lesson", "Export progress"). No exclamation marks in static copy; celebrations can be enthusiastic once. Empty states explain the next step.

## Avoid

- Copying Platzi assets or copy; generic blue/purple SaaS gradients; glassmorphism blur everywhere; decorative glows and panel shadows.
- Nested cards inside cards, identical icon-heading-text grids used as the only page structure, or cards inside cards for no reason.
- Repeating the same section across views: assessments live only in Progress, deliverables are edited only in Course, heatmap and badges live only in Progress.
- Tiny low-contrast gray text, uppercase tracked eyebrows above headings, or decorative emoji.
