import { describe, expect, it } from 'vitest'
import { buildBadgeStats, newlyEarnedBadges } from '../data/badges'
import { courses, findCourse } from '../data/courses'
import {
  courseDays,
  courseProgress,
  dayProgress,
  deliverableEntry,
  deliverableRows,
  globalProgress,
  heatLevel,
  heatmapData,
  minutesByDate,
  nextLesson,
  resolveActiveCourse,
  scopeProgress,
  streakInfo,
  assessmentProgress,
} from '../lib/progress'
import { addDays } from '../lib/dates'
import { createInitialState } from '../lib/storage'
import { progressReducer, type Action } from '../state/reducer'
import type { Course, Day, ProgressState } from '../types'

function apply(state: ProgressState, ...actions: Action[]): ProgressState {
  return actions.reduce((next, action) => progressReducer(next, action), state)
}

function completeDay(state: ProgressState, day: Day, date: string): ProgressState {
  return apply(
    state,
    ...day.tasks
      .filter((task) => !task.optional)
      .map<Action>((task) => ({ type: 'toggleTask', taskId: task.id, date })),
  )
}

function completeCourse(state: ProgressState, course: Course, date: string): ProgressState {
  return courseDays(course).reduce((next, day) => completeDay(next, day, date), state)
}

describe('progress derived from completed tasks', () => {
  it('derives required progress and studied minutes from checked tasks', () => {
    const empty = globalProgress(courses, createInitialState())
    expect(empty.done).toBe(0)
    expect(empty.minutesPlanned).toBe(5527)
    expect(empty.minutesDone).toBe(0)
    expect(empty.lessons).toBe(32)
    expect(empty.weeks).toBe(30)
    expect(empty.deliverablesTotal).toBe(1)
    expect(empty.deliverablesDone).toBe(0)

    const hf = findCourse('hf-agents')!
    const firstDay = courseDays(hf)[0]
    const firstTask = firstDay.tasks[0]
    const oneTask = apply(createInitialState(), { type: 'toggleTask', taskId: firstTask.id, date: '2026-03-02' })
    const partial = globalProgress(courses, oneTask)
    expect(partial.done).toBe(1)
    expect(partial.minutesDone).toBe(firstTask.minutes)
    expect(partial.lessonsDone).toBe(0)
    expect(partial.weeksDone).toBe(0)

    const firstDayDone = completeDay(createInitialState(), firstDay, '2026-03-02')
    const day = dayProgress(firstDay, firstDayDone)
    expect(day.complete).toBe(true)
    expect(day.started).toBe(true)
    expect(day.minutesDone).toBe(firstDay.tasks.reduce((sum, task) => sum + task.minutes, 0))
    const afterDay = globalProgress(courses, firstDayDone)
    expect(afterDay.lessonsDone).toBe(1)
    expect(afterDay.deliverablesDone).toBe(firstDay.deliverable ? 1 : 0)

    const hfAfterDay = afterDay.courses.find((item) => item.course.id === 'hf-agents')!
    expect(hfAfterDay.lessonsDone).toBe(1)
    expect(hfAfterDay.weeks[0].progress.done).toBe(firstDay.tasks.length)
    expect(hfAfterDay.weeks[0].progress.complete).toBe(true)
    expect(hfAfterDay.weeks[1].progress.complete).toBe(false)
  })

  it('keeps unknown completed task ids out of progress but preserves them in state', () => {
    const state = apply(createInitialState(), {
      type: 'toggleTask',
      taskId: 'not-a-registered-task',
      date: '2026-03-02',
    })
    expect(state.completedTasks['not-a-registered-task']).toBe('2026-03-02')
    const overall = globalProgress(courses, state)
    expect(overall.done).toBe(0)
    expect(overall.minutesDone).toBe(0)
    expect(courseProgress(courses[0], state).done).toBe(0)
  })

  it('counts optional practice as studied time without advancing required progress', () => {
    const ts = findCourse('ts-agents')!
    const day = courseDays(ts)[0]
    const required = day.tasks.find((task) => !task.optional)!
    const optional = day.tasks.filter((task) => task.optional)
    expect(required.id).toBe('ts-agents-watch-workshop')
    expect(optional).toHaveLength(5)
    expect(optional.reduce((sum, task) => sum + task.minutes, 0)).toBe(120)

    let state = createInitialState()
    for (const task of optional) {
      state = apply(state, { type: 'toggleTask', taskId: task.id, date: '2026-03-05' })
    }

    expect(scopeProgress([day], state)).toEqual({
      done: 0,
      total: 1,
      minutesDone: 120,
      minutesRequiredDone: 0,
      minutesPlanned: 40,
      ratio: 0,
      complete: false,
    })
    expect(dayProgress(day, state)).toMatchObject({ started: false, complete: false })
    const overall = globalProgress(courses, state)
    expect(overall).toMatchObject({
      done: 0,
      lessonsDone: 0,
      weeksDone: 0,
      deliverablesDone: 0,
      minutesDone: 120,
      minutesRequiredDone: 0,
    })
    expect(overall.courses.find((item) => item.course.id === 'ts-agents')).toMatchObject({
      complete: false,
      done: 0,
      minutesDone: 120,
    })
    expect(minutesByDate(courses, state)).toEqual({ '2026-03-05': 120 })
    const map = heatmapData(courses, state, '2026-03-05')
    expect(map.totalMinutes).toBe(120)
    expect(map.activeDays).toBe(1)
    const streak = streakInfo(state, '2026-03-05')
    expect(streak).toMatchObject({ current: 1, activeToday: true })
    expect(buildBadgeStats(overall, streak)).toMatchObject({ tasksDone: 0, minutesDone: 120 })
    expect(deliverableRows(courses, state).find((row) => row.day.id === day.id)).toMatchObject({
      completed: false,
      completedAt: null,
    })

    state = apply(state, { type: 'toggleTask', taskId: required.id, date: '2026-03-02' })
    expect(scopeProgress([day], state)).toEqual({
      done: 1,
      total: 1,
      minutesDone: 160,
      minutesRequiredDone: 40,
      minutesPlanned: 40,
      ratio: 1,
      complete: true,
    })
    const completedRow = deliverableRows(courses, state).find((row) => row.day.id === day.id)!
    expect(completedRow).toMatchObject({ completed: true, completedAt: '2026-03-02' })
    const after = globalProgress(courses, state)
    expect(after).toMatchObject({
      done: 1,
      lessonsDone: 1,
      minutesDone: 160,
      minutesRequiredDone: 40,
    })
    expect(after.courses.find((item) => item.course.id === 'ts-agents')?.complete).toBe(true)
  })

  it('finishes a course, a week and the whole plan when every required task is checked', () => {
    const date = '2026-03-02'
    let state = createInitialState()
    for (const course of courses) state = completeCourse(state, course, date)

    const overall = globalProgress(courses, state)
    expect(overall.complete).toBe(true)
    expect(overall.lessonsDone).toBe(32)
    expect(overall.weeksDone).toBe(30)
    expect(overall.deliverablesDone).toBe(1)
    expect(overall.minutesDone).toBe(5527)
    expect(overall.total).toBe(160)
    for (const item of overall.courses) {
      expect(item.complete).toBe(true)
      expect(item.nextDay).toBeNull()
      expect(item.weeks.every((week) => week.progress.complete)).toBe(true)
    }
    expect(nextLesson(courses, state)).toBeNull()
    expect(deliverableRows(courses, state).every((row) => row.completed && row.completedAt === date)).toBe(true)
    const stats = buildBadgeStats(overall, streakInfo(state, date))
    expect(stats).toMatchObject({ deliverablesDone: 1, deliverablesTotal: 1 })
    expect(newlyEarnedBadges(stats, {}).map((badge) => badge.id)).toContain('deliverables-5')
  })

  it('clamps, updates and resets simple trackers independently', () => {
    let state = createInitialState()
    state = apply(state, { type: 'setTrackerDay', trackerId: 'anki', day: 3, max: 60 })
    expect(state.trackerDays).toEqual({ anki: 3 })
    state = apply(state, { type: 'setTrackerDay', trackerId: 'anki', day: 99, max: 60 })
    expect(state.trackerDays).toEqual({ anki: 60 })
    state = apply(state, { type: 'setTrackerDay', trackerId: 'anki', day: -4, max: 60 })
    expect(state.trackerDays).toEqual({ anki: 0 })
    state = apply(state, { type: 'setTrackerDay', trackerId: 'anki', day: 5, max: 60 })
    state = apply(state, { type: 'resetTracker', trackerId: 'anki' })
    expect(state.trackerDays).toEqual({})
    expect(globalProgress(courses, state).done).toBe(0)
  })

  it('selects the next lesson and resolves the active course', () => {
    const empty = createInitialState()
    expect(resolveActiveCourse(courses, empty).id).toBe('hf-agents')
    expect(nextLesson(courses, empty)?.day).toBe(courseDays(courses[0])[0])
    expect(nextLesson(courses, empty, 'hello-minikube')?.course.id).toBe('hello-minikube')

    const hello = findCourse('hello-minikube')!
    const helloDone = completeCourse(empty, hello, '2026-03-02')
    const choosingDone = { ...helloDone, activeCourseId: hello.id }
    expect(resolveActiveCourse(courses, choosingDone).id).toBe('hf-agents')
    expect(nextLesson(courses, choosingDone, hello.id)?.course.id).toBe('hf-agents')

    const allDone = courses.reduce((next, course) => completeCourse(next, course, '2026-03-02'), empty)
    expect(resolveActiveCourse(courses, { ...allDone, activeCourseId: 'k8s-basics' }).id).toBe('k8s-basics')
  })

  it('summarizes scope and assessment progress', () => {
    const day = courseDays(courses[0])[0]
    expect(scopeProgress([day], createInitialState())).toMatchObject({ done: 0, ratio: 0, complete: false })

    const hf = findCourse('hf-agents')!
    let state = createInitialState()
    for (const item of hf.assessment!.items.slice(0, 3)) {
      state = apply(state, { type: 'toggleAssessment', itemId: item.id })
    }
    expect(assessmentProgress(hf, state)).toEqual({ done: 3, total: 6, ratio: 3 / 6, complete: false })
    for (const item of hf.assessment!.items.slice(3)) {
      state = apply(state, { type: 'toggleAssessment', itemId: item.id })
    }
    expect(assessmentProgress(hf, state)).toEqual({ done: 6, total: 6, ratio: 1, complete: true })
    expect(globalProgress(courses, state).assessmentsDone).toBe(6)
    state = apply(state, { type: 'toggleAssessment', itemId: hf.assessment!.items[0].id })
    expect(assessmentProgress(hf, state)).toEqual({ done: 5, total: 6, ratio: 5 / 6, complete: false })
  })
})

