import { useState } from 'react'
import { Check, Minus, Plus, RotateCcw } from 'lucide-react'
import { trackers } from '../data/trackers'
import { accentClass, cx } from '../lib/cx'
import { useProgress } from '../state/progress-context'
import type { Tracker } from '../types'
import { ConfirmDialog } from './ConfirmDialog'
import { Button, ProgressBar, SectionHeading } from './ui'

export function Trackers() {
  const { state, setTrackerDay, resetTracker } = useProgress()
  const [resetTarget, setResetTarget] = useState<Tracker | null>(null)

  const resetDay = resetTarget
    ? Math.min(resetTarget.totalDays, Math.max(0, state.trackerDays[resetTarget.id] ?? 0))
    : 0

  return (
    <section className="section" aria-labelledby="trackers-title">
      <SectionHeading id="trackers-title" title="Trackers" />
      <div className="tracker-list">
        {trackers.map((tracker) => {
          const day = Math.min(tracker.totalDays, Math.max(0, state.trackerDays[tracker.id] ?? 0))
          const complete = day >= tracker.totalDays
          return (
            <article
              key={tracker.id}
              className={cx('tracker-card', accentClass(tracker.accent), complete && 'is-complete')}
            >
              <div className="tracker-card__head">
                <div className="tracker-card__copy">
                  <p className="tracker-card__eyebrow">
                    {tracker.totalDays}-day tracker
                    {complete && (
                      <span className="tracker-card__done">
                        <Check size={13} aria-hidden="true" /> Complete
                      </span>
                    )}
                  </p>
                  <h3 className="tracker-card__title">{tracker.title}</h3>
                  <p className="tracker-card__desc">{tracker.description}</p>
                </div>
                <p
                  className="tracker-card__counter"
                  aria-label={`${tracker.title}: day ${day} of ${tracker.totalDays}`}
                  aria-live="polite"
                >
                  <span className="tracker-card__day">{day}</span>
                  <span className="tracker-card__of">/ {tracker.totalDays} days</span>
                </p>
              </div>
              <ProgressBar
                value={day / tracker.totalDays}
                accent={tracker.accent}
                label={`${tracker.title}: day ${day} of ${tracker.totalDays}`}
              />
              <div className="tracker-card__actions">
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => setTrackerDay(tracker.id, day + 1)}
                  disabled={complete}
                >
                  <Plus size={16} aria-hidden="true" />
                  {complete ? 'Tracker complete' : `Mark day ${day + 1}`}
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => setTrackerDay(tracker.id, day - 1)}
                  disabled={day === 0}
                >
                  <Minus size={16} aria-hidden="true" />
                  Undo day
                </Button>
                {day > 0 && (
                  <Button variant="ghost" size="sm" onClick={() => setResetTarget(tracker)}>
                    <RotateCcw size={15} aria-hidden="true" />
                    Reset
                  </Button>
                )}
              </div>
            </article>
          )
        })}
      </div>

      <ConfirmDialog
        open={resetTarget !== null}
        title="Reset tracker?"
        message={
          resetTarget
            ? `This clears ${resetTarget.title} back to day 0. Your course progress stays untouched.`
            : ''
        }
        meta={resetTarget ? `${resetDay} of ${resetTarget.totalDays} days recorded` : undefined}
        confirmLabel="Reset tracker"
        onConfirm={() => {
          if (resetTarget) resetTracker(resetTarget.id)
          setResetTarget(null)
        }}
        onCancel={() => setResetTarget(null)}
      />
    </section>
  )
}
