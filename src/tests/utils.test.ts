import { describe, expect, it } from 'vitest'
import { addDays, diffDays, formatMonthDay, isISODate, latestDate, startOfWeek, toISODate } from '../lib/dates'
import {
  estimateWeeks,
  formatDuration,
  formatHours,
  formatMinutes,
  formatPercent,
  formatWeeks,
  hostOf,
  pluralize,
} from '../lib/format'
import { courseHash, parseRoute, routeHash, routeTitle } from '../lib/router'

describe('date helpers', () => {
  it('validates real calendar dates only', () => {
    expect(isISODate('2026-03-02')).toBe(true)
    expect(isISODate('2024-02-29')).toBe(true)
    expect(isISODate('2026-02-29')).toBe(false)
    expect(isISODate('2026-13-01')).toBe(false)
    expect(isISODate('2026-3-2')).toBe(false)
    expect(isISODate(20260302)).toBe(false)
  })

  it('does local calendar math without UTC drift', () => {
    expect(toISODate(new Date(2026, 2, 2))).toBe('2026-03-02')
    expect(addDays('2026-03-02', 5)).toBe('2026-03-07')
    expect(addDays('2026-03-01', -1)).toBe('2026-02-28')
    expect(diffDays('2026-03-01', '2026-03-31')).toBe(30)
    expect(startOfWeek('2026-03-02')).toBe('2026-03-02')
    expect(startOfWeek('2026-03-08')).toBe('2026-03-02')
    expect(latestDate(['bad', '2026-03-02', '2026-03-05', '2026-02-30'])).toBe('2026-03-05')
    expect(latestDate(['bad', ''])).toBeNull()
    expect(formatMonthDay('2026-03-02')).toBe('Mar 2')
  })
})

describe('format helpers', () => {
  it('formats durations, hours, percents and weeks', () => {
    expect(formatMinutes(0)).toBe('0m')
    expect(formatMinutes(45)).toBe('45m')
    expect(formatMinutes(120)).toBe('2h')
    expect(formatMinutes(135)).toBe('2h 15m')
    expect(formatHours(1740)).toBe('29 h')
    expect(formatHours(450)).toBe('7.5 h')
    expect(formatHours(180)).toBe('3 h')
    expect(formatHours(2370)).toBe('39.5 h')
    expect(formatDuration(0)).toBe('0 h')
    expect(formatDuration(15)).toBe('15m')
    expect(formatDuration(40)).toBe('40m')
    expect(formatDuration(60)).toBe('1 h')
    expect(formatDuration(70)).toBe('1.2 h')
    expect(formatPercent(0)).toBe('0%')
    expect(formatPercent(0.001)).toBe('<1%')
    expect(formatPercent(0.664)).toBe('66%')
    expect(formatPercent(2)).toBe('100%')
    expect(estimateWeeks(4)).toBe(1)
    expect(estimateWeeks(5)).toBe(1)
    expect(estimateWeeks(6)).toBe(2)
    expect(estimateWeeks(35)).toBe(7)
    expect(formatWeeks(4)).toBe('1 week')
    expect(formatWeeks(9)).toBe('2 weeks')
    expect(pluralize(1, 'task')).toBe('1 task')
    expect(pluralize(0, 'task')).toBe('0 tasks')
    expect(hostOf('https://www.huggingface.co/learn')).toBe('huggingface.co')
    expect(hostOf('not a url')).toBe('not a url')
  })
})

describe('hash router', () => {
  it('parses catalog, course and legacy routes and normalizes unknowns to the catalog', () => {
    expect(parseRoute('')).toEqual({ name: 'catalog' })
    expect(parseRoute('#/')).toEqual({ name: 'catalog' })
    expect(parseRoute('#/courses')).toEqual({ name: 'catalog' })
    expect(parseRoute('#/courses/hf-agents')).toEqual({ name: 'course', courseId: 'hf-agents' })
    expect(parseRoute('#/courses/hf-agents/hf-agents-w1-d1')).toEqual({
      name: 'course',
      courseId: 'hf-agents',
      dayId: 'hf-agents-w1-d1',
    })
    expect(parseRoute('#/courses/hf-agents?x=1')).toEqual({ name: 'course', courseId: 'hf-agents' })
    expect(parseRoute('#/dashboard')).toEqual({ name: 'catalog' })
    expect(parseRoute('#/plan')).toEqual({ name: 'catalog' })
    expect(parseRoute('#/plan/hf-agents')).toEqual({ name: 'course', courseId: 'hf-agents' })
    expect(parseRoute('#/plan/hf-agents/hf-agents-w1-d1')).toEqual({
      name: 'course',
      courseId: 'hf-agents',
      dayId: 'hf-agents-w1-d1',
    })
    expect(parseRoute('#/plan/hf-agents?x=1')).toEqual({ name: 'course', courseId: 'hf-agents' })
    expect(parseRoute('#/progress')).toEqual({ name: 'progress' })
    expect(parseRoute('#/resources')).toEqual({ name: 'resources' })
    expect(parseRoute('#/nope')).toEqual({ name: 'catalog' })
    expect(parseRoute('#/courses/<script>')).toEqual({ name: 'catalog' })
    expect(parseRoute('#/plan/<script>')).toEqual({ name: 'catalog' })
  })

  it('builds hashes and titles', () => {
    expect(courseHash('hello-minikube', 'day')).toBe('#/courses/hello-minikube/day')
    expect(courseHash('hf-agents')).toBe('#/courses/hf-agents')
    expect(courseHash()).toBe('#/courses')
    expect(routeHash({ name: 'catalog' })).toBe('#/courses')
    expect(routeHash({ name: 'course', courseId: 'hf-agents' })).toBe('#/courses/hf-agents')
    expect(routeHash({ name: 'progress' })).toBe('#/progress')
    expect(routeTitle({ name: 'catalog' })).toBe('Today')
    expect(routeTitle({ name: 'catalog' }, 'Ignored')).toBe('Today')
    expect(routeTitle({ name: 'course', courseId: 'hf-agents' }, 'HF AI Agents')).toBe('HF AI Agents')
    expect(routeTitle({ name: 'course', courseId: 'hf-agents' })).toBe('Course')
    expect(routeTitle({ name: 'resources' })).toBe('Resources')
  })
})
