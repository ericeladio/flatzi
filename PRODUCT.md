# Flatzi — Product

## What it is

Flatzi is a local-first study cockpit with a midnight-ocean identity for self-directed technical courses. It turns a small curated library into complete week-by-week courses, tracks progress per course, and celebrates milestones without an account, server or sync.

## Who it's for

A solo learner working through agent-building, networking and Kubernetes fundamentals in short daily sessions (about 45–60 minutes), who wants to see the next concrete thing to do, how far through each course they are, and what they have made.

## Principles

1. **Courses are independent.** There is no global week number or fixed 12-week calendar. Each course carries its own weeks, days, lessons, estimate and progress. An aggregate total is shown only as secondary context.
2. **One source of truth.** `completedTasks` (task id -> local ISO date) is the only progress state. Minutes, heatmap, badges, deliverables and rings are derived from it.
3. **Local-first by default.** State lives in `localStorage` under a versioned key (`flatzi.progress.v1`). Export/import JSON is the backup path; reset is explicit and confirmed twice.
4. **Nothing is a dead end.** Unticking a task works; importing keeps task ids Flatzi does not recognise; reading needs no account.
5. **Content is data, not UI.** Adding a course is one data module plus one registry line. Views render whatever is registered.
6. **Visible progress, gentle pressure.** Streaks and celebrations reward; they never block, expire or shame.
7. **One home per job.** Today surfaces the next concrete lesson and the whole path, Course is the complete learning path, Progress reviews analytics and backup, Resources is a library. Dense review sections stay folded until opened.

## User jobs

- **"What should I do now?"** Today opens one "Up next" card with the current lesson, remaining required tasks, time left, a primary CTA and a compact "Your path" list for switching or reviewing any course.
- **"Show me the whole course."** Course opens with a compact overview and one week (or unit) open at a time, starting with the current section. Expanding a day reveals required tasks, folded optional practice, folded notes/deliverable/scratchpad and an inline completion CTA; expanding another day closes the previous one. Unit-based courses show their units directly with one checkbox per topic.
- **"How am I doing?"** Progress shows the global overview, per-course rings and week bars, the Study rhythm heatmap, and closed-by-default folds for Deliverables, Badges, Assessments and local backup tools.
- **"What have I made?"** Progress's Deliverables fold lists every read-only index row with status, saved note/URL and an "Open lesson" link back to the Course.
- **"Where are my links?"** Resources gathers the official docs and tutorials used in the courses, grouped, with device-only notes. It does not carry assessments.
- **"Back up or start over."** Progress -> Data and backup fold: export JSON, import validated JSON, reset with double confirmation.

## Curriculum

| Course | Provider | Units / lessons | Required estimate | Sections |
| --- | --- | --- | --- | --- |
| HF AI Agents | Hugging Face | 5 units | ~29 h | 5 |
| TypeScript AI Agents | midudev | 1 lesson | 40m | 1 |
| Agentic Engineering with Pi | HolaMundo | 2 blocks | 94m | 1 |
| Hello Minikube | Kubernetes | 1 unit | ~3 h | 1 |
| Kubernetes Basics | Kubernetes | 6 units | ~7.5 h | 6 |
| Networking in 25 Minutes | Vishakha Sadhwani | 1 lesson | 26m | 1 |

