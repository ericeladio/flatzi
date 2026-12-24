import { createContext, useContext, type Dispatch } from 'react'
import type { ImportResult } from '../lib/storage'
import type { Celebration, Course, ISODate, ProgressState, Toast } from '../types'
import type { Action } from './reducer'

export interface ProgressContextValue {
  state: ProgressState
  courses: readonly Course[]
  today: ISODate
  dispatch: Dispatch<Action>
  toggleTask: (taskId: string) => void
  setActiveCourse: (courseId: string) => void
  setDayNote: (dayId: string, value: string) => void
  setSnippet: (dayId: string, value: string) => void
  setResourceNote: (groupId: string, value: string) => void
  setDeliverable: (dayId: string, field: 'note' | 'url', value: string) => void
  toggleAssessment: (itemId: string) => void
  setTrackerDay: (trackerId: string, day: number) => void
  resetTracker: (trackerId: string) => void
  celebration: Celebration | null
  dismissCelebration: () => void
  toast: Toast | null
  dismissToast: () => void
  storageNotice: string | null
  dismissStorageNotice: () => void
  exportText: () => string
  importProgress: (text: string) => ImportResult
  resetProgress: () => void
}

export const ProgressContext = createContext<ProgressContextValue | null>(null)

export function useProgress(): ProgressContextValue {
  const context = useContext(ProgressContext)
  if (!context) throw new Error('useProgress must be used inside a ProgressProvider.')
  return context
}
