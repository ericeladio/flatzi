import type {
  AssessmentProgress,
  Course,
  CourseProgress,
  Day,
  DayProgress,
  DeliverableEntry,
  DeliverableRow,
  GlobalProgress,
  HeatCell,
  HeatLevel,
  HeatmapData,
  ISODate,
  ProgressState,
  ScopeProgress,
  StreakInfo,
  Task,
  Week,
  WeekProgress,
} from '../types'
import { addDays, diffDays, formatMonthShort, latestDate, parseISODate, startOfWeek, todayISO } from './dates'

export const EMPTY_DELIVERABLE: DeliverableEntry = { note: '', url: '', updatedAt: null }

export interface DayLocation {
  course: Course
  week: Week
  day: Day
}

export interface TaskLocation extends DayLocation {
  task: Task
}

export function isTaskDone(state: ProgressState, taskId: string): boolean {
  const date = state.completedTasks[taskId]
  return typeof date === 'string' && date.length > 0
}

export function courseDays(course: Course): Day[] {
  return course.weeks.flatMap((week) => week.days)
}

export function scopeProgress(days: readonly Day[], state: ProgressState): ScopeProgress {
  let done = 0
  let total = 0
  let minutesDone = 0
  let minutesRequiredDone = 0
  let minutesPlanned = 0
  for (const day of days) {
    for (const task of day.tasks) {
      const required = task.optional !== true
      if (required) {
        total += 1
        minutesPlanned += task.minutes
      }
      if (isTaskDone(state, task.id)) {
        minutesDone += task.minutes
        if (required) {
          done += 1
          minutesRequiredDone += task.minutes
        }
      }
    }
  }
  return {
    done,
    total,
    minutesDone,
    minutesRequiredDone,
    minutesPlanned,
    ratio: total > 0 ? done / total : 0,
    complete: total > 0 && done === total,
  }
}

export function dayProgress(day: Day, state: ProgressState): DayProgress {
  const progress = scopeProgress([day], state)
  return { ...progress, started: progress.done > 0 }
}

export function isDayComplete(day: Day, state: ProgressState): boolean {
  return scopeProgress([day], state).complete
}

export function locateDay(courses: readonly Course[], dayId: string): DayLocation | undefined {
  for (const course of courses) {
    for (const week of course.weeks) {
      for (const day of week.days) {
        if (day.id === dayId) return { course, week, day }
      }
    }
  }
  return undefined
}

export function locateTask(courses: readonly Course[], taskId: string): TaskLocation | undefined {
  for (const course of courses) {
    for (const week of course.weeks) {
      for (const day of week.days) {
        for (const task of day.tasks) {
          if (task.id === taskId) return { course, week, day, task }
        }
      }
    }
  }
  return undefined
}

export function isUnitCourse(course: Course): boolean {
  return course.weeks.length > 0 && course.weeks.every((week) => week.label !== undefined && week.days.length === 1)
}

export function courseProgress(course: Course, state: ProgressState): CourseProgress {
  const weeks: WeekProgress[] = course.weeks.map((week) => ({
    index: week.index,
    ...(week.label === undefined ? {} : { label: week.label }),
    title: week.title,
    progress: scopeProgress(week.days, state),
  }))

  const days = courseDays(course)
  const overall = scopeProgress(days, state)

  let lessonsDone = 0
  let nextDay: Day | null = null
  for (const day of days) {
    if (isDayComplete(day, state)) {
      lessonsDone += 1
    } else if (nextDay === null) {
      nextDay = day
    }
  }

  const openWeek = weeks.find((week) => !week.progress.complete)
  const lastWeek = weeks[weeks.length - 1]
  const currentWeek = openWeek?.index ?? lastWeek?.index ?? 1

  return {
    ...overall,
    course,
    lessons: days.length,
    lessonsDone,
    weeks,
    currentWeek,
    nextDay,
  }
}

export function globalProgress(courses: readonly Course[], state: ProgressState): GlobalProgress {
  const courseProgresses = courses.map((course) => courseProgress(course, state))
  const days = courses.flatMap((course) => courseDays(course))
  const overall = scopeProgress(days, state)

  let lessonsDone = 0
  let deliverablesTotal = 0
  let deliverablesDone = 0
  let assessmentsTotal = 0
  let assessmentsDone = 0

  for (const course of courses) {
    for (const day of courseDays(course)) {
      const complete = isDayComplete(day, state)
      if (complete) lessonsDone += 1
      if (day.deliverable) {
        deliverablesTotal += 1
        if (complete) deliverablesDone += 1
      }
    }
    for (const item of course.assessment?.items ?? []) {
      assessmentsTotal += 1
      if (state.assessmentChecks[item.id] === true) assessmentsDone += 1
    }
  }

  const weeks = courseProgresses.reduce((sum, course) => sum + course.weeks.length, 0)
  const weeksDone = courseProgresses.reduce(
    (sum, course) => sum + course.weeks.filter((week) => week.progress.complete).length,
    0,
  )

  return {
    ...overall,
    courses: courseProgresses,
    lessons: days.length,
    lessonsDone,
    days: days.length,
    daysDone: lessonsDone,
    weeks,
    weeksDone,
    deliverablesTotal,
    deliverablesDone,
    assessmentsTotal,
    assessmentsDone,
  }
}

/**
 * Active course: the chosen one while it still has open tasks, otherwise the
 * first course with open tasks, otherwise the chosen/first course.
 */
