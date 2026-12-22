import { cx } from '../lib/cx'
import { formatFullDate } from '../lib/dates'
import { formatDuration, formatMinutes, pluralize } from '../lib/format'
import type { HeatmapData } from '../types'

const DAY_LABELS = ['Mon', '', 'Wed', '', 'Fri', '', ''] as const
const LEVELS = [0, 1, 2, 3, 4] as const

function cellTitle(date: string, minutes: number, isFuture: boolean): string {
  if (isFuture) return `${formatFullDate(date)} · upcoming`
  return `${formatFullDate(date)} · ${minutes > 0 ? formatMinutes(minutes) : 'No study logged'}`
}

export function Heatmap({ data }: { data: HeatmapData }) {
  const summary = `${formatDuration(data.totalMinutes)} studied across ${pluralize(data.activeDays, 'active day')}`
  const label = `Study activity over the last 18 weeks. ${summary}.`

  return (
    <div className="heatmap">
      <div className="heatmap__scroll">
        <div className="heatmap__inner">
          <div className="heatmap__months" aria-hidden="true">
            {data.months.map((month) => (
              <span key={`${month.column}-${month.label}`} className="heatmap__month" style={{ gridColumnStart: month.column + 1 }}>
                {month.label}
              </span>
            ))}
          </div>
          <div className="heatmap__body">
            <div className="heatmap__days" aria-hidden="true">
              {DAY_LABELS.map((day, index) => (
                <span key={index}>{day}</span>
              ))}
            </div>
            <div className="heatmap__grid" role="img" aria-label={label}>
              {data.weeks.flatMap((week) =>
                week.map((cell) => (
                  <span
                    key={cell.date}
                    className={cx('heatmap__cell', cell.isToday && 'is-today', cell.isFuture && 'is-future')}
                    data-level={cell.level}
                    title={cellTitle(cell.date, cell.minutes, cell.isFuture)}
                  />
                )),
              )}
            </div>
          </div>
        </div>
      </div>
      <div className="heatmap__legend">
        <span className="heatmap__scale" aria-hidden="true">
          Less
          {LEVELS.map((level) => (
            <span key={level} className="heatmap__swatch" data-level={level} />
          ))}
          More
        </span>
        <span className="heatmap__summary">
          {formatDuration(data.totalMinutes)} studied · {pluralize(data.activeDays, 'active day')}
        </span>
      </div>
    </div>
  )
}