- **16 units/lessons and 67 required tasks, ~42.2 h required in total**, shown only as a secondary aggregate; the curriculum also carries 5 optional practice tasks (2 h, TypeScript only) and never counts them toward required estimates.
- A lesson is a study day (Mon–Fri rhythm), with required tasks and, where useful, optional practice. A unit-based course shows one accordion per official unit with one checkbox per topic and no nested lesson layer.
- Each course defines its own sections; aggregate week counts are secondary context only.
- HF AI Agents uses the five official units: 0 (welcome and setup), 1 (agent foundations and the loop), Bonus Unit 1 (function calling), 2 (smolagents, a LangGraph tour and a LlamaIndex tour) and 4 (GAIA + final project). Each unit has one checkbox per topic, with no extra deliverables, notes or snippets. Unit 3 is currently English-only and not confirmed in Spanish, so it is omitted.
- TypeScript AI Agents is one 40-minute Strands workshop lesson. Watching the full workshop and mapping the coach are required; running the demo, building `calculate_pace`, tracing COROS over MCP, adding a specialist and guardrail, and persisting memory across a restart are 5 optional practice tasks (2 h total).
- Agentic Engineering with Pi is the HolaMundo video split into two hour-sized blocks (54 min and 40 min) on a chapter boundary. It has 11 required chapter checks, no optional tasks, no deliverables, no notes and no assessment.
- Hello Minikube is the official single-page tutorial mapped to one `Tutorial` unit with seven checks, one per actionable section: create a cluster, check status, open the Dashboard, create a Deployment, create a Service, enable addons and clean up. It has no deliverables, notes, snippets, optional tasks or assessment.
- Kubernetes Basics uses its six official modules as six units: create a cluster, deploy an app, explore your app, expose your app publicly, scale your app and update your app. Each module's official topic page is one check (`Using Minikube to Create a Cluster`, `Using kubectl to Create a Deployment`, `Viewing Pods and Nodes`, `Using a Service to Expose Your App`, `Running Multiple Instances of Your App`, `Performing a Rolling Update`). It has no artificial weeks, deliverables, notes, snippets, optional tasks or assessment.
- Networking in 25 Minutes is the Vishakha Sadhwani crash course as one 26-minute lesson with seven chapter checks: intro, the five pillars (core fundamentals, network infrastructure, cloud networking, containers and distributed systems, security and performance) and outro. Each check deep-links to its chapter; it has no optional tasks, deliverables, notes, snippets or assessment.

## Progress model

- **Task toggle:** writes/removes `completedTasks[taskId] = today`.
- **Day complete:** every required task in the day is done; optional practice never blocks completion. **Week / course / plan complete:** every contained day is complete.
- **Minutes studied:** sum of all completed tasks' minutes, required and optional. Course estimates and `minutesPlanned` include required tasks only.
- **Heatmap and streak:** daily studied minutes include optional checks, bucketed into five levels (0, 1–24, 25–44, 45–59, 60+ min) over the last 18 weeks. A streak is consecutive calendar days with any completed task, ending today or yesterday; best streak kept.
- **Badges:** derived from stats; the unlock date is stored once earned. Task-progress badges and plan completion use required tasks; hour badges use all studied minutes, optional included.
- **Deliverables:** days with a deliverable plus a personal note/URL log; complete when the day's required tasks are complete. Notes and URLs are edited in the Course lesson and shown read-only in Progress. TypeScript AI Agents is currently the only course with a deliverable.
- **Assessments:** per-course checklists ticked independently and available only in the Progress fold; HF AI Agents and TypeScript AI Agents have checklists (9 items total), while Pi, Hello Minikube, Kubernetes Basics and Networking in 25 Minutes have none.
- **Unknown ids:** task, day, note and snippet entries from imported data are preserved even when no course defines them.

## Celebrations & badges

- Completing a course or the whole plan triggers a celebration dialog naming the achievement with the next action. Completing a lesson shows an inline confirmation and next-lesson CTA instead of a modal.
- 16 badges cover first task, first day/week/course, second and all courses, streaks of 3/7/14 days, 5/15/30 hours, 50% of tasks, all assessment items, every deliverable and plan completion. Badges unlock with a toast.

## Out of scope

Accounts, cloud sync, push notifications, native apps, an in-app AI tutor, a course-authoring UI.

## Success criteria

- A new user can open Today, find the next lesson and tick a task within a minute; a reload keeps state.
- Per-course progress is accurate and independent; import/export round-trips unknown ids.
- `npm run test`, `lint`, `typecheck` and `build` pass.
- Keyboard and screen-reader usable, visible focus, AA contrast, reduced motion respected.
