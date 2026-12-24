import type { ResourceGroup } from '../types'
import { link } from './helpers'

const hf = (path: string): string => `https://huggingface.co/learn/agents-course/es/${path}`

export const resourceGroups: readonly ResourceGroup[] = [
  {
    id: 'hf',
    title: 'Hugging Face Agents course',
    description:
      'The Spanish path of the AI Agents course. Flatzi uses Units 0, 1, Bonus Unit 1, 2 and 4; Unit 3 is English-only and unconfirmed, so it is left out.',
    accent: 'ocean',
    links: [
      link('Course home · Unit 0 introduction', hf('unit0/introduction'), 'tutorial'),
      link('Unit 0 · Onboarding', hf('unit0/onboarding'), 'tutorial'),
      link('Unit 1 · Introduction', hf('unit1/introduction'), 'tutorial'),
      link('Unit 1 · Tutorial (smolagents)', hf('unit1/tutorial'), 'code'),
      link('Unit 1 · Final quiz', hf('unit1/final-quiz'), 'quiz'),
      link('Bonus Unit 1 · What is function calling?', hf('bonus-unit1/what-is-function-calling'), 'tutorial'),
      link('Unit 2 · Introduction', hf('unit2/introduction'), 'tutorial'),
      link('smolagents · Introduction', hf('unit2/smolagents/introduction'), 'tutorial'),
      link('LangGraph · Introduction', hf('unit2/langgraph/introduction'), 'tutorial'),
      link('LlamaIndex · Introduction', hf('unit2/llama-index/introduction'), 'tutorial'),
      link('Unit 4 · What is GAIA?', hf('unit4/what-is-gaia'), 'tutorial'),
      link('Unit 4 · Get your certificate', hf('unit4/get-your-certificate'), 'docs'),
      link('smolagents documentation', 'https://huggingface.co/docs/smolagents/index', 'docs'),
      link('Transformers · Chat templating', 'https://huggingface.co/docs/transformers/chat_templating', 'docs'),
      link('Datasets documentation', 'https://huggingface.co/docs/datasets/index', 'docs'),
      link('PEFT documentation', 'https://huggingface.co/docs/peft/index', 'docs'),
      link('Hugging Face Hub documentation', 'https://huggingface.co/docs/hub/index', 'docs'),
      link('Hugging Face Spaces', 'https://huggingface.co/docs/hub/spaces', 'docs'),
    ],
  },
  {
    id: 'agent-videos',
    title: 'Agent engineering · source videos',
    description:
      'The two long-form Spanish videos behind the TypeScript and Pi courses, kept here for rewatching: build agents from scratch with Strands, then learn the Pi coding agent from the inside out.',
    accent: 'ocean',
    links: [
      link(
        'Crea agentes de IA desde cero con TypeScript · midudev',
        'https://www.youtube.com/watch?v=0KrZ3I_rN0A',
        'video',
      ),
      link(
        'Curso de Pi desde cero: Ingeniería agéntica con Pi · HolaMundo',
        'https://www.youtube.com/watch?v=YULBVQeH8LY',
        'video',
      ),
    ],
  },
  {
    id: 'kubernetes',
    title: 'Kubernetes tutorials & concepts',
    description:
      'Official sources for Hello Minikube and Kubernetes Basics, plus the kubectl reference you will actually keep open.',
    accent: 'cyan',
    links: [
      link('Hello Minikube', 'https://kubernetes.io/docs/tutorials/hello-minikube/', 'tutorial'),
      link('Kubernetes Basics', 'https://kubernetes.io/docs/tutorials/kubernetes-basics/', 'tutorial'),
      link('Create a cluster', 'https://kubernetes.io/docs/tutorials/kubernetes-basics/create-cluster/cluster-intro/', 'tutorial'),
      link('Deploy an app', 'https://kubernetes.io/docs/tutorials/kubernetes-basics/deploy-app/deploy-intro/', 'tutorial'),
      link('Explore your app', 'https://kubernetes.io/docs/tutorials/kubernetes-basics/explore/explore-intro/', 'tutorial'),
      link('Expose your app', 'https://kubernetes.io/docs/tutorials/kubernetes-basics/expose/expose-intro/', 'tutorial'),
      link('Scale your app', 'https://kubernetes.io/docs/tutorials/kubernetes-basics/scale/scale-intro/', 'tutorial'),
      link('Update your app', 'https://kubernetes.io/docs/tutorials/kubernetes-basics/update/update-intro/', 'tutorial'),
      link('Minikube start guide', 'https://minikube.sigs.k8s.io/docs/start/', 'docs'),
      link('Install kubectl', 'https://kubernetes.io/docs/tasks/tools/', 'docs'),
      link('kubectl quick reference', 'https://kubernetes.io/docs/reference/kubectl/quick-reference/', 'docs'),
      link('Pods concept', 'https://kubernetes.io/docs/concepts/workloads/pods/', 'docs'),
      link('Deployments concept', 'https://kubernetes.io/docs/concepts/workloads/controllers/deployment/', 'docs'),
      link('Services concept', 'https://kubernetes.io/docs/concepts/services-networking/service/', 'docs'),
      link('Labels and selectors', 'https://kubernetes.io/docs/concepts/overview/working-with-objects/labels/', 'docs'),
    ],
  },
  {
    id: 'networking',
    title: 'Networking crash course · source video & references',
    description:
      'The 25-minute networking crash course plus the official references behind its cloud and container networking pillars.',
    accent: 'cyan',
    links: [
      link(
        'Learn Networking In 25 MINUTES · Vishakha Sadhwani',
        'https://www.youtube.com/watch?v=bEFAFHIahXk',
        'video',
      ),
      link('Docker networking overview', 'https://docs.docker.com/engine/network/', 'docs'),
      link(
        'Kubernetes Services, Load Balancing, and Networking',
        'https://kubernetes.io/docs/concepts/services-networking/',
        'docs',
      ),
      link(
        'Kubernetes DNS for Services and Pods',
        'https://kubernetes.io/docs/concepts/services-networking/dns-pod-service/',
        'docs',
      ),
      link('MDN · HTTP overview', 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview', 'docs'),
      link(
        'Amazon VPC user guide',
        'https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html',
        'docs',
      ),
    ],
  },
  {
    id: 'yazi',
    title: 'Yazi file manager · source video & links',
    description:
      'The LinuxChad Yazi tour plus the installation, image-preview, flavor and plugin links from the video description.',
    accent: 'yellow',
    links: [
      link(
        'Tienes que probar este explorador de archivos · LinuxChad',
        'https://www.youtube.com/watch?v=HnFTC2VcO9M',
        'video',
      ),
      link('Yazi installation', 'https://yazi-rs.github.io/docs/installation', 'docs'),
      link('Überzug++', 'https://github.com/jstkdng/ueberzugpp', 'tool'),
      link('Yazi flavors', 'https://github.com/yazi-rs/flavors', 'code'),
      link('Yazi plugins', 'https://github.com/yazi-rs/plugins', 'code'),
      link('Awesome Yazi plugins', 'https://github.com/AnirudhG07/awesome-yazi', 'code'),
    ],
  },
  {
    id: 'rust',
    title: 'Aprende Rust desde cero · source course & links',
    description:
      'The midudev Rust course, its playground, glossary and the issues repository used for lesson exercises.',
    accent: 'yellow',
    links: [
      link('Aprende Rust desde cero', 'https://aprenderust.dev/', 'tutorial'),
      link('Rust playground', 'https://aprenderust.dev/playground', 'code'),
      link('Glosario de Rust', 'https://aprenderust.dev/glosario', 'docs'),
      link('aprenderust-issues · GitHub', 'https://github.com/midudev/aprenderust-issues', 'code'),
    ],
  },
  {
    id: 'go-gin',
    title: 'Go with Gin Framework · source video & links',
    description:
      'The DevOpsea Gin course video, its companion repository, the Gin documentation and the Go install guide.',
    accent: 'cyan',
    links: [
      link(
        'Curso de GO con GIN Framework · DevOpsea',
        'https://www.youtube.com/watch?v=Wpma2kD-oBM',
        'video',
      ),
      link('FrameworksWebEnGo · GitHub', 'https://github.com/jersonmartinez/FrameworksWebEnGo', 'code'),
      link('Gin Web Framework documentation', 'https://gin-gonic.com/docs/', 'docs'),
      link('Download and install Go', 'https://go.dev/doc/install', 'docs'),
    ],
  },
  {
    id: 'ai-code-config',
    title: 'Configuring AI coding agents · source video & links',
    description:
      'The Web Dev Simplified video on AGENTS.md, CLAUDE.md and skills, plus the skills directory mentioned in the video.',
    accent: 'ocean',
    links: [
      link(
        'Why Your AI Generates Crap Code · Web Dev Simplified',
        'https://www.youtube.com/watch?v=jojMVmRZABw',
        'video',
      ),
      link('skills.sh', 'https://skills.sh/', 'tool'),
    ],
  },
  {
    id: 'hackathon',
    title: 'Hackathon build vlog · source video',
    description: 'Jake Kang’s four-hour hackathon build, from the hospital-bill idea to first place.',
    accent: 'pink',
    links: [
      link(
        'Another Hackathon Win! · Jake Kang',
        'https://www.youtube.com/watch?v=_PwNaZGRJy8',
        'video',
      ),
    ],
  },
  {
    id: 'learn-go-with-tests',
    title: 'Learn Go with Tests · source book & links',
    description: 'The quii book, its GitHub repository and the Go installation guide used in chapter one.',
    accent: 'yellow',
    links: [
      link('Learn Go with Tests', 'https://quii.gitbook.io/learn-go-with-tests', 'tutorial'),
      link('learn-go-with-tests · GitHub', 'https://github.com/quii/learn-go-with-tests', 'code'),
      link('Download and install Go', 'https://go.dev/doc/install', 'docs'),
    ],
  },
  {
    id: 'pokemon-anki',
    title: 'Anki Italiano · Pokémon sources',
    description:
      'The Black/White Spanish script and corpus repository for the local Anki deck and any future Pokémon language decks.',
    accent: 'pink',
    links: [
      link(
        'Pokémon Black/White · Spanish script',
        'https://github.com/abcboy101/poke-corpus/blob/main/corpus/BlackWhite/es_script.txt',
        'code',
      ),
      link('poke-corpus · GitHub', 'https://github.com/abcboy101/poke-corpus', 'code'),
    ],
  },
  {
    id: 'foundations',
    title: 'Python, Git & Docker',
    description:
      'The small set of fundamentals that make the agent lessons click, plus the container tooling behind Minikube.',
    accent: 'yellow',
    links: [
      link('The Python tutorial', 'https://docs.python.org/3/tutorial/', 'tutorial'),
      link('Errors and exceptions', 'https://docs.python.org/3/tutorial/errors.html', 'tutorial'),
      link('typing — support for type hints', 'https://docs.python.org/3/library/typing.html', 'docs'),
      link('uv documentation', 'https://docs.astral.sh/uv/', 'docs'),
      link('Pro Git book', 'https://git-scm.com/book/en/v2', 'docs'),
      link('GitHub · Hello World', 'https://docs.github.com/en/get-started/start-your-journey/hello-world', 'tutorial'),
      link('Docker get started', 'https://docs.docker.com/get-started/', 'tutorial'),
    ],
  },
]
