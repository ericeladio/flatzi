import { describe, expect, it } from 'vitest'
import { buildBadgeStats, newlyEarnedBadges } from '../data/badges'
import { courses, findCourse } from '../data/courses'
import { resourceGroups } from '../data/resources'
import { createInitialState } from '../lib/storage'
import { courseDays, deliverableRows, globalProgress, isUnitCourse, nextLesson } from '../lib/progress'

function allLinks(): { label: string; url: string }[] {
  const links: { label: string; url: string }[] = []
  for (const course of courses) {
    links.push({ label: `${course.title} source`, url: course.sourceUrl })
    for (const day of courseDays(course)) {
      for (const task of day.tasks) links.push(...task.links)
    }
  }
  for (const group of resourceGroups) links.push(...group.links)
  return links
}

describe('curriculum data', () => {
  it('registers the twelve courses with the expected scope and totals', () => {
    expect(courses.map((course) => course.id)).toEqual([
      'hf-agents',
      'ts-agents',
      'pi-agent-engineering',
      'hello-minikube',
      'k8s-basics',
      'networking-crash-course',
      'yazi-file-manager',
      'rust-desde-cero',
      'go-gin-framework',
      'ai-code-config',
      'hackathon-app-in-4-hours',
      'learn-go-with-tests',
    ])

    const hf = findCourse('hf-agents')
    const ts = findCourse('ts-agents')
    const pi = findCourse('pi-agent-engineering')
    const minikube = findCourse('hello-minikube')
    const basics = findCourse('k8s-basics')
    const net = findCourse('networking-crash-course')
    const yazi = findCourse('yazi-file-manager')
    const rust = findCourse('rust-desde-cero')
    const gin = findCourse('go-gin-framework')
    const aiConfig = findCourse('ai-code-config')
    const hackathon = findCourse('hackathon-app-in-4-hours')
    const lgwt = findCourse('learn-go-with-tests')
    expect(hf?.estimate).toEqual({ lessons: 5, minutes: 1740 })
    expect(ts?.estimate).toEqual({ lessons: 1, minutes: 40 })
    expect(pi?.estimate).toEqual({ lessons: 2, minutes: 94 })
    expect(minikube?.estimate).toEqual({ lessons: 1, minutes: 180 })
    expect(basics?.estimate).toEqual({ lessons: 6, minutes: 450 })
    expect(net?.estimate).toEqual({ lessons: 1, minutes: 26 })
    expect(yazi?.estimate).toEqual({ lessons: 1, minutes: 19 })
    expect(rust?.estimate).toEqual({ lessons: 7, minutes: 1015 })
    expect(gin?.estimate).toEqual({ lessons: 2, minutes: 122 })
    expect(aiConfig?.estimate).toEqual({ lessons: 1, minutes: 24 })
    expect(hackathon?.estimate).toEqual({ lessons: 1, minutes: 12 })
    expect(lgwt?.estimate).toEqual({ lessons: 4, minutes: 1805 })
    expect(hf?.weeks).toHaveLength(5)
    expect(ts?.weeks).toHaveLength(1)
    expect(pi?.weeks).toHaveLength(1)
    expect(minikube?.weeks).toHaveLength(1)
    expect(basics?.weeks).toHaveLength(6)
    expect(net?.weeks).toHaveLength(1)
    expect(yazi?.weeks).toHaveLength(1)
    expect(rust?.weeks).toHaveLength(7)
    expect(gin?.weeks).toHaveLength(1)
    expect(aiConfig?.weeks).toHaveLength(1)
    expect(hackathon?.weeks).toHaveLength(1)
    expect(lgwt?.weeks).toHaveLength(4)

    expect(courses.reduce((sum, course) => sum + course.estimate.lessons, 0)).toBe(32)
    expect(courses.reduce((sum, course) => sum + course.estimate.minutes, 0)).toBe(5527)

    const taskCount = (course: (typeof courses)[number]) =>
      course.weeks.reduce((sum, week) => sum + week.days.reduce((days, day) => days + day.tasks.length, 0), 0)
    expect(taskCount(hf!)).toBe(35)
    expect(taskCount(ts!)).toBe(6)
    expect(taskCount(pi!)).toBe(11)
    expect(taskCount(minikube!)).toBe(7)
    expect(taskCount(basics!)).toBe(6)
    expect(taskCount(net!)).toBe(7)
    expect(taskCount(yazi!)).toBe(1)
    expect(taskCount(rust!)).toBe(26)
    expect(taskCount(gin!)).toBe(10)
    expect(taskCount(aiConfig!)).toBe(7)
    expect(taskCount(hackathon!)).toBe(12)
    expect(taskCount(lgwt!)).toBe(37)
    expect(courses.reduce((sum, course) => sum + taskCount(course), 0)).toBe(165)

    const requiredCount = (course: (typeof courses)[number]) =>
      course.weeks.reduce(
        (sum, week) =>
          sum + week.days.reduce((days, day) => days + day.tasks.filter((task) => !task.optional).length, 0),
        0,
      )
    const optionalCount = (course: (typeof courses)[number]) =>
      course.weeks.reduce(
        (sum, week) =>
          sum + week.days.reduce((days, day) => days + day.tasks.filter((task) => task.optional).length, 0),
        0,
      )
    expect(requiredCount(ts!)).toBe(1)
    expect(optionalCount(ts!)).toBe(5)
    expect(requiredCount(hf!)).toBe(35)
    expect(optionalCount(hf!)).toBe(0)
    expect(requiredCount(pi!)).toBe(11)
    expect(optionalCount(pi!)).toBe(0)
    expect(requiredCount(minikube!)).toBe(7)
    expect(optionalCount(minikube!)).toBe(0)
    expect(requiredCount(basics!)).toBe(6)
    expect(optionalCount(basics!)).toBe(0)
    expect(requiredCount(net!)).toBe(7)
    expect(optionalCount(net!)).toBe(0)
    expect(requiredCount(yazi!)).toBe(1)
    expect(optionalCount(yazi!)).toBe(0)
    expect(requiredCount(rust!)).toBe(26)
    expect(optionalCount(rust!)).toBe(0)
    expect(requiredCount(gin!)).toBe(10)
    expect(optionalCount(gin!)).toBe(0)
    expect(requiredCount(aiConfig!)).toBe(7)
    expect(optionalCount(aiConfig!)).toBe(0)
    expect(requiredCount(hackathon!)).toBe(12)
    expect(optionalCount(hackathon!)).toBe(0)
    expect(requiredCount(lgwt!)).toBe(37)
    expect(optionalCount(lgwt!)).toBe(0)
    expect(courses.reduce((sum, course) => sum + requiredCount(course), 0)).toBe(160)
    expect(courses.reduce((sum, course) => sum + optionalCount(course), 0)).toBe(5)
  })

  it('builds consistent weeks, days, tasks and assessments with unique ids', () => {
    const ids = new Set<string>()
    const addId = (id: string) => {
      expect(ids.has(id), `duplicate id ${id}`).toBe(false)
      ids.add(id)
    }

    for (const course of courses) {
      addId(course.id)
      let lessonIndex = 0
      let minutes = 0
      course.weeks.forEach((week, weekPosition) => {
        expect(week.index).toBe(weekPosition + 1)
        expect(week.days.length).toBeGreaterThan(0)
        expect(week.days.length).toBeLessThanOrEqual(5)
        week.days.forEach((day, dayPosition) => {
          lessonIndex += 1
          addId(day.id)
          expect(day.courseId).toBe(course.id)
          expect(day.weekIndex).toBe(week.index)
          expect(day.lessonIndex).toBe(lessonIndex)
          expect(day.weekday).toBe(['mon', 'tue', 'wed', 'thu', 'fri'][dayPosition])
          expect(day.tasks.length).toBeGreaterThan(0)
          let dayMinutes = 0
          day.tasks.forEach((task) => {
            addId(task.id)
            expect(task.minutes).toBeGreaterThan(0)
            if (!task.optional) dayMinutes += task.minutes
          })
          minutes += dayMinutes
        })
      })
      expect(course.estimate).toEqual({ lessons: lessonIndex, minutes })
      for (const item of course.assessment?.items ?? []) addId(item.id)
    }

    const deliverableDays = globalProgress(courses, createInitialState()).deliverablesTotal
    expect(deliverableDays).toBe(1)
    expect(globalProgress(courses, createInitialState()).assessmentsTotal).toBe(9)
    expect(findCourse('hf-agents')?.assessment?.items).toHaveLength(6)
    expect(findCourse('ts-agents')?.assessment?.items).toHaveLength(3)
    expect(findCourse('pi-agent-engineering')?.assessment).toBeUndefined()
    expect(findCourse('k8s-basics')?.assessment).toBeUndefined()
    expect(findCourse('hello-minikube')?.assessment).toBeUndefined()
    expect(findCourse('networking-crash-course')?.assessment).toBeUndefined()
    expect(findCourse('yazi-file-manager')?.assessment).toBeUndefined()
    expect(findCourse('rust-desde-cero')?.assessment).toBeUndefined()
    expect(findCourse('go-gin-framework')?.assessment).toBeUndefined()
    expect(findCourse('ai-code-config')?.assessment).toBeUndefined()
    expect(findCourse('hackathon-app-in-4-hours')?.assessment).toBeUndefined()
    expect(findCourse('learn-go-with-tests')?.assessment).toBeUndefined()
  })

  it('keeps Pi as two hour-sized video blocks with no extra work', () => {
    const pi = findCourse('pi-agent-engineering')!
    const days = courseDays(pi)
    expect(pi.weeks).toHaveLength(1)
    expect(days.map((day) => day.tasks.reduce((sum, task) => sum + task.minutes, 0))).toEqual([54, 40])
    expect(days.flatMap((day) => day.tasks)).toHaveLength(11)
    expect(days.every((day) => day.tasks.every((task) => !task.optional))).toBe(true)
    expect(days.every((day) => !day.deliverable && !day.snippet && !day.notesPrompt)).toBe(true)
    for (const task of days.flatMap((day) => day.tasks)) {
      expect(task.links.some((item) => item.kind === 'video' && item.url.startsWith(`${pi.sourceUrl}&t=`))).toBe(true)
    }
  })

  it('keeps the networking crash course as one lesson with one check per video chapter', () => {
    const net = findCourse('networking-crash-course')!
    const days = courseDays(net)
    expect(isUnitCourse(net)).toBe(false)
    expect(net.weeks).toHaveLength(1)
    expect(days).toHaveLength(1)
    expect(days[0].tasks.map((task) => task.title)).toEqual([
      'Intro',
      'Pillar 1 · Core fundamentals',
      'Pillar 2 · Network infrastructure',
      'Pillar 3 · Cloud networking',
      'Pillar 4 · Containers and distributed systems',
      'Pillar 5 · Security and performance',
      'Outro',
    ])
    expect(days[0].tasks.reduce((sum, task) => sum + task.minutes, 0)).toBe(26)
    expect(days.every((day) => day.tasks.every((task) => !task.optional))).toBe(true)
    expect(days.every((day) => !day.deliverable && !day.snippet && !day.notesPrompt)).toBe(true)
    for (const task of days.flatMap((day) => day.tasks)) {
      expect(task.links.some((item) => item.kind === 'video' && item.url.startsWith(`${net.sourceUrl}&t=`))).toBe(true)
    }
  })

  it('keeps the Yazi file manager video as one lesson watching the full video', () => {
    const yazi = findCourse('yazi-file-manager')!
    const days = courseDays(yazi)
    expect(isUnitCourse(yazi)).toBe(false)
    expect(yazi.weeks).toHaveLength(1)
    expect(yazi.weeks[0].label).toBeUndefined()
    expect(days).toHaveLength(1)
    expect(days[0].tasks.map((task) => task.title)).toEqual(['Introducción'])
    expect(days[0].tasks.reduce((sum, task) => sum + task.minutes, 0)).toBe(19)
    expect(days.every((day) => day.tasks.every((task) => !task.optional))).toBe(true)
    expect(days.every((day) => !day.deliverable && !day.snippet && !day.notesPrompt)).toBe(true)
    for (const task of days.flatMap((day) => day.tasks)) {
      expect(task.links.some((item) => item.kind === 'video' && item.url.startsWith(`${yazi.sourceUrl}&t=`))).toBe(true)
    }
  })

  it('maps Rust desde cero to its seven official modules and 26 lessons', () => {
    const rust = findCourse('rust-desde-cero')!
    expect(isUnitCourse(rust)).toBe(true)
    expect(rust.weeks.map((week) => week.label)).toEqual([
      'Module 1',
      'Module 2',
      'Module 3',
      'Module 4',
      'Module 5',
      'Module 6',
      'Module 7',
    ])
    expect(rust.weeks.map((week) => week.title)).toEqual([
      'Primeros pasos',
      'Ownership y préstamos',
      'Structs, enums y patrones',
      'Colecciones y errores',
      'Genéricos, traits y módulos',
      'Rust funcional',
      'Concurrencia y ecosistema',
    ])
    expect(rust.weeks.map((week) => week.days[0].tasks.length)).toEqual([5, 3, 4, 4, 4, 3, 3])
    expect(rust.weeks.flatMap((week) => week.days[0].tasks.map((task) => task.title))).toEqual([
      'Hola, Rust: tu primer programa',
      'Variables y mutabilidad',
      'Tipos de datos',
      'Funciones y expresiones',
      'Control de flujo: if, loop, while y for',
      'Ownership: quién es dueño de cada valor',
      'Referencias y préstamos',
      'Slices y el tipo &str',
      'Structs: agrupa tus datos',
      'Métodos con impl',
      'Enums y pattern matching',
      'Option: adiós a null',
      'Vectores: Vec<T>',
      'Strings en profundidad',
      'HashMap: pares clave-valor',
      'Manejo de errores: Result y ?',
      'Tipos genéricos',
      'Traits: comportamiento compartido',
      'Lifetimes',
      'Módulos, crates y Cargo',
      'Closures',
      'Iteradores',
      'Smart pointers: Box, Rc y RefCell',
      'Concurrencia sin miedo',
      'Tests en Rust',
      'El ecosistema de Rust',
    ])
    const days = courseDays(rust)
    expect(days.every((day) => !day.deliverable && !day.snippet && !day.notesPrompt)).toBe(true)
    expect(days.flatMap((day) => day.tasks).every((task) => !task.optional && task.links.length > 0)).toBe(true)
    expect(days.every((day) => day.tasks.every((task) => task.links[0]?.url.startsWith('https://aprenderust.dev/')))).toBe(
      true,
    )
  })

  it('splits the Go with Gin course into two hour-sized blocks on a chapter boundary', () => {
    const gin = findCourse('go-gin-framework')!
    const days = courseDays(gin)
    expect(isUnitCourse(gin)).toBe(false)
    expect(gin.weeks).toHaveLength(1)
    expect(days).toHaveLength(2)
    expect(days.map((day) => day.tasks.reduce((sum, task) => sum + task.minutes, 0))).toEqual([66, 56])
    expect(days.flatMap((day) => day.tasks.map((task) => task.title))).toEqual([
      'Go with Gin Framework for Beginners Course',
      'Gin Features Overview',
      'Setting Up the Gin Environment',
      'Building a Web Server in Gin',
      'Creating Routes and Handling Requests in Gin',
      'Managing HTTP Requests in Gin',
      'Using Templates and Loading Static Content in Gin',
      'Adapting Complete Templates with Multiple Pages in Gin',
      'Technical Capabilities and Project Ideas with Gin',
      'Conclusion of the Gin Framework for Beginners Course',
    ])
    expect(days.every((day) => day.tasks.every((task) => !task.optional))).toBe(true)
    expect(days.every((day) => !day.deliverable && !day.snippet && !day.notesPrompt)).toBe(true)
    for (const task of days.flatMap((day) => day.tasks)) {
      expect(task.links.some((item) => item.kind === 'video' && item.url.startsWith(`${gin.sourceUrl}&t=`))).toBe(true)
    }
  })

  it('keeps the AI code configuration video as one lesson with one check per chapter', () => {
    const aiConfig = findCourse('ai-code-config')!
    const days = courseDays(aiConfig)
    expect(isUnitCourse(aiConfig)).toBe(false)
    expect(aiConfig.weeks).toHaveLength(1)
    expect(days).toHaveLength(1)
    expect(days[0].tasks.map((task) => task.title)).toEqual([
      'Introduction',
      'What files to configure',
      'Bad AGENTS.md examples',
      'How to write good AGENTS.md files',
      'Dealing with CLAUDE.md',
      'Nested AGENTS.md files',
      'Where Skills fit in',
    ])
    expect(days[0].tasks.reduce((sum, task) => sum + task.minutes, 0)).toBe(24)
    expect(days.every((day) => day.tasks.every((task) => !task.optional))).toBe(true)
    expect(days.every((day) => !day.deliverable && !day.snippet && !day.notesPrompt)).toBe(true)
    for (const task of days.flatMap((day) => day.tasks)) {
      expect(
        task.links.some((item) => item.kind === 'video' && item.url.startsWith(`${aiConfig.sourceUrl}&t=`)),
      ).toBe(true)
    }
  })

  it('keeps the hackathon vlog as one lesson with one check per chapter', () => {
    const hackathon = findCourse('hackathon-app-in-4-hours')!
    const days = courseDays(hackathon)
    expect(isUnitCourse(hackathon)).toBe(false)
    expect(hackathon.weeks).toHaveLength(1)
    expect(days).toHaveLength(1)
    expect(days[0].tasks.map((task) => task.title)).toEqual([
      'Introducing our Project Idea',
      'Brainstorming',
      'Where do we start?',
      'Creating a mock-up',
      '4 hours left: how we are dealing with the data',
      '2 hours left: UI progress',
      '1 hour left: Codex, integrating, everything is breaking',
      '20 min left: Last minute changes, fixing bugs',
      '10 min left: demo video, final project',
      'Preparing for the Demo',
      'Post-demo thoughts',
      'Post Hackathon Reaction!!',
    ])
    expect(days[0].tasks.reduce((sum, task) => sum + task.minutes, 0)).toBe(12)
    expect(days.every((day) => day.tasks.every((task) => !task.optional))).toBe(true)
    expect(days.every((day) => !day.deliverable && !day.snippet && !day.notesPrompt)).toBe(true)
    for (const task of days.flatMap((day) => day.tasks)) {
      expect(
        task.links.some((item) => item.kind === 'video' && item.url.startsWith(`${hackathon.sourceUrl}&t=`)),
      ).toBe(true)
    }
  })

  it('maps Learn Go with Tests to its four official sections and 37 chapters', () => {
    const lgwt = findCourse('learn-go-with-tests')!
    expect(isUnitCourse(lgwt)).toBe(true)
    expect(lgwt.weeks.map((week) => week.label)).toEqual([
      'Section 1',
      'Section 2',
      'Section 3',
      'Section 4',
    ])
    expect(lgwt.weeks.map((week) => week.title)).toEqual([
      'Go fundamentals',
      'Testing fundamentals',
      'Build an application',
      'Questions and answers',
    ])
    expect(lgwt.weeks.map((week) => week.days[0].tasks.length)).toEqual([21, 4, 8, 4])
    expect(
      lgwt.weeks.map((week) => week.days[0].tasks.reduce((sum, task) => sum + task.minutes, 0)),
    ).toEqual([1010, 200, 410, 185])
    expect(lgwt.weeks.map((week) => week.days[0].tasks.map((task) => task.title))).toEqual([
      [
        'Install Go',
        'Hello, World',
        'Integers',
        'Iteration',
        'Arrays and slices',
        'Structs, methods & interfaces',
        'Pointers & errors',
        'Maps',
        'Dependency Injection',
        'Mocking',
        'Concurrency',
        'Select',
        'Reflection',
        'Sync',
        'Context',
        'Intro to property based tests',
        'Maths',
        'Reading files',
        'Templating',
        'Generics',
        'Revisiting arrays and slices with generics',
      ],
      [
        'Introduction to acceptance tests',
        'Scaling acceptance tests',
        'Working without mocks',
        'Refactoring Checklist',
      ],
      [
        'Intro',
        'HTTP server',
        'JSON, routing and embedding',
        'IO and sorting',
        'Command line & package structure',
        'Time',
        'Revisiting time, with testing/synctest',
        'WebSockets',
      ],
      ['OS Exec', 'Error types', 'Context-aware Reader', 'Revisiting HTTP Handlers'],
    ])
    const days = courseDays(lgwt)
    expect(days.every((day) => !day.deliverable && !day.snippet && !day.notesPrompt)).toBe(true)
    expect(days.flatMap((day) => day.tasks).every((task) => !task.optional && task.links.length > 0)).toBe(true)
    expect(
      days.every((day) =>
        day.tasks.every((task) =>
          task.links.every((item) => item.url.startsWith('https://quii.gitbook.io/learn-go-with-tests/')),
        ),
      ),
    ).toBe(true)
  })

  it('divides HF by its official units with one checkbox per topic', () => {
    const hf = findCourse('hf-agents')!
    expect(hf.weeks.map((week) => week.label)).toEqual([
      'Unit 0',
      'Unit 1',
      'Bonus Unit 1',
      'Unit 2',
      'Unit 4',
    ])
    expect(hf.weeks.every((week) => week.days.length === 1)).toBe(true)
    expect(hf.weeks.map((week) => week.days[0].tasks.length)).toEqual([2, 14, 3, 15, 1])
    const days = courseDays(hf)
    expect(days.every((day) => !day.deliverable && !day.snippet && !day.notesPrompt)).toBe(true)
    expect(days.flatMap((day) => day.tasks).every((task) => task.links.length > 0)).toBe(true)
  })

  it('maps Hello Minikube to one tutorial unit with one check per official section', () => {
    const minikube = findCourse('hello-minikube')!
    expect(isUnitCourse(minikube)).toBe(true)
    expect(minikube.weeks.map((week) => week.label)).toEqual(['Tutorial'])
    expect(minikube.weeks[0].days).toHaveLength(1)
    expect(minikube.weeks[0].days[0].tasks.map((task) => task.title)).toEqual([
      'Create a minikube cluster',
      'Check the status of the minikube cluster',
      'Open the Dashboard',
      'Create a Deployment',
      'Create a Service',
      'Enable addons',
      'Clean up',
    ])
    const days = courseDays(minikube)
    expect(days.every((day) => !day.deliverable && !day.snippet && !day.notesPrompt)).toBe(true)
    expect(days[0].tasks.every((task) => !task.optional)).toBe(true)
    expect(days.flatMap((day) => day.tasks).every((task) => task.links.length > 0)).toBe(true)
  })

  it('maps Kubernetes Basics to its six official modules with one check per module topic', () => {
    const basics = findCourse('k8s-basics')!
    expect(isUnitCourse(basics)).toBe(true)
    expect(basics.weeks.map((week) => week.label)).toEqual([
      'Module 1',
      'Module 2',
      'Module 3',
      'Module 4',
      'Module 5',
      'Module 6',
    ])
    expect(basics.weeks.map((week) => week.title)).toEqual([
      'Create a cluster',
      'Deploy an app',
      'Explore your app',
      'Expose your app publicly',
      'Scale your app',
      'Update your app',
    ])
    expect(basics.weeks.every((week) => week.days.length === 1 && week.days[0].tasks.length === 1)).toBe(true)
    expect(basics.weeks.map((week) => week.days[0].tasks[0].title)).toEqual([
      'Using Minikube to Create a Cluster',
      'Using kubectl to Create a Deployment',
      'Viewing Pods and Nodes',
      'Using a Service to Expose Your App',
      'Running Multiple Instances of Your App',
      'Performing a Rolling Update',
    ])
    const days = courseDays(basics)
    expect(days.every((day) => !day.deliverable && !day.snippet && !day.notesPrompt)).toBe(true)
    expect(days.flatMap((day) => day.tasks).every((task) => !task.optional && task.links.length > 0)).toBe(true)
  })

  it('uses only https links with a host', () => {
    const links = allLinks()
    expect(links.length).toBeGreaterThan(100)
    for (const link of links) {
      const url = new URL(link.url)
      expect(url.protocol).toBe('https:')
      expect(url.hostname).not.toBe('')
      expect(link.label.trim()).not.toBe('')
    }
    expect(resourceGroups.map((group) => group.id)).toEqual([
      'hf',
      'agent-videos',
      'kubernetes',
      'networking',
      'yazi',
      'rust',
      'go-gin',
      'ai-code-config',
      'hackathon',
      'learn-go-with-tests',
      'pokemon-anki',
      'foundations',
    ])
    expect(new Set(resourceGroups.flatMap((group) => group.links.map((link) => link.url))).size).toBe(69)
  })

  it('exposes a next lesson and deliverable rows for every course', () => {
    const state = createInitialState()
    for (const course of courses) {
      const next = nextLesson(courses, state, course.id)
      expect(next?.course.id).toBe(course.id)
      expect(next?.day).toBe(courseDays(course)[0])
    }
    expect(deliverableRows(courses, state)).toHaveLength(1)
    const emptyStats = buildBadgeStats(
      globalProgress(courses, state),
      { current: 0, best: 0, lastActive: null, activeToday: false },
    )
    expect(emptyStats).toMatchObject({
      tasksDone: 0,
      coursesTotal: 12,
      deliverablesTotal: 1,
      assessmentsTotal: 9,
      deliverablesDone: 0,
    })
    expect(newlyEarnedBadges(emptyStats, {})).toEqual([])
  })
})
