export type Weekday = 'mon' | 'tue' | 'wed' | 'thu' | 'fri'

/** Local calendar date as YYYY-MM-DD. */
export type ISODate = string

export type Accent = 'ocean' | 'pink' | 'cyan' | 'yellow'

export type Level = 'Beginner' | 'Intermediate' | 'Advanced'

export type LinkKind = 'docs' | 'tutorial' | 'video' | 'quiz' | 'code' | 'tool' | 'community'

export interface TaskLink {
  label: string
  url: string
  kind: LinkKind
}

export interface Task {
  id: string
  title: string
  minutes: number
  description: string
  links: TaskLink[]
  tip?: string
  optional?: boolean
}

export interface Snippet {
  language: string
  title: string
  starter: string
}

export interface Day {
  id: string
  courseId: string
  weekIndex: number
  /** 1-based position of the lesson within its course. */
  lessonIndex: number
  weekday: Weekday
  skill: string
  title: string
  summary: string
  tasks: Task[]
  deliverable?: string
  snippet?: Snippet
  notesPrompt?: string
}

export interface Week {
  index: number
  /** Short section label such as "Unit 0"; falls back to W<index> in the UI. */
  label?: string
  title: string
  theme: string
  goal: string
  days: Day[]
}

export interface AssessmentItem {
  id: string
  label: string
  detail: string
}

export interface Assessment {
  title: string
  intro: string
  passLine: string
  items: AssessmentItem[]
}

export interface CourseEstimate {
  lessons: number
  minutes: number
}

export interface Course {
  id: string
  title: string
  provider: string
  sourceUrl: string
  level: Level
  accent: Accent
  summary: string
  tags: string[]
  estimate: CourseEstimate
  weeks: Week[]
  assessment?: Assessment
}

export interface Tracker {
  id: string
  title: string
  description: string
  totalDays: number
  accent: Accent
}

export interface DeliverableEntry {
  note: string
  url: string
  updatedAt: ISODate | null
}

export interface ProgressState {
  version: 1
  startedAt: ISODate | null
  activeCourseId: string | null
  completedTasks: Record<string, ISODate>
  dayNotes: Record<string, string>
  snippets: Record<string, string>
  resourceNotes: Record<string, string>
  assessmentChecks: Record<string, boolean>
  deliverables: Record<string, DeliverableEntry>
  badges: Record<string, ISODate>
  trackerDays: Record<string, number>
}

export interface ScopeProgress {
  done: number
  total: number
  minutesDone: number
  minutesRequiredDone: number
  minutesPlanned: number
  ratio: number
  complete: boolean
}

export interface DayProgress extends ScopeProgress {
  started: boolean
}

export interface WeekProgress {
  index: number
  label?: string
  title: string
  progress: ScopeProgress
}

export interface CourseProgress extends ScopeProgress {
  course: Course
  lessons: number
  lessonsDone: number
  weeks: WeekProgress[]
  currentWeek: number
  nextDay: Day | null
}

export interface GlobalProgress extends ScopeProgress {
  courses: CourseProgress[]
  lessons: number
  lessonsDone: number
  days: number
  daysDone: number
  weeks: number
  weeksDone: number
  deliverablesTotal: number
  deliverablesDone: number
  assessmentsTotal: number
  assessmentsDone: number
}

export interface StreakInfo {
  current: number
  best: number
  lastActive: ISODate | null
  activeToday: boolean
}

export type HeatLevel = 0 | 1 | 2 | 3 | 4

export interface HeatCell {
  date: ISODate
  minutes: number
  level: HeatLevel
  isFuture: boolean
  isToday: boolean
}

export interface HeatmapData {
  weeks: HeatCell[][]
  months: { column: number; label: string }[]
  totalMinutes: number
  activeDays: number
}

export interface DeliverableRow {
  day: Day
  course: Course
  week: Week
  completed: boolean
  completedAt: ISODate | null
  entry: DeliverableEntry
}

export interface AssessmentProgress {
  done: number
  total: number
  ratio: number
  complete: boolean
}

export interface ResourceGroup {
  id: string
  title: string
  description: string
  accent: Accent
  links: TaskLink[]
}

export type BadgeTier = 'bronze' | 'silver' | 'gold'

export type BadgeIcon =
  | 'rocket'
  | 'badge'
  | 'calendar'
  | 'graduation'
  | 'layers'
  | 'trophy'
  | 'flame'
  | 'zap'
  | 'star'
  | 'timer'
  | 'clock'
  | 'brain'
  | 'target'
  | 'shield'
  | 'backpack'
  | 'sparkles'

export interface BadgeStats {
  tasksDone: number
  daysDone: number
  weeksDone: number
  coursesDone: number
  coursesTotal: number
  deliverablesDone: number
  deliverablesTotal: number
  assessmentsDone: number
  assessmentsTotal: number
  minutesDone: number
  percent: number
  streak: StreakInfo
}

export interface BadgeDef {
  id: string
  title: string
  description: string
  tier: BadgeTier
  icon: BadgeIcon
  hint: string
  earned: (stats: BadgeStats) => boolean
}

export interface Celebration {
  kind: 'day' | 'week' | 'course' | 'plan'
  title: string
  message: string
  meta: string
  ctaLabel?: string
  ctaHash?: string
}

export interface Toast {
  id: string
  title: string
  message: string
  tone: 'badge' | 'info'
}