export function resolveActiveCourse(courses: readonly Course[], state: ProgressState): Course {
  const fallback = courses[0]
  if (!fallback) throw new Error('Flatzi needs at least one registered course.')
  const chosen = state.activeCourseId ? courses.find((course) => course.id === state.activeCourseId) : undefined
  if (chosen && !courseProgress(chosen, state).complete) return chosen
  const open = courses.find((course) => !courseProgress(course, state).complete)
  return open ?? chosen ?? fallback
}

/** Next incomplete lesson, preferring the given course and falling back to the rest. */
export function nextLesson(
  courses: readonly Course[],
  state: ProgressState,
  preferredCourseId?: string | null,
): DayLocation | null {
  const preferred = preferredCourseId ? courses.find((course) => course.id === preferredCourseId) : undefined
  const ordered = preferred ? [preferred, ...courses.filter((course) => course.id !== preferred.id)] : courses
  for (const course of ordered) {
    const nextDay = courseProgress(course, state).nextDay
    if (!nextDay) continue
    const week = course.weeks.find((candidate) => candidate.days.some((day) => day.id === nextDay.id))
    if (week) return { course, week, day: nextDay }
  }
  return null
}

export function minutesByDate(courses: readonly Course[], state: ProgressState): Record<ISODate, number> {
  const totals: Record<ISODate, number> = {}
  for (const course of courses) {
    for (const day of courseDays(course)) {
      for (const task of day.tasks) {
        const date = state.completedTasks[task.id]
        if (typeof date === 'string' && date.length > 0) {
          totals[date] = (totals[date] ?? 0) + task.minutes
        }
      }
    }
  }
  return totals
}

export function heatLevel(minutes: number): HeatLevel {
  if (minutes <= 0) return 0
  if (minutes < 25) return 1
  if (minutes < 45) return 2
  if (minutes < 60) return 3
  return 4
}

/** Daily minutes for the last `weekCount` Monday-to-Sunday columns, ending with today's week. */
export function heatmapData(
  courses: readonly Course[],
  state: ProgressState,
  today: ISODate = todayISO(),
  weekCount = 18,
): HeatmapData {
  const totals = minutesByDate(courses, state)
  const weeks: HeatCell[][] = []
  const months: { column: number; label: string }[] = []
  const firstWeekStart = addDays(startOfWeek(today), -(weekCount - 1) * 7)
  let previousMonth = -1
  let totalMinutes = 0
  let activeDays = 0

  for (let column = 0; column < weekCount; column += 1) {
    const weekStart = addDays(firstWeekStart, column * 7)
    const monday = parseISODate(weekStart)
    if (monday.getMonth() !== previousMonth) {
      months.push({ column, label: formatMonthShort(monday) })
      previousMonth = monday.getMonth()
    }
    const cells: HeatCell[] = []
    for (let offset = 0; offset < 7; offset += 1) {
      const date = addDays(weekStart, offset)
      const isFuture = date > today
      const minutes = isFuture ? 0 : (totals[date] ?? 0)
      cells.push({
        date,
        minutes,
        level: isFuture ? 0 : heatLevel(minutes),
        isFuture,
        isToday: date === today,
      })
      totalMinutes += minutes
      if (minutes > 0) activeDays += 1
    }
    weeks.push(cells)
  }

  return { weeks, months, totalMinutes, activeDays }
}

export function streakInfo(state: ProgressState, today: ISODate = todayISO()): StreakInfo {
  const active = new Set<string>()
  for (const date of Object.values(state.completedTasks)) {
    if (typeof date === 'string' && date.length > 0) active.add(date)
  }
  const sorted = [...active].sort()

  let best = 0
  let run = 0
  let previous: string | null = null
  for (const date of sorted) {
    if (previous !== null && diffDays(previous, date) === 1) {
      run += 1
    } else {
      run = 1
    }
    if (run > best) best = run
    previous = date
  }

  let current = 0
  let cursor = active.has(today) ? today : addDays(today, -1)
  if (!active.has(cursor)) cursor = ''
  while (cursor && active.has(cursor)) {
    current += 1
    cursor = addDays(cursor, -1)
  }

  const lastActive = sorted[sorted.length - 1] ?? null
  return { current, best, lastActive, activeToday: active.has(today) }
}

export function assessmentProgress(course: Course, state: ProgressState): AssessmentProgress | null {
  if (!course.assessment) return null
  const total = course.assessment.items.length
  let done = 0
  for (const item of course.assessment.items) {
    if (state.assessmentChecks[item.id] === true) done += 1
  }
  return { done, total, ratio: total > 0 ? done / total : 0, complete: total > 0 && done === total }
}

export function deliverableEntry(state: ProgressState, dayId: string): DeliverableEntry {
  return state.deliverables[dayId] ?? EMPTY_DELIVERABLE
}

export function deliverableRows(courses: readonly Course[], state: ProgressState): DeliverableRow[] {
  const rows: DeliverableRow[] = []
  for (const course of courses) {
    for (const week of course.weeks) {
      for (const day of week.days) {
        if (!day.deliverable) continue
        const complete = isDayComplete(day, state)
        rows.push({
          day,
          course,
          week,
          completed: complete,
          completedAt: complete
            ? latestDate(
                day.tasks
                  .filter((task) => task.optional !== true)
                  .map((task) => state.completedTasks[task.id] ?? ''),
              )
            : null,
          entry: deliverableEntry(state, day.id),
        })
      }
    }
  }
  return rows
}
