import { buildCourse, link, task, type CourseSeed } from './helpers'

const VIDEO = 'https://www.youtube.com/watch?v=YULBVQeH8LY'

const at = (seconds: number): string => `${VIDEO}&t=${seconds}s`

const piAgentSeed: CourseSeed = {
  id: 'pi-agent-engineering',
  title: 'Agentic Engineering with Pi',
  provider: 'HolaMundo',
  sourceUrl: VIDEO,
  level: 'Beginner',
  accent: 'ocean',
  summary:
    'Watch the complete Pi course video in two hour-sized blocks. The split falls once on a chapter boundary, so no topic is cut in half and there are no extra readings or invented tasks.',
  tags: ['Pi', 'Coding agent', 'Providers', 'Sessions', 'Security'],
  weeks: [
    {
      title: 'The video in two hour blocks',
      theme: 'Two sittings, split once on a chapter boundary.',
      goal:
        'Watch block 1 (54 min) and block 2 (40 min) in order. Each task is one complete chapter from the video; nothing else is required.',
      days: [
        {
          skill: 'Hour block 1 · 54 min',
          title: 'Welcome through first steps',
          summary:
            'One sitting for the first 54 minutes: welcome, what Pi is, comparison, providers and first steps. The block ends on a chapter boundary.',
          tasks: [
            task('Welcome and course map', 8, 'Watch 0:00–8:06.', [
              link('Welcome and course map', at(0), 'video'),
            ]),
            task('What is Pi?', 13, 'Watch 8:06–20:39.', [
              link('What is Pi?', at(486), 'video'),
            ]),
            task('Pi vs Claude Code and Codex', 10, 'Watch 20:39–30:16.', [
              link('Pi vs Claude Code and Codex', at(1239), 'video'),
            ]),
            task('Providers and models', 10, 'Watch 30:16–40:41.', [
              link('Providers', at(1816), 'video'),
            ]),
            task('Installation and first steps', 13, 'Watch 40:41–54:07.', [
              link('Installation and first steps', at(2441), 'video'),
            ]),
          ],
        },
        {
          skill: 'Hour block 2 · 40 min',
          title: 'Permissions through wrap-up',
          summary:
            'One sitting for the remaining 40 minutes: permissions, context controls, steering, memory, security and wrap-up. Every chapter stays whole.',
          tasks: [
            task('Permissions and tools', 10, 'Watch 54:07–64:19.', [
              link('Permissions', at(3247), 'video'),
            ]),
            task('Files, commands and inclusion', 7, 'Watch 64:19–71:45.', [
              link('Files, commands and inclusion', at(3859), 'video'),
            ]),
            task('Steering and first project', 8, 'Watch 71:45–80:06.', [
              link('Steering and first project', at(4305), 'video'),
            ]),
            task('Memory in Pi', 4, 'Watch 80:06–84:20.', [
              link('Memory in Pi', at(4806), 'video'),
            ]),
            task('Context and security', 10, 'Watch 84:20–94:06.', [
              link('Context and security', at(5060), 'video'),
            ]),
            task('Wrap-up', 1, 'Watch 94:06–94:23.', [link('Wrap-up', at(5646), 'video')]),
          ],
        },
      ],
    },
  ],
}

export const piAgentEngineering = buildCourse(piAgentSeed)
