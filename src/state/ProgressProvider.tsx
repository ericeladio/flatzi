import {
  useCallback,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import { buildBadgeStats, newlyEarnedBadges } from '../data/badges'
import { courses as defaultCourses } from '../data/courses'
import { trackers as defaultTrackers } from '../data/trackers'
import { todayISO } from '../lib/dates'
import { formatDuration } from '../lib/format'
import { globalProgress, locateTask, nextLesson, streakInfo } from '../lib/progress'
import { courseHash } from '../lib/router'
import {
  createInitialState,
  loadState,
  parseImport,
  saveState,
  serializeExport,
  STORAGE_KEY,
  type ImportResult,
} from '../lib/storage'
import type { Celebration, Course, ISODate, ProgressState, Toast } from '../types'
import { ProgressContext, type ProgressContextValue } from './progress-context'
import { progressReducer, type Action } from './reducer'

interface ProgressProviderProps {
  courses?: readonly Course[]
  children: ReactNode
}

function saveErrorReducer(_current: string | null, error: string | null): string | null {
  return error === null ? null : `Progress could not be saved to this browser: ${error}`
}

function detectCelebration(
  previous: ProgressState,
  nextState: ProgressState,
  courses: readonly Course[],
  taskId: string,
): Celebration | null {
  const location = locateTask(courses, taskId)
  if (!location) return null

  const before = globalProgress(courses, previous)
  const after = globalProgress(courses, nextState)
  const courseBefore = before.courses.find((item) => item.course.id === location.course.id)
  const courseAfter = after.courses.find((item) => item.course.id === location.course.id)
  if (!courseBefore || !courseAfter) return null

  if (!before.complete && after.complete) {
    return {
      kind: 'plan',
      title: 'Plan complete',
      message: 'Every task across all your courses is done. The whole shelf is finished.',
      meta: `${after.done} of ${after.total} tasks · ${formatDuration(after.minutesDone)} studied`,
      ctaLabel: 'Review your progress',
      ctaHash: '#/progress',
    }
  }

  if (!courseBefore.complete && courseAfter.complete) {
    const next = nextLesson(courses, nextState, location.course.id)
    const weeks = courseAfter.weeks.length
    return {
      kind: 'course',
      title: `${location.course.title} complete`,
      message: `All ${courseAfter.lessons} lessons are done — ${formatDuration(location.course.estimate.minutes)} of focused work in the bank.`,
      meta: `${courseAfter.lessons} lessons · ${weeks} ${weeks === 1 ? 'week' : 'weeks'}`,
      ...(next
        ? {
            ctaLabel: `Continue in ${next.course.title}`,
            ctaHash: courseHash(next.course.id, next.day.id),
          }
        : { ctaLabel: 'Review the course', ctaHash: courseHash(location.course.id) }),
    }
  }

  return null
}

export function ProgressProvider({ courses = defaultCourses, children }: ProgressProviderProps) {
  const [boot] = useState(() => loadState())
  const [bootNotice, setBootNotice] = useState<string | null>(boot.error ?? null)
  const [state, dispatch] = useReducer(progressReducer, boot.state)
  const [today, setToday] = useState<ISODate>(() => todayISO())
  const [celebration, setCelebration] = useState<Celebration | null>(null)
  const [toast, setToast] = useState<Toast | null>(null)
  const [saveError, dispatchSaveError] = useReducer(saveErrorReducer, null)
  const toastTimer = useRef<number | null>(null)
  const lastSaved = useRef<string | null>(null)

  const showToast = useCallback((next: Toast) => {
    setToast(next)
    if (toastTimer.current !== null) window.clearTimeout(toastTimer.current)
    toastTimer.current = window.setTimeout(() => {
      setToast(null)
      toastTimer.current = null
    }, 5000)
  }, [])

  const dismissToast = useCallback(() => {
    if (toastTimer.current !== null) {
      window.clearTimeout(toastTimer.current)
      toastTimer.current = null
    }
    setToast(null)
  }, [])

  useEffect(() => {
    return () => {
      if (toastTimer.current !== null) window.clearTimeout(toastTimer.current)
    }
  }, [])

  // Persist every change locally; skip the write when the same state came from another tab.
  useEffect(() => {
    const serialized = JSON.stringify(state)
    if (lastSaved.current === serialized) return
    const result = saveState(state)
    if (result.ok) {
      lastSaved.current = serialized
      dispatchSaveError(null)
    } else {
      dispatchSaveError(result.error)
    }
  }, [state])

  // Track the local calendar day so streaks and "today" dates roll over at midnight.
  useEffect(() => {
    const refresh = (): void => {
      const next = todayISO()
      setToday((current) => (current === next ? current : next))
    }
    const onVisibility = (): void => {
      if (document.visibilityState === 'visible') refresh()
    }
    window.addEventListener('focus', refresh)
    document.addEventListener('visibilitychange', onVisibility)
    const timer = window.setInterval(refresh, 60_000)
    return () => {
      window.removeEventListener('focus', refresh)
      document.removeEventListener('visibilitychange', onVisibility)
      window.clearInterval(timer)
    }
  }, [])

  // Keep multiple open tabs in sync.
  useEffect(() => {
    const onStorage = (event: StorageEvent): void => {
      if (event.key !== STORAGE_KEY || event.newValue === null) return
      const result = loadState()
      if (result.source !== 'local') return
      lastSaved.current = JSON.stringify(result.state)
      dispatch({ type: 'hydrate', state: result.state })
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  // Unlock badges as soon as their condition is met; unlock dates are persisted.
  useEffect(() => {
    const global = globalProgress(courses, state)
    const stats = buildBadgeStats(global, streakInfo(state, today))
    const newly = newlyEarnedBadges(stats, state.badges)
    const first = newly[0]
    if (!first) return
    dispatch({ type: 'unlockBadges', badgeIds: newly.map((badge) => badge.id), date: today })
    window.setTimeout(() => {
      if (newly.length === 1) {
        showToast({
          id: first.id,
          title: `Badge unlocked: ${first.title}`,
          message: first.description,
          tone: 'badge',
        })
      } else {
        showToast({
          id: newly.map((badge) => badge.id).join(','),
          title: `${newly.length} badges unlocked`,
          message: newly.map((badge) => badge.title).join(' · '),
          tone: 'badge',
        })
      }
    }, 0)
  }, [courses, state, today, showToast])

  const toggleTask = useCallback(
    (taskId: string) => {
      const wasDone = typeof state.completedTasks[taskId] === 'string'
      const action: Action = { type: 'toggleTask', taskId, date: today }
      const next = progressReducer(state, action)
      dispatch(action)
      if (wasDone) return
      const found = detectCelebration(state, next, courses, taskId)
      if (found) setCelebration(found)
    },
    [courses, state, today],
  )

  const setActiveCourse = useCallback((courseId: string) => {
    dispatch({ type: 'setActiveCourse', courseId })
  }, [])

  const setDayNote = useCallback(
    (dayId: string, value: string) => dispatch({ type: 'setDayNote', dayId, value }),
    [],
  )

  const setSnippet = useCallback(
    (dayId: string, value: string) => dispatch({ type: 'setSnippet', dayId, value }),
    [],
  )

  const setResourceNote = useCallback(
    (groupId: string, value: string) => dispatch({ type: 'setResourceNote', groupId, value }),
    [],
  )

  const setDeliverable = useCallback(
    (dayId: string, field: 'note' | 'url', value: string) =>
      dispatch({ type: 'setDeliverable', dayId, field, value, date: today }),
    [today],
  )

  const toggleAssessment = useCallback(
    (itemId: string) => dispatch({ type: 'toggleAssessment', itemId }),
    [],
  )

  const setTrackerDay = useCallback((trackerId: string, day: number) => {
    const tracker = defaultTrackers.find((item) => item.id === trackerId)
    if (!tracker) return
    dispatch({ type: 'setTrackerDay', trackerId, day, max: tracker.totalDays })
  }, [])

  const resetTracker = useCallback((trackerId: string) => {
    dispatch({ type: 'resetTracker', trackerId })
  }, [])

  const exportText = useCallback(() => serializeExport(state), [state])

  const importProgress = useCallback((text: string): ImportResult => {
    const parsed = parseImport(text)
    if (!parsed.ok) return parsed
    dispatch({ type: 'import', state: parsed.state })
    return parsed
  }, [])

  const resetProgress = useCallback(() => {
    dispatch({ type: 'reset', state: createInitialState() })
  }, [])

  const dismissCelebration = useCallback(() => setCelebration(null), [])
  const dismissStorageNotice = useCallback(() => {
    setBootNotice(null)
    dispatchSaveError(null)
  }, [])

  const value = useMemo<ProgressContextValue>(
    () => ({
      state,
      courses,
      today,
      dispatch,
      toggleTask,
      setActiveCourse,
      setDayNote,
      setSnippet,
      setResourceNote,
      setDeliverable,
      toggleAssessment,
      setTrackerDay,
      resetTracker,
      celebration,
      dismissCelebration,
      toast,
      dismissToast,
      storageNotice: saveError ?? bootNotice,
      dismissStorageNotice,
      exportText,
      importProgress,
      resetProgress,
    }),
    [
      state,
      courses,
      today,
      toggleTask,
      setActiveCourse,
      setDayNote,
      setSnippet,
      setResourceNote,
      setDeliverable,
      toggleAssessment,
      setTrackerDay,
      resetTracker,
      celebration,
      dismissCelebration,
      toast,
      dismissToast,
      saveError,
      bootNotice,
      dismissStorageNotice,
      exportText,
      importProgress,
      resetProgress,
    ],
  )

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>
}
