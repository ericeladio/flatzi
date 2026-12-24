import { buildCourse, link, task, type CourseSeed } from './helpers'

const VIDEO = 'https://www.youtube.com/watch?v=_PwNaZGRJy8'

const at = (seconds: number): string => `${VIDEO}&t=${seconds}s`

const hackathonAppSeed: CourseSeed = {
  id: 'hackathon-app-in-4-hours',
  title: 'Another Hackathon Win!',
  provider: 'Jake Kang',
  sourceUrl: VIDEO,
  level: 'Intermediate',
  accent: 'pink',
  summary:
    'An 11-minute build vlog of a four-hour hackathon: the team ideates a hospital-bill checker, indexes charge master data with Greptile, prototypes a UI with v0, integrates a FastAPI backend with Codex, fixes bugs under the clock and wins first place.',
  tags: ['Hackathon', 'FastAPI', 'Codex', 'Greptile', 'Rapid prototyping'],
  weeks: [
    {
      title: 'Building an app in four hours',
      theme: 'One 11-minute vlog, one check per chapter.',
      goal:
        'Follow a four-hour hackathon build from hospital-bill idea to first-place finish, and notice what the team changed under time pressure.',
      days: [
        {
          skill: 'Video chapters',
          title: 'Another hackathon win',
          summary:
            'Watch the full 11-minute vlog, one check per chapter, from the hospital-bill idea through the data, UI, Codex integration, final demo and judging.',
          tasks: [
            task(
              'Introducing our Project Idea',
              1,
              'Watch 0:00–0:26. The four-hour hackathon starts with a hospital-bill checker: upload a bill, validate its billing codes and get help contesting it.',
              [link('Introducing our Project Idea', at(0), 'video')],
            ),
            task(
              'Brainstorming',
              1,
              'Watch 0:26–1:56. The team debates hospital-bill datasets, CPT billing codes and using Greptile as a searchable index over a manufactured bill.',
              [link('Brainstorming', at(26), 'video')],
            ),
            task(
              'Where do we start?',
              1,
              'Watch 1:56–2:36. The first plan: prompt-engineer error types with examples, build a knowledge base in GitHub and query it through Greptile.',
              [link('Where do we start?', at(116), 'video')],
            ),
            task(
              'Creating a mock-up',
              1,
              'Watch 2:36–3:24. Sketch the upload flow, loading state, color-coded code results, savings total and appeal letter.',
              [link('Creating a mock-up', at(156), 'video')],
            ),
            task(
              '4 hours left: how we are dealing with the data',
              1,
              'Watch 3:24–4:31. Download hospital charge master files, push them to GitHub, start Greptile indexing and prototype the UI with v0 in parallel.',
              [link('4 hours left: how we are dealing with the data', at(204), 'video')],
            ),
            task(
              '2 hours left: UI progress',
              1,
              'Watch 4:31–5:03. UI progress: plan sharing, drag-and-drop upload, a loading screen and CPT code results.',
              [link('2 hours left: UI progress', at(271), 'video')],
            ),
            task(
              '1 hour left: Codex, integrating, everything is breaking',
              1,
              'Watch 5:03–7:28. Codex scaffolds the FastAPI backend, integration breaks, and the team chases errors while bill uploads run slowly.',
              [link('1 hour left: Codex, integrating, everything is breaking', at(303), 'video')],
            ),
            task(
              '20 min left: Last minute changes, fixing bugs',
              1,
              'Watch 7:28–8:37. Last-minute fixes: switch to description lookup, use grep and tool calling, and revert code that was too large.',
              [link('20 min left: Last minute changes, fixing bugs', at(448), 'video')],
            ),
            task(
              '10 min left: demo video, final project',
              1,
              'Watch 8:37–9:27. Record the demo: parse a hospital-bill PDF, compare codes against a CPT database, explain incorrect codes and generate a dispute letter.',
              [link('10 min left: demo video, final project', at(517), 'video')],
            ),
            task(
              'Preparing for the Demo',
              1,
              'Watch 9:27–9:37. One-line pitch before judging: a tool that can save tens of thousands of dollars per hospital visit.',
              [link('Preparing for the Demo', at(567), 'video')],
            ),
            task(
              'Post-demo thoughts',
              1,
              'Watch 9:37–9:55. The team waits for results after a rough demo and wonders how the judges will score it.',
              [link('Post-demo thoughts', at(577), 'video')],
            ),
            task(
              'Post Hackathon Reaction!!',
              1,
              'Watch 9:55–11:13. First place: the team reflects on impact, storytelling and the judging categories after expecting third.',
              [link('Post Hackathon Reaction!!', at(595), 'video')],
            ),
          ],
        },
      ],
    },
  ],
}

export const hackathonApp = buildCourse(hackathonAppSeed)
