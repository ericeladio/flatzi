import { ArrowRight, CheckCircle2, Clock, ListChecks } from 'lucide-react'
import { Trackers } from '../components/Trackers'
import { ButtonLink, ProgressBar, SectionHeading } from '../components/ui'
import { accentClass, cx } from '../lib/cx'
import { formatDuration, formatMinutes, formatPercent, pluralize } from '../lib/format'
import { globalProgress, isTaskDone, isUnitCourse, nextLesson } from '../lib/progress'
import { courseHash } from '../lib/router'
import { useProgress } from '../state/progress-context'

export function Catalog() {
  const { state, courses } = useProgress()
  const overall = globalProgress(courses, state)
  const next = nextLesson(courses, state)

  if (!next) {
    return (
      <div className="view today-view">
        <header className="page-head">
          <h1>Today</h1>
          <p>Every course is complete. Review your progress or revisit any path.</p>
        </header>

        <section className="up-next up-next--complete" aria-labelledby="all-done-title">
          <div className="up-next__copy">
            <p className="up-next__context">
              <CheckCircle2 size={15} aria-hidden="true" />
              Plan complete
            </p>
            <h2 id="all-done-title" className="up-next__title">
              Every section is checked off.
            </h2>
            <p className="up-next__summary">
              {overall.lessonsDone} sections across {pluralize(courses.length, 'course')} ·{' '}
              {formatDuration(overall.minutesDone)} studied. Deliverables and your local backup are in
              Progress.
            </p>
            <ButtonLink href="#/progress" variant="primary">
              Review your progress
              <ArrowRight size={16} aria-hidden="true" />
            </ButtonLink>
          </div>
        </section>

        <Trackers />

        <section className="section" aria-labelledby="path-title">
          <SectionHeading id="path-title" title="Your path" />
          <div className="path-list">
            {overall.courses.map((progress) => {
              const unitMode = isUnitCourse(progress.course)
              return (
              <a
                key={progress.course.id}
                className={cx('path-row', accentClass(progress.course.accent), 'is-complete')}
                href={courseHash(progress.course.id)}
              >
                <span className="path-row__dot" aria-hidden="true" />
                <span className="path-row__main">
                  <span className="path-row__title">{progress.course.title}</span>
                  <span className="path-row__next">
                    Course complete · review {unitMode ? 'units' : 'lessons'}
                  </span>
                </span>
                <span className="path-row__score">
                  <span className="path-row__count">100%</span>
                  <ProgressBar
                    value={progress.ratio}
                    size="sm"
                    label={`${progress.course.title}: 100% of tasks complete`}
                  />
                </span>
                <ArrowRight className="path-row__arrow" size={17} aria-hidden="true" />
              </a>
              )
            })}
          </div>
        </section>
      </div>
    )
  }

  const { course, week, day } = next
  const progress = overall.courses.find((item) => item.course.id === course.id)
  const unitMode = isUnitCourse(course)
  const sectionName = unitMode ? (week.label ?? `Unit ${week.index}`) : `lesson ${day.lessonIndex}`
  const pendingTasks = day.tasks.filter((task) => task.optional !== true && !isTaskDone(state, task.id))
  const pendingMinutes = pendingTasks.reduce((sum, task) => sum + task.minutes, 0)
  const actionLabel = `${progress && progress.done > 0 ? 'Continue' : 'Start'} ${sectionName}`

  return (
    <div className="view today-view">
      <header className="page-head">
        <h1>Today</h1>
        <p>One section in focus and every course on your path at a glance.</p>
      </header>

      <section className="section" aria-labelledby="up-next-title">
        <SectionHeading id="up-next-title" title="Up next" />
        <article className={cx('up-next', accentClass(course.accent))}>
          <div className="up-next__copy">
            <p className="up-next__context">
              <span className="dot" aria-hidden="true" />
              {course.title} · {unitMode ? sectionName : `Week ${week.index} · Lesson ${day.lessonIndex}`}
            </p>
            <h3 className="up-next__title">{day.title}</h3>
            <p className="up-next__summary">{day.summary}</p>
            <p className="up-next__facts">
              <span>
                <ListChecks size={15} aria-hidden="true" />
                {pluralize(pendingTasks.length, 'task')} left
              </span>
              <span>
                <Clock size={15} aria-hidden="true" />
                {formatMinutes(pendingMinutes)} left
              </span>
              {progress && progress.done > 0 && (
                <span>{formatPercent(progress.ratio)} of the course done</span>
              )}
            </p>
            <ButtonLink href={courseHash(course.id, day.id)} variant="primary">
              {actionLabel}
              <ArrowRight size={16} aria-hidden="true" />
            </ButtonLink>
          </div>
          <div className="up-next__lesson">
            <p className="up-next__lesson-label">Still to do</p>
            <ul className="up-next__tasks">
              {pendingTasks.map((task) => (
                <li key={task.id}>
                  <span className="up-next__task-mark" aria-hidden="true" />
                  <span className="up-next__task-title">{task.title}</span>
                  <span className="up-next__task-time">{formatMinutes(task.minutes)}</span>
                </li>
              ))}
            </ul>
          </div>
        </article>
      </section>

      <Trackers />

      <section className="section" aria-labelledby="path-title">
        <SectionHeading id="path-title" title="Your path" />
        <div className="path-list">
          {overall.courses.map((progress) => {
            const { course: item } = progress
            const isNext = item.id === course.id
            const nextDay = progress.nextDay
            const href = courseHash(item.id, progress.complete ? undefined : nextDay?.id)
            const unitMode = isUnitCourse(item)
            const nextWeek = nextDay ? item.weeks[nextDay.weekIndex - 1] : undefined
            const nextText = progress.complete
              ? `Course complete · review ${unitMode ? 'units' : 'lessons'}`
              : nextDay
                ? unitMode
                  ? `${nextWeek?.label ?? `Unit ${nextDay.weekIndex}`} · ${nextWeek?.title ?? nextDay.title}`
                  : `Lesson ${nextDay.lessonIndex} · ${nextDay.title}`
                : 'Open course'
            const label = `${item.title}: ${nextText}. ${progress.done} of ${progress.total} tasks complete.${isNext ? ' Up next.' : ''}`
            return (
              <a
                key={item.id}
                className={cx(
                  'path-row',
                  accentClass(item.accent),
                  isNext && 'is-next',
                  progress.complete && 'is-complete',
                )}
                href={href}
                aria-label={label}
              >
                <span className="path-row__dot" aria-hidden="true" />
                <span className="path-row__main">
                  <span className="path-row__title">
                    {item.title}
                    {isNext && <span className="path-row__flag">Up next</span>}
                  </span>
                  <span className="path-row__next">{nextText}</span>
                </span>
                <span className="path-row__score">
                  <span className="path-row__count">
                    {progress.done}/{progress.total} · {formatPercent(progress.ratio)}
                  </span>
                  <ProgressBar
                    value={progress.ratio}
                    size="sm"
                    label={`${item.title}: ${formatPercent(progress.ratio)} of tasks complete`}
                  />
                </span>
                <ArrowRight className="path-row__arrow" size={17} aria-hidden="true" />
              </a>
            )
          })}
        </div>
      </section>
    </div>
  )
}
