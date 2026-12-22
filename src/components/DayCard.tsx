import { useEffect, useRef, useState } from 'react'
import { Check, ChevronDown, Clock, Info, Target } from 'lucide-react'
import { cx } from '../lib/cx'
import { formatMinutes } from '../lib/format'
import { dayProgress, isTaskDone, nextLesson } from '../lib/progress'
import { courseHash } from '../lib/router'
import { useProgress } from '../state/progress-context'
import type { Day, Task } from '../types'
import { DeliverableEditor } from './DeliverableEditor'
import { LinkChip } from './LinkChip'
import { NotesField } from './NotesField'
import { Scratchpad } from './Scratchpad'
import { ButtonLink, Pill } from './ui'

interface TaskRowProps {
  task: Task
  done: boolean
  onToggle: () => void
}

function TaskRow({ task, done, onToggle }: TaskRowProps) {
  const inputId = `task-${task.id}`
  return (
    <li className={cx('task', task.optional && 'task--optional', done && 'is-done')}>
      <div className="task__main">
        <input id={inputId} className="task__input" type="checkbox" checked={done} onChange={onToggle} />
        <label className="task__label" htmlFor={inputId}>
          <span className="task__box check__box" aria-hidden="true">
            {done && <Check size={14} strokeWidth={3} />}
          </span>
          <span className="task__title">{task.title}</span>
        </label>
        <span className="task__time">
          <Clock size={13} aria-hidden="true" />
          {formatMinutes(task.minutes)}
        </span>
      </div>
      <div className="task__body">
        <p className="task__desc">{task.description}</p>
        {task.links.length > 0 && (
          <div className="task__links">
            {task.links.map((link) => (
              <LinkChip key={`${link.url}-${link.label}`} link={link} />
            ))}
          </div>
        )}
        {task.tip && (
          <p className="task__tip">
            <Info size={14} aria-hidden="true" />
            <span>{task.tip}</span>
          </p>
        )}
      </div>
    </li>
  )
}

interface DayCardProps {
  day: Day
  open: boolean
  onToggle: (dayId: string) => void
  /** Render the day as an always-open unit body with no nested header. */
  bare?: boolean
}

