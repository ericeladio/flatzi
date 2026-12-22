import { buildCourse, link, task, type CourseSeed } from './helpers'

const hf = (path: string): string => `https://huggingface.co/learn/agents-course/es/${path}`

const hfCourseSeed: CourseSeed = {
  id: 'hf-agents',
  title: 'HF AI Agents',
  provider: 'Hugging Face',
  sourceUrl: hf('unit0/introduction'),
  level: 'Intermediate',
  accent: 'ocean',
  summary:
    'Build AI agents from the loop up: messages, tools, thoughts, actions and observations, then code agents with smolagents, a tour of LangGraph and LlamaIndex, and the GAIA final challenge.',
  tags: ['LLMs', 'Function calling', 'smolagents', 'RAG', 'Multi-agent'],
  weeks: [
    {
      label: 'Unit 0',
      title: 'Welcome & setup',
      theme: 'Meet the course and prepare your environment.',
      goal: 'Meet the course, create a Hugging Face account and prepare a Python environment for the units ahead.',
      days: [
        {
          skill: 'Unit 0',
          title: 'Welcome & setup',
          summary: 'Meet the course, create a Hugging Face account and prepare a Python environment for the units ahead.',
          tasks: [
            task(
              'Hello, agents course',
              45,
              'Meet the course, its structure and its learning path before you touch code.',
              [
                link('Unit 0 introduction', 'https://huggingface.co/learn/agents-course/es/unit0/introduction', 'tutorial'),
                link('Unit 0 onboarding', 'https://huggingface.co/learn/agents-course/es/unit0/onboarding', 'tutorial'),
                link('Create a Hugging Face account', 'https://huggingface.co/join', 'tool'),
              ],
            ),
            task(
              'Onboarding & toolchain',
              60,
              'Follow the official onboarding, get Python working and find your people.',
              [
                link('Unit 0 onboarding', 'https://huggingface.co/learn/agents-course/es/unit0/onboarding', 'tutorial'),
                link('uv documentation', 'https://docs.astral.sh/uv/', 'docs'),
                link('The Python tutorial', 'https://docs.python.org/3/tutorial/', 'tutorial'),
                link('Unit 0 · Discord 101', 'https://huggingface.co/learn/agents-course/es/unit0/discord101', 'community'),
              ],
            ),
          ],
        },
      ],
    },
    {
      label: 'Unit 1',
      title: 'Agent foundations & the loop',
      theme: 'Agents, LLMs, messages, tools, thoughts, actions and observations.',
      goal: 'Define agents and LLMs, then explain the messages, tools, thoughts, actions and observations loop.',
      days: [
        {
          skill: 'Unit 1',
          title: 'Agent foundations & the loop',
          summary: 'Define agents and LLMs, then explain the messages, tools, thoughts, actions and observations loop.',
          tasks: [
            task(
              'Unit 1 opens: from prompts to agents',
              45,
              'See where Unit 1 is going before walking through the pieces one by one.',
              [
                link('Unit 1 introduction', 'https://huggingface.co/learn/agents-course/es/unit1/introduction', 'tutorial'),
              ],
            ),
            task(
              'What are agents?',
              50,
              'The think → act → observe loop, and why the LLM is only the brain.',
              [
                link('What are AI agents?', 'https://huggingface.co/learn/agents-course/es/unit1/what-are-agents', 'tutorial'),
              ],
            ),
            task(
              'What are LLMs?',
              60,
              'Tokens, context windows, chat templates and why the system message matters.',
              [
                link('What are LLMs?', 'https://huggingface.co/learn/agents-course/es/unit1/what-are-llms', 'tutorial'),
                link('Chat templating docs', 'https://huggingface.co/docs/transformers/chat_templating', 'docs'),
              ],
            ),
            task(
              'Messages and special tokens',
              50,
              'How role-tagged messages are serialized, and why chat templates exist.',
              [
                link('Messages and special tokens', 'https://huggingface.co/learn/agents-course/es/unit1/messages-and-special-tokens', 'tutorial'),
                link('Chat templating docs', 'https://huggingface.co/docs/transformers/chat_templating', 'docs'),
              ],
            ),
            task(
              'Tools',
              55,
              'How tools are described to a model, and why the model never runs them itself.',
              [
                link('Tools', 'https://huggingface.co/learn/agents-course/es/unit1/tools', 'tutorial'),
              ],
            ),
            task(
              'Thoughts',
              45,
              'Why reasoning helps an agent plan, and how ReAct alternates thought and action.',
              [
                link('Thoughts', 'https://huggingface.co/learn/agents-course/es/unit1/thoughts', 'tutorial'),
              ],
            ),
            task(
              'Actions',
              50,
              'JSON actions versus code actions, and what happens when a tool is misused.',
              [
                link('Actions', 'https://huggingface.co/learn/agents-course/es/unit1/actions', 'tutorial'),
              ],
            ),
            task(
              'Observations',
              45,
              'How tool output re-enters the context, and why errors are data.',
              [
                link('Observations', 'https://huggingface.co/learn/agents-course/es/unit1/observations', 'tutorial'),
              ],
            ),
            task(
              'Agent steps and structure',
              55,
              'Follow a full run step by step and notice what stops the loop.',
              [
                link('Agent steps and structure', 'https://huggingface.co/learn/agents-course/es/unit1/agent-steps-and-structure', 'tutorial'),
              ],
            ),
            task(
              'The dummy agent library',
              65,
              'A minimal agent in plain Python: a fake model, one tool and a loop.',
              [
                link('Dummy agent library', 'https://huggingface.co/learn/agents-course/es/unit1/dummy-agent-library', 'code'),
              ],
            ),
            task(
              'Tutorial: build an agent with smolagents',
              70,
              'The first real tool: a working agent with smolagents, step by step.',
              [
                link('Unit 1 tutorial', 'https://huggingface.co/learn/agents-course/es/unit1/tutorial', 'code'),
                link('smolagents documentation', 'https://huggingface.co/docs/smolagents/index', 'docs'),
              ],
            ),
            task(
              'Unit 1 quizzes',
              45,
              'Check your understanding before moving to the final quiz.',
              [
                link('Unit 1 · Quiz 1', 'https://huggingface.co/learn/agents-course/es/unit1/quiz1', 'quiz'),
                link('Unit 1 · Quiz 2', 'https://huggingface.co/learn/agents-course/es/unit1/quiz2', 'quiz'),
              ],
            ),
            task(
              'Unit 1 final quiz & concept map',
              40,
              'Prove Unit 1 from memory, then rebuild it on one page.',
              [
                link('Unit 1 · Final quiz', 'https://huggingface.co/learn/agents-course/es/unit1/final-quiz', 'quiz'),
              ],
            ),
            task(
              'Unit 1 conclusion',
              30,
              'Recap the unit and compress it into a cheat sheet.',
              [
                link('Unit 1 conclusion', 'https://huggingface.co/learn/agents-course/es/unit1/conclusion', 'tutorial'),
              ],
            ),
          ],
        },
      ],
    },
    {
      label: 'Bonus Unit 1',
      title: 'Function calling bonus',
      theme: 'Go deeper on function calling and fine-tuning.',
      goal: 'Understand function calling and how fine-tuning improves an LLM at calling tools.',
      days: [
        {
          skill: 'Bonus Unit 1',
          title: 'Function calling bonus',
          summary: 'Understand function calling and how fine-tuning improves an LLM at calling tools.',
          tasks: [
            task(
              'Bonus: What is function calling?',
              55,
              'How tools are declared to a model and how it answers with structured calls.',
              [
                link('Bonus Unit 1 · Introduction', 'https://huggingface.co/learn/agents-course/es/bonus-unit1/introduction', 'tutorial'),
                link('What is function calling?', 'https://huggingface.co/learn/agents-course/es/bonus-unit1/what-is-function-calling', 'tutorial'),
              ],
            ),
            task(
              'Fine-tuning for function calling',
              55,
              'Why models get tuned on tool-call examples, and what one training row looks like.',
              [
                link('Fine-tuning for function calling', 'https://huggingface.co/learn/agents-course/es/bonus-unit1/fine-tuning', 'tutorial'),
              ],
            ),
            task(
              'Bonus conclusion & your toolbelt',
              45,
              'Wrap the bonus unit by designing the tools you would expose to a study assistant.',
              [
                link('Bonus Unit 1 · Conclusion', 'https://huggingface.co/learn/agents-course/es/bonus-unit1/conclusion', 'tutorial'),
              ],
            ),
          ],
        },
      ],
    },
    {
      label: 'Unit 2',
      title: 'Frameworks: smolagents, LangGraph & LlamaIndex',
      theme: 'Build agents with smolagents, then tour the alternatives.',
      goal: 'Build with smolagents for tools, code, retrieval, vision and teams, then tour LangGraph and LlamaIndex.',
      days: [
        {
          skill: 'Unit 2',
          title: 'Frameworks: smolagents, LangGraph & LlamaIndex',
          summary: 'Build with smolagents for tools, code, retrieval, vision and teams, then tour LangGraph and LlamaIndex.',
          tasks: [
            task(
              'Unit 2 opens: agent frameworks',
              40,
              'Meet the three frameworks the course compares, and pick the one you will try first.',
              [
                link('Unit 2 introduction', 'https://huggingface.co/learn/agents-course/es/unit2/introduction', 'tutorial'),
              ],
            ),
            task(
              'smolagents introduction',
              30,
              'What smolagents is, and where its docs live.',
              [
                link('smolagents · Introduction', 'https://huggingface.co/learn/agents-course/es/unit2/smolagents/introduction', 'tutorial'),
                link('smolagents documentation', 'https://huggingface.co/docs/smolagents/index', 'docs'),
              ],
            ),
            task(
              'Why use smolagents?',
              35,
              'Code agents versus JSON tool callers, with honest trade-offs.',
              [
                link('Why use smolagents?', 'https://huggingface.co/learn/agents-course/es/unit2/smolagents/why_use_smolagents', 'tutorial'),
              ],
            ),
            task(
              'smolagents · Tools',
              55,
              'Turn plain Python functions into tools with clear docstrings and type hints.',
              [
                link('smolagents · Tools', 'https://huggingface.co/learn/agents-course/es/unit2/smolagents/tools', 'code'),
              ],
            ),
            task(
              'Tool-calling agents',
              60,
              'Build a ToolCallingAgent with your own tool and run it.',
              [
                link('Tool-calling agents', 'https://huggingface.co/learn/agents-course/es/unit2/smolagents/tool_calling_agents', 'code'),
              ],
            ),
            task(
              'Code agents',
              55,
              'Why Python actions compose, and what extra care they need.',
              [
                link('Code agents', 'https://huggingface.co/learn/agents-course/es/unit2/smolagents/code_agents', 'code'),
              ],
            ),
            task(
              'Retrieval agents',
              50,
              'How an agent searches a knowledge base, and where RAG fits the loop.',
              [
                link('Retrieval agents', 'https://huggingface.co/learn/agents-course/es/unit2/smolagents/retrieval_agents', 'tutorial'),
              ],
            ),
            task(
              'Vision agents',
              45,
              'Multimodal models let agents look at images inside the loop.',
              [
                link('Vision agents', 'https://huggingface.co/learn/agents-course/es/unit2/smolagents/vision_agents', 'tutorial'),
              ],
            ),
            task(
              'Multi-agent systems',
              55,
              'Managers, workers and handoffs: when more than one agent helps.',
              [
                link('Multi-agent systems', 'https://huggingface.co/learn/agents-course/es/unit2/smolagents/multi_agent_systems', 'tutorial'),
              ],
            ),
            task(
              'smolagents quizzes',
              40,
              'Two quizzes to check tools, code agents and multi-agent concepts.',
              [
                link('smolagents · Quiz 1', 'https://huggingface.co/learn/agents-course/es/unit2/smolagents/quiz1', 'quiz'),
                link('smolagents · Quiz 2', 'https://huggingface.co/learn/agents-course/es/unit2/smolagents/quiz2', 'quiz'),
              ],
            ),
            task(
              'smolagents final quiz & wrap-up',
              45,
              'Finish the smolagents track with the final quiz and conclusion.',
              [
                link('smolagents · Final quiz', 'https://huggingface.co/learn/agents-course/es/unit2/smolagents/final_quiz', 'quiz'),
                link('smolagents · Conclusion', 'https://huggingface.co/learn/agents-course/es/unit2/smolagents/conclusion', 'tutorial'),
              ],
            ),
            task(
              'LangGraph: graphs for agents',
              55,
              'What a graph-based agent framework is and the blocks it is built from.',
              [
                link('LangGraph · Introduction', 'https://huggingface.co/learn/agents-course/es/unit2/langgraph/introduction', 'tutorial'),
                link('LangGraph · Building blocks', 'https://huggingface.co/learn/agents-course/es/unit2/langgraph/building_blocks', 'tutorial'),
              ],
            ),
            task(
              'LangGraph: first graph',
              60,
              'When LangGraph beats a single agent loop, and how a first graph is built.',
              [
                link('When to use LangGraph', 'https://huggingface.co/learn/agents-course/es/unit2/langgraph/when_to_use_langgraph', 'tutorial'),
                link('Building your first graph', 'https://huggingface.co/learn/agents-course/es/unit2/langgraph/first_graph', 'code'),
                link('LangGraph · Quiz 1', 'https://huggingface.co/learn/agents-course/es/unit2/langgraph/quiz1', 'quiz'),
              ],
            ),
            task(
              'Document analysis agent & wrap-up',
              45,
              'How a graph orchestrates a multi-step document task.',
              [
                link('Document analysis agent', 'https://huggingface.co/learn/agents-course/es/unit2/langgraph/document_analysis_agent', 'code'),
                link('LangGraph · Conclusion', 'https://huggingface.co/learn/agents-course/es/unit2/langgraph/conclusion', 'tutorial'),
              ],
            ),
            task(
              'LlamaIndex: data-first agents',
              55,
              'What LlamaIndex is great at, and what to borrow even if you use something else.',
              [
                link('LlamaIndex · Introduction', 'https://huggingface.co/learn/agents-course/es/unit2/llama-index/introduction', 'tutorial'),
                link('LlamaIndex · Components', 'https://huggingface.co/learn/agents-course/es/unit2/llama-index/components', 'tutorial'),
                link('LlamaIndex · Tools', 'https://huggingface.co/learn/agents-course/es/unit2/llama-index/tools', 'tutorial'),
                link('LlamaIndex · Workflows', 'https://huggingface.co/learn/agents-course/es/unit2/llama-index/workflows', 'tutorial'),
                link('LlamaIndex · Agents', 'https://huggingface.co/learn/agents-course/es/unit2/llama-index/agents', 'tutorial'),
                link('LlamaHub', 'https://huggingface.co/learn/agents-course/es/unit2/llama-index/llama-hub', 'tool'),
              ],
            ),
          ],
        },
      ],
    },
    {
      label: 'Unit 4',
      title: 'GAIA & your final agent',
      theme: 'The final project.',
      goal: 'Meet the GAIA benchmark and scope your final agent project.',
      days: [
        {
          skill: 'Unit 4',
          title: 'GAIA & your final agent',
          summary: 'Meet the GAIA benchmark and scope your final agent project.',
          tasks: [
            task(
              'Unit 4: GAIA & your final agent',
              50,
              'Meet the GAIA benchmark, the final project and the certificate path.',
              [
                link('Unit 4 · Introduction', 'https://huggingface.co/learn/agents-course/es/unit4/introduction', 'tutorial'),
                link('What is GAIA?', 'https://huggingface.co/learn/agents-course/es/unit4/what-is-gaia', 'tutorial'),
                link('Unit 4 · Hands-on', 'https://huggingface.co/learn/agents-course/es/unit4/hands-on', 'tutorial'),
                link('Get your certificate', 'https://huggingface.co/learn/agents-course/es/unit4/get-your-certificate', 'docs'),
                link('Unit 4 · Additional readings', 'https://huggingface.co/learn/agents-course/es/unit4/additional-readings', 'tutorial'),
                link('Unit 4 · Conclusion', 'https://huggingface.co/learn/agents-course/es/unit4/conclusion', 'tutorial'),
              ],
            ),
          ],
        },
      ],
    },
  ],
  assessment: {
    title: 'HF AI Agents — Final assessment',
    intro:
      'A checklist to prove your agent knowledge before you call the course done. Tick each item only when you can explain it without notes.',
    passLine: 'Complete every item, then save your Hugging Face certificate URL for your records.',
    items: [
      {
        label: 'Explain the agent loop',
        detail:
          'Describe thought → action → observation and how a run terminates, without looking.',
      },
      {
        label: 'Write a tool spec',
        detail:
          'Turn a plain function into a description and schema an LLM can call correctly.',
      },
      {
        label: 'Compare agent frameworks',
        detail:
          'Say when you would reach for smolagents, LangGraph or LlamaIndex, and why.',
      },
      {
        label: 'Complete a GAIA-style task',
        detail:
          'Run one Unit 4 hands-on task with an agent and record what it did.',
      },
      {
        label: 'Pitch your final agent',
        detail:
          'Problem, tools, framework and a pass/fail test in five lines.',
      },
      {
        label: 'Get your certificate',
        detail:
          'Download or copy your Hugging Face course certificate URL for your own records.',
      },
    ],
  },
}

export const hfAgents = buildCourse(hfCourseSeed)