describe('streak, heatmap and deliverables', () => {
  const taskId = courseDays(courses[0])[0].tasks[0].id

  it('computes current and best streaks from active calendar days', () => {
    const state: ProgressState = {
      ...createInitialState(),
      completedTasks: {
        [taskId]: '2026-03-04',
        old1: '2026-02-01',
        old2: '2026-02-02',
        old3: '2026-02-03',
        old4: '2026-02-04',
      },
    }
    const streak = streakInfo(state, '2026-03-05')
    expect(streak).toEqual({ current: 1, best: 4, lastActive: '2026-03-04', activeToday: false })
    expect(streakInfo({ ...state, completedTasks: { [taskId]: '2026-03-05' } }, '2026-03-05')).toMatchObject({
      current: 1,
      activeToday: true,
    })
    expect(streakInfo(state, '2026-03-10')).toMatchObject({ current: 0, best: 4 })
    expect(streakInfo(createInitialState(), '2026-03-05')).toEqual({
      current: 0,
      best: 0,
      lastActive: null,
      activeToday: false,
    })
  })

  it('maps completed minutes into an 18-week Monday heatmap', () => {
    const task = courseDays(courses[0])[0].tasks[0]
    const state = apply(createInitialState(), { type: 'toggleTask', taskId: task.id, date: '2026-01-15' })
    expect(minutesByDate(courses, state)).toEqual({ '2026-01-15': task.minutes })

    const map = heatmapData(courses, state, '2026-01-15', 18)
    expect(map.weeks).toHaveLength(18)
    expect(map.weeks.every((week) => week.length === 7)).toBe(true)
    const flat = map.weeks.flat()
    const today = flat.find((cell) => cell.isToday)
    expect(today?.date).toBe('2026-01-15')
    expect(today?.minutes).toBe(task.minutes)
    expect(today?.level).toBe(heatLevel(task.minutes))
    expect(map.totalMinutes).toBe(task.minutes)
    expect(map.activeDays).toBe(1)
    expect(flat.filter((cell) => cell.isFuture).every((cell) => cell.minutes === 0 && cell.level === 0)).toBe(true)
    expect(addDays(today!.date, 1) > '2026-01-15').toBe(true)
    expect(map.months[0].column).toBe(0)
    expect(map.months.length).toBeGreaterThanOrEqual(3)
  })

  it('classifies heat levels at the documented thresholds', () => {
    expect([0, 1, 24, 25, 44, 45, 59, 60].map(heatLevel)).toEqual([0, 1, 1, 2, 2, 3, 3, 4])
  })

  it('tracks deliverable completion and editable entries independently', () => {
    const day = courses.flatMap(courseDays).find((item) => item.deliverable)!
    let state: ProgressState = createInitialState()
    state = apply(state, { type: 'setDeliverable', dayId: day.id, field: 'note', value: 'Shipped the agent', date: '2026-03-01' })
    expect(deliverableEntry(state, day.id)).toEqual({
      note: 'Shipped the agent',
      url: '',
      updatedAt: '2026-03-01',
    })
    const before = deliverableRows(courses, state).find((row) => row.day.id === day.id)!
    expect(before.completed).toBe(false)
    expect(before.completedAt).toBeNull()
    expect(before.entry.note).toBe('Shipped the agent')

    state = completeDay(state, day, '2026-03-02')
    const after = deliverableRows(courses, state).find((row) => row.day.id === day.id)!
    expect(after.completed).toBe(true)
    expect(after.completedAt).toBe('2026-03-02')
    expect(after.entry.note).toBe('Shipped the agent')
  })
})