export function DayCard({ day, open, onToggle, bare = false }: DayCardProps) {
  const { state, courses, setDayNote, toggleTask } = useProgress()
  const progress = dayProgress(day, state)
  const bodyId = `${day.id}-body`
  const isOpen = bare || open
  const itemWord = bare ? 'Unit' : 'Lesson'
  const requiredTasks = day.tasks.filter((task) => !task.optional)
  const optionalTasks = day.tasks.filter((task) => task.optional)
  const optionalDone = optionalTasks.filter((task) => isTaskDone(state, task.id)).length
  const optionalMinutes = optionalTasks.reduce((sum, task) => sum + task.minutes, 0)
  const next = progress.complete ? nextLesson(courses, state, day.courseId) : null

  const note = state.dayNotes[day.id] ?? ''
  const snippet = day.snippet ? state.snippets[day.id] : undefined
  const entry = state.deliverables[day.id]
  const hasNote = note.trim().length > 0
  const hasSnippet = snippet !== undefined && day.snippet !== undefined && snippet !== day.snippet.starter
  const hasDeliverable = Boolean(entry && (entry.note.trim().length > 0 || entry.url.trim().length > 0))
  const hasWork = hasNote || hasSnippet || hasDeliverable
  const workAvailable = Boolean(day.notesPrompt || day.deliverable || day.snippet)
  const [workOpen, setWorkOpen] = useState(workAvailable && (progress.complete || hasWork))
  const wasComplete = useRef(progress.complete)

  useEffect(() => {
    if (progress.complete && !wasComplete.current) setWorkOpen(true)
    wasComplete.current = progress.complete
  }, [progress.complete])

  const workKinds = [
    day.notesPrompt ? 'notes' : null,
    day.deliverable ? 'deliverable' : null,
    day.snippet ? 'scratchpad' : null,
  ]
    .filter(Boolean)
    .join(' + ')
  const workMeta =
    progress.complete && day.deliverable
      ? 'Deliverable logged'
      : hasWork
        ? 'Saved on this device'
        : workKinds

  return (
    <article
      id={day.id}
      className={cx(
        'day',
        bare && 'day--unit',
        !bare && open && 'is-open',
        progress.complete && 'is-complete',
      )}
    >
      {!bare && (
      <h4 className="day__heading">
        <button
          type="button"
          className="day__toggle"
          aria-expanded={isOpen}
          aria-controls={bodyId}
          onClick={() => onToggle(day.id)}
        >
          <span className="day__mark" aria-hidden="true">
            {progress.complete ? <Check size={16} strokeWidth={3} /> : day.lessonIndex}
          </span>
          <span className="day__titles">
            <span className="day__skill">
              Lesson {day.lessonIndex} · {day.skill}
            </span>
            <span className="day__title">{day.title}</span>
          </span>
          <span className="day__meta">
            <span className="sr-only">{progress.complete ? 'Complete. ' : ''}</span>
            <span>{progress.done}/{progress.total} tasks</span>
            <span className="day__meta-time">
              <Clock size={12} aria-hidden="true" />
              {formatMinutes(progress.minutesPlanned)}
            </span>
          </span>
          <ChevronDown className="day__chevron" size={18} aria-hidden="true" />
        </button>
      </h4>
      )}
      <div id={bodyId} className="day__body" hidden={!isOpen}>
        {!bare && <p className="day__summary">{day.summary}</p>}
        <ul className="task-list" aria-label={`Required tasks for ${day.title}`}>
          {requiredTasks.map((task) => (
            <TaskRow
              key={task.id}
              task={task}
              done={isTaskDone(state, task.id)}
              onToggle={() => toggleTask(task.id)}
            />
          ))}
        </ul>

        {progress.complete && (
          <div className="lesson-done" role="status">
            <span className="lesson-done__icon" aria-hidden="true">
              <Check size={16} strokeWidth={3} />
            </span>
            <div className="lesson-done__copy">
              <p className="lesson-done__title">{itemWord} complete</p>
              <p className="lesson-done__text">
                {next
                  ? next.course.id === day.courseId
                    ? `Next: ${itemWord} ${next.day.lessonIndex} — ${next.day.title}`
                    : `Up next in ${next.course.title}: ${next.day.title}`
                  : 'Every lesson in your path is checked off.'}
              </p>
            </div>
            {next ? (
              <ButtonLink
                href={courseHash(next.course.id, next.day.id)}
                variant="primary"
                size="sm"
              >
                {next.course.id === day.courseId ? `Next ${itemWord.toLowerCase()}` : 'Next course'}
                <span className="sr-only">: {next.day.title}</span>
              </ButtonLink>
            ) : (
              <ButtonLink href="#/progress" variant="primary" size="sm">
                Review progress
              </ButtonLink>
            )}
          </div>
        )}

        {optionalTasks.length > 0 && (
          <details className="lesson-fold optional-practice">
            <summary className="lesson-fold__summary">
              <span className="lesson-fold__label">Optional practice</span>
              <span className="lesson-fold__meta">
                {optionalDone}/{optionalTasks.length} checked · {formatMinutes(optionalMinutes)} extra
              </span>
              <ChevronDown className="lesson-fold__chevron" size={18} aria-hidden="true" />
            </summary>
            <div className="lesson-fold__body">
              <p className="lesson-fold__note">
                Optional. It still counts toward study hours and never blocks lesson completion.
              </p>
              <ul className="task-list" aria-label={`Optional practice for ${day.title}`}>
                {optionalTasks.map((task) => (
                  <TaskRow
                    key={task.id}
                    task={task}
                    done={isTaskDone(state, task.id)}
                    onToggle={() => toggleTask(task.id)}
                  />
                ))}
              </ul>
            </div>
          </details>
        )}

        {workAvailable && (
          <details
            className="lesson-fold lesson-work"
            open={workOpen}
            onToggle={(event) => setWorkOpen(event.currentTarget.open)}
          >
            <summary className="lesson-fold__summary">
              <span className="lesson-fold__label">Your work</span>
              <span className="lesson-fold__meta">{workMeta}</span>
              <ChevronDown className="lesson-fold__chevron" size={18} aria-hidden="true" />
            </summary>
            <div className="lesson-fold__body lesson-work__body">
              {day.notesPrompt && (
                <NotesField
                  id={`note-${day.id}`}
                  label={day.notesPrompt}
                  value={note}
                  onChange={(value) => setDayNote(day.id, value)}
                />
              )}
              {day.deliverable && (
                <div className="deliverable">
                  <div className="deliverable__head">
                    <span className="deliverable__icon" aria-hidden="true">
                      <Target size={15} />
                    </span>
                    <h5 className="deliverable__title">Deliverable</h5>
                    <Pill
                      tone={progress.complete ? 'success' : 'neutral'}
                      className="deliverable__status"
                    >
                      {progress.complete ? 'Complete' : 'Not logged yet'}
                    </Pill>
                  </div>
                  <p className="deliverable__text">{day.deliverable}</p>
                  <DeliverableEditor dayId={day.id} />
                </div>
              )}
              {day.snippet && <Scratchpad day={day} />}
            </div>
          </details>
        )}
      </div>
    </article>
  )
}
