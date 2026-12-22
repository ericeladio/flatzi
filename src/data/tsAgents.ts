import { buildCourse, link, optionalTask, task, type CourseSeed } from './helpers'

const VIDEO = 'https://www.youtube.com/watch?v=0KrZ3I_rN0A'
const REPO = 'https://github.com/midudev/strands-midu-demo'
const STRANDS = 'https://strandsagents.com/docs/user-guide/sdk'

const at = (seconds: number): string => `${VIDEO}&t=${seconds}s`
const repo = (path: string): string => `${REPO}/blob/main/${path}`
const docs = (path: string): string => `${STRANDS}/${path}`

const tsAgentsSeed: CourseSeed = {
  id: 'ts-agents',
  title: 'TypeScript AI Agents',
  provider: 'midudev',
  sourceUrl: VIDEO,
  level: 'Intermediate',
  accent: 'yellow',
  summary:
    'Build a running coach in TypeScript with Strands Agents: give it a model and a pace tool, connect COROS over MCP, compose specialists, add guardrails and persist memory.',
  tags: ['TypeScript', 'Strands Agents', 'MCP', 'Multi-agent', 'Memory'],
  weeks: [
    {
      title: 'Build a running coach',
      theme: 'One 40-minute Strands workshop, unpacked.',
      goal: 'Watch the whole workshop once and explain how the coach loops, calls tools, crosses into COROS and remembers.',
      days: [
        {
          skill: 'Workshop',
          title: 'Strands workshop: build a running coach',
          summary:
            'Watch the complete TypeScript AI Agents workshop once, then map how the running coach works. Practice tasks are optional.',
          tasks: [
            task(
              'Watch the full Strands workshop',
              40,
              'Watch the complete 40-minute workshop once. Follow the demo from the agent loop and pace tool to COROS over MCP, specialists, guardrails and durable memory. Use the chapter links to revisit any part.',
              [
                link('Full workshop · 40 min', at(0), 'video'),
                link('Chapter · pace tool', at(587), 'video'),
                link('Chapter · COROS over MCP', at(992), 'video'),
                link('Chapter · multi-agent specialists', at(1350), 'video'),
                link('Chapter · memory & closing demo', at(1787), 'video'),
                link('strands-midu-demo repository', REPO, 'code'),
              ],
              'Watch once for the whole system. You do not need to code along to finish the lesson.',
              { id: 'ts-agents-watch-workshop' },
            ),
            optionalTask(
              'ts-agents-run-demo',
              'Run the workshop demo',
              15,
              'Clone the repo, install dependencies, copy `.env.example` to `.env` and start the app. Ask the coach one question and note which tools it calls.',
              [link('strands-midu-demo repository', REPO, 'code'), link('Workshop steps', repo('STEPS.md'), 'code')],
              'Set your provider key in `.env`; never commit that file.',
            ),
            optionalTask(
              'ts-agents-calculate-pace',
              'Build `calculate_pace`',
              25,
              'Write one typed Zod tool that turns distance and duration into minutes per kilometre. Give it a precise name, description and field descriptions, then ask the agent to use it.',
              [
                link('Custom tools guide', docs('tools/custom-tools/'), 'docs'),
                link('Workshop tools', repo('src/agent/tools/races.ts'), 'code'),
              ],
              'The description is part of the prompt. Say when to use the tool, not just what it computes.',
            ),
            optionalTask(
              'ts-agents-coros-mcp',
              'Trace COROS over MCP',
              20,
              'Open the COROS client and coach wiring. Record the server URL, auth provider, allowed tools and one failure mode when auth is missing.',
              [
                link('COROS client in the demo', repo('src/agent/coros/client.ts'), 'code'),
                link('Coach wiring', repo('src/agent/coach.ts'), 'code'),
                link('MCP tools guide', docs('tools/mcp-tools/'), 'docs'),
              ],
              'No COROS account? Trace the flow in the repo and test with any local MCP server you can run.',
            ),
            optionalTask(
              'ts-agents-specialist-guardrail',
              'Add a specialist and a guardrail',
              30,
              'Expose one specialist to the coach with `asTool`. Then add a deterministic guardrail that blocks `save_race_prediction` unless a fitness query ran in the same invocation.',
              [
                link('Workshop team', repo('src/agent/team.ts'), 'code'),
                link('Workshop guardrails', repo('src/agent/guardrails.ts'), 'code'),
                link('Agents as tools', docs('multi-agent/agents-as-tools/'), 'docs'),
              ],
              'Keep the rule in code, not in the prompt. The model may ask to save; only your rule decides.',
            ),
            optionalTask(
              'ts-agents-memory-restart',
              'Persist memory across a restart',
              30,
              'Use `MemoryManager` with a file store and expose save and recall tools. Save one useful runner fact, restart the process and recall it.',
              [
                link('Workshop memory', repo('src/agent/memory.ts'), 'code'),
                link('Managing memory', docs('memory/managing-memory/'), 'docs'),
              ],
              'Not every message belongs in memory. Persist durable runner facts, not the whole conversation.',
            ),
          ],
          deliverable:
            'One paragraph mapping the coach end to end: agent loop, pace tool, COROS over MCP, specialist handoff, guardrail and durable memory.',
          snippet: {
            language: 'bash',
            title: 'Optional: run the workshop demo',
            starter: `git clone https://github.com/midudev/strands-midu-demo.git
cd strands-midu-demo
pnpm install
cp .env.example .env
pnpm dev`,
          },
          notesPrompt: 'Which part of the coach would you extend first, and why?',
        },
      ],
    },
  ],
  assessment: {
    title: 'TypeScript AI Agents workshop review',
    intro: 'Tick each item only when you can explain it without notes; optional practice is not required.',
    passLine: 'Three of three: explain the loop, map the boundaries and trace delegation and memory.',
    items: [
      {
        label: 'Explain the agent loop and tools',
        detail:
          'Describe how the coach decides to call a tool such as `calculate_pace`, what the model sees back and what ends the loop.',
      },
      {
        label: 'Map the data and safety boundaries',
        detail:
          'Explain why COROS arrives over MCP, which tools the client allows and what the deterministic guardrail blocks.',
      },
      {
        label: 'Trace teamwork and memory',
        detail:
          'Explain why the coach hands off to a specialist, what each specialist sees and which facts survive a restart.',
      },
    ],
  },
}

export const tsAgents = buildCourse(tsAgentsSeed)
