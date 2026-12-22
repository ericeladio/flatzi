import type { ISODate } from '../types'

const pad = (value: number): string => String(value).padStart(2, '0')

const monthDayFormat = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric' })
const monthFormat = new Intl.DateTimeFormat('en-US', { month: 'short' })
const fullDateFormat = new Intl.DateTimeFormat('en-US', {
  weekday: 'short',
  month: 'short',
  day: 'numeric',
})

const ISO_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/

/** Formats a Date using its local calendar day. */
export function toISODate(date: Date): ISODate {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

export function todayISO(): ISODate {
  return toISODate(new Date())
}

/** Parses YYYY-MM-DD as local midnight (never UTC, so day arithmetic is stable). */
export function parseISODate(iso: ISODate): Date {
  const [year = 1970, month = 1, day = 1] = iso.split('-').map(Number)
  return new Date(year, month - 1, day)
}

export function isISODate(value: unknown): value is ISODate {
  if (typeof value !== 'string' || !ISO_DATE_PATTERN.test(value)) return false
  const date = parseISODate(value)
  return !Number.isNaN(date.getTime()) && toISODate(date) === value
}

export function addDays(iso: ISODate, delta: number): ISODate {
  const date = parseISODate(iso)
  date.setDate(date.getDate() + delta)
  return toISODate(date)
}

/** Monday of the week containing `iso`. */
export function startOfWeek(iso: ISODate): ISODate {
  const date = parseISODate(iso)
  const offset = (date.getDay() + 6) % 7
  date.setDate(date.getDate() - offset)
  return toISODate(date)
}

/** Whole-day difference `to - from`. */
export function diffDays(from: ISODate, to: ISODate): number {
  return Math.round((parseISODate(to).getTime() - parseISODate(from).getTime()) / 86_400_000)
}

export function formatMonthDay(iso: ISODate): string {
  return monthDayFormat.format(parseISODate(iso))
}

export function formatMonthShort(date: Date): string {
  return monthFormat.format(date)
}

export function formatFullDate(iso: ISODate): string {
  return fullDateFormat.format(parseISODate(iso))
}

export function weekdayLabel(weekday: string): string {
  return weekday.charAt(0).toUpperCase() + weekday.slice(1)
}

/** Latest date among the given ISO dates, or null when none are valid. */
export function latestDate(dates: readonly string[]): ISODate | null {
  let latest: ISODate | null = null
  for (const date of dates) {
    if (isISODate(date) && (latest === null || date > latest)) latest = date
  }
  return latest
}
