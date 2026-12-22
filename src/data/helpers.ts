import type {
  Accent,
  Assessment,
  Course,
  CourseEstimate,
  Day,
  Level,
  LinkKind,
  Snippet,
  Task,
  TaskLink,
  Week,
  Weekday,
} from '../types'

export interface SeedTask {
  id?: string
  title: string
  minutes: number
  description: string
  links: TaskLink[]
  tip?: string
  optional?: boolean
}

export interface TaskOptions {
  id?: string
  optional?: boolean
}

export interface SeedDay {
  skill: string
  title: string
  summary: string
  tasks: SeedTask[]
  deliverable?: string
  snippet?: Snippet
  notesPrompt?: string
}

export interface SeedWeek {
  label?: string
  title: string
  theme: string
  goal: string
  days: SeedDay[]
}

export interface SeedAssessment {
  title: string
  intro: string
  passLine: string
  items: { label: string; detail: string }[]
}

export interface CourseSeed {
  id: string
  title: string
  provider: string
  sourceUrl: string
  level: Level
  accent: Accent
  summary: string
  tags: string[]
  weeks: SeedWeek[]
  assessment?: SeedAssessment
}

const WEEKDAYS: readonly Weekday[] = ['mon', 'tue', 'wed', 'thu', 'fri']
const MAX_DAYS_PER_WEEK = WEEKDAYS.length

export function link(label: string, url: string, kind: LinkKind = 'docs'): TaskLink {
  return { label, url, kind }
}

export function task(
  title: string,
  minutes: number,
  description: string,
  links: TaskLink[] = [],
  tip?: string,
  options: TaskOptions = {},
): SeedTask {
  return {
    ...(options.id === undefined ? {} : { id: options.id }),
    title,
    minutes,
    description,
    links,
    ...(tip === undefined ? {} : { tip }),
    ...(options.optional ? { optional: true } : {}),
  }
}

export function optionalTask(
  id: string,
  title: string,
  minutes: number,
  description: string,
  links: TaskLink[] = [],
  tip?: string,
): SeedTask {
  return task(title, minutes, description, links, tip, { id, optional: true })
}

/**
 * Expands a compact course seed into a full Course, assigning stable ids
 * (`<courseId>-w<week>-d<day>` and `<dayId>-t<n>`), weekdays and derived estimates.
 */
export function buildCourse(seed: CourseSeed): Course {
  let lessonIndex = 0

  const weeks: Week[] = seed.weeks.map((seedWeek, weekPosition) => {
    const index = weekPosition + 1
    const days: Day[] = seedWeek.days.map((seedDay, dayPosition) => {
      lessonIndex += 1
      const weekday = WEEKDAYS[dayPosition]
      if (weekday === undefined) {
        throw new Error(`Week ${index} of ${seed.id} has more than ${MAX_DAYS_PER_WEEK} days`)
      }
      const id = `${seed.id}-w${index}-d${dayPosition + 1}`
      const tasks: Task[] = seedDay.tasks.map((seedTask, taskPosition) => ({
        id: seedTask.id ?? `${id}-t${taskPosition + 1}`,
        title: seedTask.title,
        minutes: seedTask.minutes,
        description: seedTask.description,
        links: seedTask.links,
        ...(seedTask.tip === undefined ? {} : { tip: seedTask.tip }),
        ...(seedTask.optional ? { optional: true } : {}),
      }))
      return {
        id,
        courseId: seed.id,
        weekIndex: index,
        lessonIndex,
        weekday,
        skill: seedDay.skill,
        title: seedDay.title,
        summary: seedDay.summary,
        tasks,
        ...(seedDay.deliverable === undefined ? {} : { deliverable: seedDay.deliverable }),
        ...(seedDay.snippet === undefined ? {} : { snippet: seedDay.snippet }),
        ...(seedDay.notesPrompt === undefined ? {} : { notesPrompt: seedDay.notesPrompt }),
      }
    })

    if (days.length === 0) {
      throw new Error(`Week ${index} of ${seed.id} has no days`)
    }

    return {
      index,
      ...(seedWeek.label === undefined ? {} : { label: seedWeek.label }),
      title: seedWeek.title,
      theme: seedWeek.theme,
      goal: seedWeek.goal,
      days,
    }
  })

  const days = weeks.flatMap((week) => week.days)
  const estimate: CourseEstimate = {
    lessons: days.length,
    minutes: days.reduce(
      (total, day) =>
        total + day.tasks.reduce((sum, item) => sum + (item.optional ? 0 : item.minutes), 0),
      0,
    ),
  }

  const assessment: Assessment | undefined = seed.assessment
    ? {
        title: seed.assessment.title,
        intro: seed.assessment.intro,
        passLine: seed.assessment.passLine,
        items: seed.assessment.items.map((item, position) => ({
          id: `${seed.id}-assess-${position + 1}`,
          label: item.label,
          detail: item.detail,
        })),
      }
    : undefined

  return {
    id: seed.id,
    title: seed.title,
    provider: seed.provider,
    sourceUrl: seed.sourceUrl,
    level: seed.level,
    accent: seed.accent,
    summary: seed.summary,
    tags: seed.tags,
    estimate,
    weeks,
    ...(assessment === undefined ? {} : { assessment }),
  }
}