describe('progress reducer', () => {
  it('toggles tasks, keeps startedAt, and removes the date on uncheck', () => {
    const task = courseDays(courses[0])[0].tasks[0]
    let state = apply(createInitialState(), { type: 'toggleTask', taskId: task.id, date: '2026-03-02' })
    expect(state.completedTasks[task.id]).toBe('2026-03-02')
    expect(state.startedAt).toBe('2026-03-02')

    state = apply(state, { type: 'toggleTask', taskId: task.id, date: '2026-03-09' })
    expect(state.completedTasks[task.id]).toBeUndefined()
    expect(state.startedAt).toBe('2026-03-02')
  })

  it('updates notes, snippet, active course and badges without overwriting existing unlocks', () => {
    const base = createInitialState()
    let state = apply(
      base,
      { type: 'setActiveCourse', courseId: 'k8s-basics' },
      { type: 'setDayNote', dayId: 'day', value: 'note' },
      { type: 'setSnippet', dayId: 'day', value: 'snippet' },
      { type: 'setResourceNote', groupId: 'hf', value: 'resource note' },
      { type: 'unlockBadges', badgeIds: ['first-task'], date: '2026-03-01' },
      { type: 'unlockBadges', badgeIds: ['first-task', 'first-day'], date: '2026-03-02' },
    )
    expect(state.activeCourseId).toBe('k8s-basics')
    expect(state.dayNotes.day).toBe('note')
    expect(state.snippets.day).toBe('snippet')
    expect(state.resourceNotes.hf).toBe('resource note')
    expect(state.badges).toEqual({ 'first-task': '2026-03-01', 'first-day': '2026-03-02' })
    expect(progressReducer(state, { type: 'setActiveCourse', courseId: 'k8s-basics' })).toBe(state)
  })
})
