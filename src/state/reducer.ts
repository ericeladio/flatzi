import type { ISODate, ProgressState } from '../types'

export type Action =
  | { type: 'hydrate'; state: ProgressState }
  | { type: 'setActiveCourse'; courseId: string }
  | { type: 'toggleTask'; taskId: string; date: ISODate }
  | { type: 'setDayNote'; dayId: string; value: string }
  | { type: 'setSnippet'; dayId: string; value: string }
  | { type: 'setResourceNote'; groupId: string; value: string }
  | { type: 'toggleAssessment'; itemId: string }
  | { type: 'setDeliverable'; dayId: string; field: 'note' | 'url'; value: string; date: ISODate }
  | { type: 'unlockBadges'; badgeIds: readonly string[]; date: ISODate }
  | { type: 'setTrackerDay'; trackerId: string; day: number; max: number }
  | { type: 'resetTracker'; trackerId: string }
  | { type: 'import'; state: ProgressState }
  | { type: 'reset'; state: ProgressState }

export function progressReducer(state: ProgressState, action: Action): ProgressState {
  switch (action.type) {
    case 'hydrate':
    case 'import':
    case 'reset':
      return action.state

    case 'setActiveCourse':
      if (state.activeCourseId === action.courseId) return state
      return { ...state, activeCourseId: action.courseId }

    case 'toggleTask': {
      const completedTasks = { ...state.completedTasks }
      if (Object.hasOwn(completedTasks, action.taskId)) {
        delete completedTasks[action.taskId]
        return { ...state, completedTasks }
      }
      completedTasks[action.taskId] = action.date
      return {
        ...state,
        completedTasks,
        startedAt: state.startedAt ?? action.date,
      }
    }

    case 'setDayNote':
      return { ...state, dayNotes: { ...state.dayNotes, [action.dayId]: action.value } }

    case 'setSnippet':
      return { ...state, snippets: { ...state.snippets, [action.dayId]: action.value } }

    case 'setResourceNote':
      return { ...state, resourceNotes: { ...state.resourceNotes, [action.groupId]: action.value } }

    case 'toggleAssessment': {
      const assessmentChecks = { ...state.assessmentChecks }
      if (assessmentChecks[action.itemId] === true) delete assessmentChecks[action.itemId]
      else assessmentChecks[action.itemId] = true
      return { ...state, assessmentChecks }
    }

    case 'setDeliverable': {
      const previous = state.deliverables[action.dayId] ?? { note: '', url: '', updatedAt: null }
      const updated = { ...previous, [action.field]: action.value, updatedAt: action.date }
      return {
        ...state,
        deliverables: { ...state.deliverables, [action.dayId]: updated },
      }
    }

    case 'unlockBadges': {
      const missing = action.badgeIds.filter((id) => !(id in state.badges))
      if (missing.length === 0) return state
      const badges = { ...state.badges }
      for (const id of missing) badges[id] = action.date
      return { ...state, badges }
    }

    case 'setTrackerDay': {
      const day = Number.isFinite(action.day)
        ? Math.min(action.max, Math.max(0, Math.trunc(action.day)))
        : 0
      return { ...state, trackerDays: { ...state.trackerDays, [action.trackerId]: day } }
    }

    case 'resetTracker': {
      const trackerDays = { ...state.trackerDays }
      delete trackerDays[action.trackerId]
      return { ...state, trackerDays }
    }
  }
}
