---
name: flatzi-course-authoring
description: "Use when adding or realigning a Flatzi course from an official curriculum, documentation site, online course, or YouTube video. Enforces the project's source-faithful structure: one unit per official module/section, one check per official topic, no invented weeks, extras, or assessments, and updating tests and docs."
---

# Flatzi course authoring

Use this skill whenever a course is added, imported, or realigned in Flatzi — whether its source is official docs, a paid course platform, a blog tutorial, or a YouTube video. The rule is simple: **mirror the source, invent nothing.**

## Core rules

1. **Source fidelity first.**
   - Fetch or inspect the real source outline before writing data (official course navigation, page headings, playlist/chapter list). Never work from memory.
   - A unit maps to a real module, unit, section, or standalone tutorial.
   - A check maps to one real topic, lesson, or actionable section. Do not split a topic into multiple checks or merge two topics into one.
   - Week/day titles come from the source; only capitalize them to match Flatzi's title style. Keep exact topic titles for task titles when they exist.
   - Use current commands and URLs from the source. Link each task to its official page with an anchor when available.

2. **No invented structure or work.**
   - Do **not** add artificial weeks, lessons, "day 1 / day 2" splits, deliverables, snippets, notes prompts, optional tasks, or an assessment unless the source explicitly provides them and the user asks to include them.
   - Do not keep a legacy assessment "just in case" after realigning a course: if the new source has none, remove it.
   - Optional practice and deliverables are reserved for sources that genuinely require them.

3. **Course sites and docs → unit mode.**
   - Any source organized as modules/units, or a single tutorial page with sections, uses **unit mode**.
   - Unit mode shape: every week gets a `label`, and every week has **exactly one day**. `isUnitCourse` in `src/lib/progress.ts` detects this by `week.label !== undefined && week.days.length === 1`.
   - One week per official unit. One day inside it (same title as the unit). One task per official topic.
   - Typical labels: `Unit 0`, `Unit 1`, `Module 1`, `Tutorial`. Progress.tsx shortens these automatically (`Unit 3` → `U3`, `Module 2` → `M2`, `Tutorial` → `Tut`).
   - Add the unit's `goal` and `theme`, and a short `summary` on the day. A `tip` on a task is fine when it contains a real caveat from the source.

4. **YouTube videos and long pages → chunk at real boundaries.**
   - For a video, get the chapter list or timestamps. Split into roughly 60-minute blocks only at real chapter boundaries; never cut a topic in half or split a short video into fake parts.
   - Each link to a video must deep-link to its start time (`https://www.youtube.com/watch?v=...&t=Ns` or `youtu.be/...?t=Ns`).
   - Use a two-block hour-sized structure like `src/data/piAgentEngineering.ts` for an 80–120 min video. A single short workshop is one lesson, with optional practice only if the source marks extras as optional.
   - For a long article/tutorial, the same chunking rule applies at real headings; if it is a single-page tutorial with sections, prefer unit mode (see rule 3).

5. **Stable data conventions.**
   - Create `src/data/<course-name>.ts` exporting a camelCase course built with `buildCourse(seed)`.
   - Register it in `src/data/courses.ts` (import + entry in `courses`).
   - Seed shape lives in `src/data/helpers.ts`: `CourseSeed` → `weeks` → `days` → `tasks`. Never edit generated ids by hand; `buildCourse` derives `<courseId>-w<week>-d<day>` and `-t<n>`.
   - Use `task(title, minutes, description, links, tip?)`, `link(label, url, kind)` (`'video' | 'docs' | 'tutorial' | 'article'` as appropriate), and `optionalTask(...)` only when required.
   - All `https` URLs; `sourceUrl` is the source course/playlist/tutorial entry point.
   - Pick a course accent not already overused, keep summaries plain and concise, and do not copy third-party marketing copy verbatim.
   - Ids are stable: changing an id resets learner progress for that task, so preserve existing ids when realigning where the concept is unchanged; otherwise accept the reset and never reuse an old id for a different task.

6. **Align dependent code, tests, and docs in the same change.**
   - Units are counted by weeks (`estimate.lessons` is the number of days = one per unit in unit mode). Required time sums each task's `minutes`, excluding optional.
   - Update `src/tests/curriculum.test.ts`: estimates, week counts, totals (lessons, required tasks, optional tasks), deliverable days, assessment totals and absence, plus a structure test per realigned course (labels, unit titles, task titles, no extras).
   - Update `src/tests/progress.test.ts`: empty/all-done totals (`lessons`, `weeks`, `deliverablesTotal`, `total`, minutes) and any assessment/deployable tests that reference a removed assessment.
   - Update `README.md` (curriculum table + totals + unit-mode mention), `PRODUCT.md` (curriculum table, totals, per-course bullets, assessments/deliverables/badges wording), and `DESIGN.md` if unit-mode examples or labels change.
   - For a brand-new course, also add resource links in `src/data/resources.ts` if the course needs them and give it a neutral, accurate accent choice.

## Workflow

1. **Fetch the source.** Record its real top-level units/modules and the topic/heading list inside each.
2. **Decide mode.** Module/unit/single tutorial → unit mode (rule 3). Long video → hour blocks at chapters (rule 4). Short single workshop → one lesson.
3. **Write the seed** in `src/data/<course>.ts`, then register it in `src/data/courses.ts`.
4. **Update tests** so they assert the new structure and prevent re-invention of extras. Compute new totals rather than guessing.
5. **Update docs** (`README.md`, `PRODUCT.md`, `DESIGN.md`).
6. **Verify.**
   - Run `npm run check` (lint + typecheck + tests) and `npm run build`.
   - Run `npm run dev` (or `npm run preview` after build) and spot-check the course page and Progress page: unit accordion labels, one checkbox per topic, no empty optional/work panels, totals and badges correct.
   - If a prior Playwright script exists, update its expected totals before rerunning browser checks.
7. **Report** what changed, new totals, and any judgment calls about source boundaries.

## Quick reference

Unit-mode skeleton:

```ts
import { buildCourse, link, task, type CourseSeed } from './helpers'

const seed: CourseSeed = {
  id: 'my-course',
  title: 'My Course',
  provider: 'Provider',
  sourceUrl: 'https://example.com/course',
  level: 'Beginner',
  accent: 'cyan',
  summary: 'One-sentence faithful description.',
  tags: ['Topic'],
  weeks: [
    {
      label: 'Module 1',
      title: 'Official module title',
      theme: 'Short focus line.',
      goal: 'What the learner can do after this module.',
      days: [
        {
          skill: 'Module 1',
          title: 'Official module title',
          summary: 'One-line summary.',
          tasks: [
            task(
              'Official topic title',
              45,
              'What to do, naming the real commands/artifacts.',
              [link('Official topic title', 'https://example.com/module-1#topic', 'tutorial')],
              'Only a real caveat if needed.',
            ),
          ],
        },
      ],
    },
  ],
}

export const myCourse = buildCourse(seed)
```

Then in `src/data/courses.ts`: import it and add it to `courses`. Update tests and docs, run `npm run check` and `npm run build`.
