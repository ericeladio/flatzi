import type { LinkKind, Task } from '../types'

/** Sum of the estimated minutes of the given tasks. */
export function totalMinutes(tasks: readonly Task[]): number {
  return tasks.reduce((sum, task) => sum + task.minutes, 0)
}

export function formatMinutes(total: number): string {
  const safe = Math.max(0, Math.round(total))
  const hours = Math.floor(safe / 60)
  const minutes = safe % 60
  if (hours === 0) return `${minutes}m`
  if (minutes === 0) return `${hours}h`
  return `${hours}h ${minutes}m`
}

/** Hours with at most one decimal: 3 h, 7.5 h, 29 h, 39.5 h. */
export function formatHours(minutes: number): string {
  const hours = minutes / 60
  return `${Number.isInteger(hours) ? String(hours) : hours.toFixed(1).replace(/\.0$/, '')} h`
}

export function formatDuration(minutes: number): string {
  const safe = Math.max(0, Math.round(minutes))
  return safe > 0 && safe < 60 ? formatMinutes(safe) : formatHours(safe)
}

export function formatPercent(ratio: number): string {
  const clamped = Math.max(0, Math.min(1, ratio))
  const percent = Math.round(clamped * 100)
  if (clamped > 0 && percent === 0) return '<1%'
  return `${percent}%`
}

const WEEKLY_LESSONS = 5

export function estimateWeeks(lessons: number): number {
  return Math.max(1, Math.ceil(lessons / WEEKLY_LESSONS))
}

export function formatWeeks(lessons: number): string {
  const weeks = estimateWeeks(lessons)
  return weeks === 1 ? '1 week' : `${weeks} weeks`
}

export function pluralize(count: number, singular: string, plural = `${singular}s`): string {
  return `${count} ${count === 1 ? singular : plural}`
}

export function hostOf(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '')
  } catch {
    return url
  }
}

const KIND_LABELS: Record<LinkKind, string> = {
  docs: 'Docs',
  tutorial: 'Tutorial',
  video: 'Video',
  quiz: 'Quiz',
  code: 'Code',
  tool: 'Tool',
  community: 'Community',
}

export function kindLabel(kind: LinkKind): string {
  return KIND_LABELS[kind]
}

export function clampPercent(ratio: number): number {
  return Math.max(0, Math.min(100, Math.round(ratio * 1000) / 10))
}
