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
  it('registers the six courses with the expected scope and totals', () => {
    expect(courses.map((course) => course.id)).toEqual([
      'hf-agents',
      'ts-agents',
      'pi-agent-engineering',
      'hello-minikube',
      'k8s-basics',
      'networking-crash-course',
    ])

    const hf = findCourse('hf-agents')
    const ts = findCourse('ts-agents')
    const pi = findCourse('pi-agent-engineering')
    const minikube = findCourse('hello-minikube')
    const basics = findCourse('k8s-basics')
    const net = findCourse('networking-crash-course')
    expect(hf?.estimate).toEqual({ lessons: 5, minutes: 1740 })
    expect(ts?.estimate).toEqual({ lessons: 1, minutes: 40 })
    expect(pi?.estimate).toEqual({ lessons: 2, minutes: 94 })
    expect(minikube?.estimate).toEqual({ lessons: 1, minutes: 180 })
    expect(basics?.estimate).toEqual({ lessons: 6, minutes: 450 })
    expect(net?.estimate).toEqual({ lessons: 1, minutes: 26 })
    expect(hf?.weeks).toHaveLength(5)
    expect(ts?.weeks).toHaveLength(1)
    expect(pi?.weeks).toHaveLength(1)
    expect(minikube?.weeks).toHaveLength(1)
    expect(basics?.weeks).toHaveLength(6)
    expect(net?.weeks).toHaveLength(1)

    expect(courses.reduce((sum, course) => sum + course.estimate.lessons, 0)).toBe(16)
    expect(courses.reduce((sum, course) => sum + course.estimate.minutes, 0)).toBe(2530)

    const taskCount = (course: (typeof courses)[number]) =>
      course.weeks.reduce((sum, week) => sum + week.days.reduce((days, day) => days + day.tasks.length, 0), 0)
    expect(taskCount(hf!)).toBe(35)
    expect(taskCount(ts!)).toBe(6)
    expect(taskCount(pi!)).toBe(11)
    expect(taskCount(minikube!)).toBe(7)
    expect(taskCount(basics!)).toBe(6)
    expect(taskCount(net!)).toBe(7)
    expect(courses.reduce((sum, course) => sum + taskCount(course), 0)).toBe(72)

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
    expect(courses.reduce((sum, course) => sum + requiredCount(course), 0)).toBe(67)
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
      'foundations',
    ])
    expect(new Set(resourceGroups.flatMap((group) => group.links.map((link) => link.url))).size).toBe(48)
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
      coursesTotal: 6,
      deliverablesTotal: 1,
      assessmentsTotal: 9,
      deliverablesDone: 0,
    })
    expect(newlyEarnedBadges(emptyStats, {})).toEqual([])
  })
})
