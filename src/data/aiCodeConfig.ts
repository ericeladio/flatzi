import { buildCourse, link, task, type CourseSeed } from './helpers'

const VIDEO = 'https://www.youtube.com/watch?v=jojMVmRZABw'

const at = (seconds: number): string => `${VIDEO}&t=${seconds}s`

const aiCodeConfigSeed: CourseSeed = {
  id: 'ai-code-config',
  title: 'Why Your AI Generates Crap Code',
  provider: 'Web Dev Simplified',
  sourceUrl: VIDEO,
  level: 'Intermediate',
  accent: 'ocean',
  summary:
    'A 24-minute Web Dev Simplified guide to configuring AI coding agents: how the system prompt, AGENTS.md, CLAUDE.md, docs and skills are loaded, why giant instruction files waste tokens, and how to keep instructions focused.',
  tags: ['AGENTS.md', 'CLAUDE.md', 'Skills', 'AI coding agents', 'Context'],
  weeks: [
    {
      title: 'Configuring AI coding agents',
      theme: 'One 24-minute video, one check per chapter.',
      goal:
        'Keep AGENTS.md short and targeted, sync CLAUDE.md, use nested files in a monorepo and inject skills only when they are needed.',
      days: [
        {
          skill: 'Video chapters',
          title: 'Why your AI generates crap code',
          summary:
            'Watch the complete 24-minute video, one check per chapter, then revisit the chapter links for configuration files, AGENTS.md, nested files and skills.',
          tasks: [
            task(
              'Introduction',
              1,
              'Watch 0:00–0:45. Why tweaking AGENTS.md, skills and documentation still leaves your AI repeating the same mistakes, and what the video covers.',
              [link('Introduction', at(0), 'video')],
            ),
            task(
              'What files to configure',
              3,
              'Watch 0:45–3:55. How the system prompt, AGENTS.md, CLAUDE.md, skill files, documentation, codebase and your prompt are assembled into every request.',
              [link('What files to configure', at(45), 'video')],
            ),
            task(
              'Bad AGENTS.md examples',
              3,
              'Watch 3:55–7:23. Why huge catch-all AGENTS.md files from real projects waste tokens and compute with unrelated rules, duplicated conventions and long bullet lists.',
              [link('Bad AGENTS.md examples', at(235), 'video')],
            ),
            task(
              'How to write good AGENTS.md files',
              7,
              'Watch 7:23–13:53. Split conditional conventions into referenced docs such as CSS conventions, and keep AGENTS.md short and focused.',
              [link('How to write good AGENTS.md files', at(443), 'video')],
            ),
            task(
              'Dealing with CLAUDE.md',
              2,
              'Watch 13:53–15:50. Keep CLAUDE.md and AGENTS.md identical with a symlink (`ln -s` on macOS/Linux, `mklink` on Windows) so agent edits do not drift.',
              [link('Dealing with CLAUDE.md', at(833), 'video')],
              'A symlink keeps both files in sync; pointing CLAUDE.md at AGENTS.md still lets edits land in only one of them.',
            ),
            task(
              'Nested AGENTS.md files',
              3,
              'Watch 15:50–18:47. Use nested AGENTS.md files in monorepos so the web and API packages load only their own instructions.',
              [link('Nested AGENTS.md files', at(950), 'video')],
            ),
            task(
              'Where Skills fit in',
              5,
              'Watch 18:47–23:54. Inject task-specific documentation on demand with skills, install them with `npx skills add` and find them on skills.sh.',
              [
                link('Where Skills fit in', at(1127), 'video'),
                link('skills.sh', 'https://skills.sh/', 'tool'),
              ],
            ),
          ],
        },
      ],
    },
  ],
}

export const aiCodeConfig = buildCourse(aiCodeConfigSeed)
