import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight, ChevronDown } from 'lucide-react'
import { DayCard } from '../components/DayCard'
import { ButtonLink, Pill, ProgressRing, SectionHeading } from '../components/ui'
import { findCourse } from '../data/courses'
import { accentClass, cx } from '../lib/cx'
import { formatDuration, formatPercent } from '../lib/format'
import { courseProgress, isDayComplete, isUnitCourse, resolveActiveCourse, scopeProgress } from '../lib/progress'
import { courseHash } from '../lib/router'
import { useProgress } from '../state/progress-context'
import type { Course as CourseData, Day, Week } from '../types'

function findDayInCourse(course: CourseData, dayId: string | undefined): { week: Week; day: Day } | undefined {
  if (!dayId) return undefined
  for (const week of course.weeks) {
    const day = week.days.find((item) => item.id === dayId)
    if (day) return { week, day }
  }
  return undefined
}

function prefersReducedMotion(): boolean {
  return typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

interface CourseProps {
  courseId: string
  dayId?: string
}

export function Course({ courseId, dayId }: CourseProps) {
  const { state, courses, setActiveCourse } = useProgress()
  const course = findCourse(courseId) ?? resolveActiveCourse(courses, state)
  const progress = courseProgress(course, state)
  const firstDay = course.weeks[0]?.days[0]
  const unitMode = isUnitCourse(course)
  const itemWord = unitMode ? 'unit' : 'lesson'
  const located = findDayInCourse(course, dayId)

  const [openWeekIndex, setOpenWeekIndex] = useState<number | null>(
    () => located?.week.index ?? progress.currentWeek,
  )
  const [openDayId, setOpenDayId] = useState<string | null>(
    () => located?.day.id ?? progress.nextDay?.id ?? null,
  )

  // Viewing a course makes it the one Today and the streak link point at.
  useEffect(() => {
    setActiveCourse(course.id)
  }, [course.id, setActiveCourse])

  // A deep link to a lesson opens its week and scrolls it into view.
  useEffect(() => {
    if (!dayId) return
    const target = findDayInCourse(course, dayId)
    if (!target) return
    const frame = window.requestAnimationFrame(() => {
      document
        .getElementById(target.day.id)
        ?.scrollIntoView({ block: 'start', behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
    })
    return () => window.cancelAnimationFrame(frame)
  }, [course, dayId])

  const toggleWeek = (week: Week) => {
    if (openWeekIndex === week.index) {
      setOpenWeekIndex(null)
      return
    }
    setOpenWeekIndex(week.index)
    if (week.days.some((day) => day.id === openDayId)) return
    const nextDay = week.days.find((day) => !isDayComplete(day, state))
    setOpenDayId(nextDay?.id ?? null)
  }

  const toggleDay = (id: string) => {
    setOpenDayId((current) => (current === id ? null : id))
  }

  const planNote = progress.complete
    ? `All ${unitMode ? 'units are' : 'weeks are'} complete. Open any ${unitMode ? 'unit' : 'week'} to revisit a ${itemWord}.`
    : `The current ${unitMode ? 'unit' : 'week'} starts open. Open one ${unitMode ? 'unit' : 'week'} at a time.`

  return (
    <div className="view course">
      <a className="course-back" href="#/courses">
        <ArrowLeft size={16} aria-hidden="true" />
        Today
      </a>

      <header className={cx('course-hero', accentClass(course.accent))}>
        <div className="course-hero__copy">
          <div className="course-hero__meta">
            <Pill tone="accent">
              {progress.complete ? 'Course complete' : progress.done === 0 ? 'Ready to start' : 'In progress'}
            </Pill>
            <span className="course-hero__provider">
              {course.provider} · {course.level} · {progress.lessons} {progress.lessons === 1 ? itemWord : `${itemWord}s`} ·{' '}
              {formatDuration(course.estimate.minutes)} estimate
            </span>
          </div>
          <h1 className="course-hero__title">{course.title}</h1>
          <p className="course-hero__summary">{course.summary}</p>
          <div className="course-hero__actions">
            {progress.nextDay ? (
              <ButtonLink href={courseHash(course.id, progress.nextDay.id)} variant="primary">
                {progress.done === 0 ? `Start ${itemWord} 1` : `Continue with ${itemWord} ${progress.nextDay.lessonIndex}`}
                <ArrowRight size={16} aria-hidden="true" />
              </ButtonLink>
            ) : (
              <ButtonLink href={courseHash(course.id, firstDay?.id)} variant="primary">
                Review the {itemWord}s
                <ArrowRight size={16} aria-hidden="true" />
              </ButtonLink>
            )}
            <ButtonLink href={course.sourceUrl} variant="ghost" external>
              Official source
            </ButtonLink>
          </div>
        </div>
        <div className="course-hero__ring">
          <ProgressRing
            value={progress.ratio}
            accent={course.accent}
            size="lg"
            caption="tasks done"
            label={`${course.title}: ${formatPercent(progress.ratio)} of tasks complete`}
          />
          <p className="course-hero__ring-note">
            {progress.done} of {progress.total} tasks · {formatDuration(progress.minutesDone)} studied
          </p>
        </div>
      </header>

      <section className="section" aria-labelledby="content-title">
        <SectionHeading
          id="content-title"
          title={unitMode ? 'Course units' : 'Course plan'}
          description={planNote}
        />
        <div className="week-list">
          {course.weeks.map((week) => {
            const weekProgress = scopeProgress(week.days, state)
            const isOpen = openWeekIndex === week.index
            const weekPanelId = `week-panel-${course.id}-${week.index}`
            const weekTitleId = `week-title-${course.id}-${week.index}`
            return (
              <section
                key={week.index}
                className={cx(
                  'week',
                  accentClass(course.accent),
                  isOpen && 'is-open',
                  weekProgress.complete && 'is-complete',
                )}
                aria-labelledby={weekTitleId}
              >
                <h3 className="week__heading">
                  <button
                    type="button"
                    className="week__toggle"
                    aria-expanded={isOpen}
                    aria-controls={weekPanelId}
                    onClick={() => toggleWeek(week)}
                  >
                    <span className="week__index" aria-hidden="true">
                      {week.label ?? `W${week.index}`}
                    </span>
                    <span id={weekTitleId} className="week__title">
                      {week.title}
                    </span>
                    <span className="week__progress">
                      <span className="week__meta">
                        {weekProgress.done}/{weekProgress.total} tasks
                        {weekProgress.complete ? ' · Complete' : ''}
                      </span>
                      <span className="week__meter" aria-hidden="true">
                        <span
                          className="week__meter-fill"
                          style={{ width: `${Math.round(weekProgress.ratio * 100)}%` }}
                        />
                      </span>
                    </span>
                    <ChevronDown className="week__chevron" size={20} aria-hidden="true" />
                  </button>
                </h3>
                <div id={weekPanelId} className="week__panel" hidden={!isOpen}>
                  <p className="week__goal">{week.goal}</p>
                  <div className="week__days">
                    {week.days.map((day) => (
                      <DayCard
                        key={day.id}
                        day={day}
                        open={openDayId === day.id}
                        onToggle={toggleDay}
                        bare={unitMode}
                      />
                    ))}
                  </div>
                </div>
              </section>
            )
          })}
        </div>
      </section>
    </div>
  )
}
