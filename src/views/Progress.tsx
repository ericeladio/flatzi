import { useRef, useState, type ChangeEvent } from 'react'
import {
  ArrowRight,
  BadgeCheck,
  ChevronDown,
  Clock,
  Download,
  Flame,
  ListChecks,
  RotateCcw,
  Target,
  Upload,
} from 'lucide-react'
import { AssessmentChecklist } from '../components/AssessmentChecklist'
import { BadgeCard } from '../components/BadgeCard'
import { ConfirmDialog } from '../components/ConfirmDialog'
import { Heatmap } from '../components/Heatmap'
import { Button, ButtonLink, Pill, ProgressBar, ProgressRing, SectionHeading } from '../components/ui'
import { badges } from '../data/badges'
import { accentClass, cx } from '../lib/cx'
import { formatMonthDay } from '../lib/dates'
import { formatDuration, formatPercent, pluralize } from '../lib/format'
import {
  deliverableRows,
  globalProgress,
  heatmapData,
  isUnitCourse,
  streakInfo,
} from '../lib/progress'
import { courseHash } from '../lib/router'
import { parseImport, summarizeState, type ImportSummary } from '../lib/storage'
import { useProgress } from '../state/progress-context'

interface PendingImport {
  text: string
  source: string
  summary: ImportSummary
}

interface Feedback {
  tone: 'ok' | 'error'
  text: string
}

function proofUrl(url: string): string | null {
  const trimmed = url.trim()
  return /^https?:\/\//i.test(trimmed) ? trimmed : null
}

function compactUnitLabel(label: string): string {
  const compact = label
    .replace(/^Bonus Unit /, 'B')
    .replace(/^Unit /, 'U')
    .replace(/^Module /, 'M')
    .replace(/^Section /, 'S')
    .replace(/^Week /, 'W')
    .replace(/^Part /, 'P')
  return /\d/.test(compact) ? compact : compact.slice(0, 3)
}

function summaryText(summary: ImportSummary): string {
  const parts = [
    pluralize(summary.tasksDone, 'completed task'),
    `${pluralize(summary.daysWithNotes, 'lesson')} with notes`,
    pluralize(summary.badges, 'badge'),
  ]
  const last = summary.lastActive ? ` · last active ${formatMonthDay(summary.lastActive)}` : ''
  return `Contains ${parts.join(', ')}${last}.`
}

export function Progress() {
  const { state, courses, today, exportText, importProgress, resetProgress } = useProgress()
  const overall = globalProgress(courses, state)
  const streak = streakInfo(state, today)
  const deliverables = deliverableRows(courses, state)
  const assessedCourses = courses.filter((course) => course.assessment)
  const coursesDone = overall.courses.filter((item) => item.complete).length
  const heat = heatmapData(courses, state, today)
  const earnedCount = badges.filter((badge) => typeof state.badges[badge.id] === 'string').length

  const [pendingImport, setPendingImport] = useState<PendingImport | null>(null)
  const [feedback, setFeedback] = useState<Feedback | null>(null)
  const [pasteText, setPasteText] = useState('')
  const [resetStep, setResetStep] = useState<0 | 1 | 2>(0)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const reviewImport = (text: string, source: string) => {
    const parsed = parseImport(text)
    if (!parsed.ok) {
      setFeedback({ tone: 'error', text: parsed.error })
      return
    }
    setFeedback(null)
    setPendingImport({ text, source, summary: summarizeState(parsed.state) })
  }

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return
    file.text().then(
      (text) => reviewImport(text, file.name),
      () =>
        setFeedback({
          tone: 'error',
          text: 'That file could not be read. Try again, or paste the JSON instead.',
        }),
    )
  }

  const handlePasteImport = () => {
    reviewImport(pasteText, 'pasted JSON')
  }

  const confirmImport = () => {
    if (!pendingImport) return
    const source = pendingImport.source
    const result = importProgress(pendingImport.text)
    setPendingImport(null)
    if (result.ok) {
      setPasteText('')
      setFeedback({
        tone: 'ok',
        text: `Progress restored from ${source}. Every course now reflects the imported file.`,
      })
    } else {
      setFeedback({ tone: 'error', text: result.error })
    }
  }

  const handleExport = () => {
    const text = exportText()
    const blob = new Blob([text], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    const filename = `flatzi-progress-${today}.json`
    link.href = url
    link.download = filename
    document.body.appendChild(link)
    link.click()
    link.remove()
    window.setTimeout(() => URL.revokeObjectURL(url), 1000)
    setFeedback({
      tone: 'ok',
      text: `Exported ${pluralize(overall.done, 'completed task')} to ${filename}.`,
    })
  }

  const confirmResetFinal = () => {
    resetProgress()
    setResetStep(0)
    setFeedback({ tone: 'ok', text: 'Progress reset. Every course starts fresh.' })
  }

  return (
    <div className="view progress-view">
      <header className="page-head">
        <h1>Progress</h1>
        <p>Your study record: totals, rhythm, badges, deliverables and a local backup.</p>
      </header>

      <section className="section" aria-labelledby="overview-title">
        <SectionHeading id="overview-title" title="Overview" />
        <div className="overview-panel">
          <div className="overview-ring">
            <ProgressRing
              size="xl"
              value={overall.ratio}
              caption="of all tasks"
              label={`Overall progress: ${formatPercent(overall.ratio)} of all tasks complete`}
            />
            <p className="overview-ring__note">
              {overall.done} of {overall.total} tasks
            </p>
          </div>
          <dl className="overview-stats">
            <div className="overview-stat overview-stat--wide">
              <dt>
                <Clock size={15} aria-hidden="true" /> Time studied
              </dt>
              <dd>
                <span className="overview-stat__value">{formatDuration(overall.minutesDone)}</span>
                <span className="overview-stat__sub">
                  {' '}
                  studied · {formatDuration(overall.minutesPlanned)} required
                </span>
                <ProgressBar
                  value={
                    overall.minutesPlanned > 0 ? overall.minutesRequiredDone / overall.minutesPlanned : 0
                  }
                  size="sm"
                  label={`Required study time: ${formatDuration(overall.minutesRequiredDone)} of ${formatDuration(overall.minutesPlanned)}`}
                />
              </dd>
            </div>
            <div className="overview-stat">
              <dt>
                <ListChecks size={15} aria-hidden="true" /> Sections complete
              </dt>
              <dd>
                <span className="overview-stat__value">{overall.lessonsDone}</span>
                <span className="overview-stat__sub"> of {overall.lessons}</span>
                <span className="overview-stat__hint">
                  {overall.weeksDone} of {overall.weeks} sections · {coursesDone} of {courses.length} courses
                  finished
                </span>
              </dd>
            </div>
            <div className="overview-stat">
              <dt>
                <Flame size={15} aria-hidden="true" /> Current streak
              </dt>
              <dd>
                <span className="overview-stat__value">{streak.current}</span>
                <span className="overview-stat__sub"> {streak.current === 1 ? 'day' : 'days'}</span>
                <span className="overview-stat__hint">
                  Best: {pluralize(streak.best, 'day')} ·{' '}
                  {streak.activeToday
                    ? 'studied today'
                    : streak.current > 0
                      ? 'today not logged yet'
                      : 'no active streak'}
                </span>
              </dd>
            </div>
            <div className="overview-stat">
              <dt>
                <Target size={15} aria-hidden="true" /> Deliverables
              </dt>
              <dd>
                <span className="overview-stat__value">{overall.deliverablesDone}</span>
                <span className="overview-stat__sub"> of {overall.deliverablesTotal}</span>
                <span className="overview-stat__hint">A deliverable logs when its lesson is complete.</span>
              </dd>
            </div>
            <div className="overview-stat">
              <dt>
                <BadgeCheck size={15} aria-hidden="true" /> Assessments
              </dt>
              <dd>
                <span className="overview-stat__value">{overall.assessmentsDone}</span>
                <span className="overview-stat__sub"> of {overall.assessmentsTotal}</span>
                <span className="overview-stat__hint">
                  Self-check items across {pluralize(assessedCourses.length, 'course')}.
                </span>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="section" aria-labelledby="course-progress-title">
        <SectionHeading id="course-progress-title" title="Course by course" />
        <div className="progress-courses">
          {overall.courses.map((cp) => {
            const course = cp.course
            const unitMode = isUnitCourse(course)
            const itemWord = unitMode ? 'units' : 'lessons'
            return (
              <article
                key={course.id}
                className={cx('course-progress', accentClass(course.accent), cp.complete && 'is-complete')}
              >
                <div className="course-progress__head">
                  <ProgressRing
                    value={cp.ratio}
                    accent={course.accent}
                    size="md"
                    caption="tasks done"
                    label={`${course.title}: ${formatPercent(cp.ratio)} complete`}
                  />
                  <div className="course-progress__copy">
                    <h3 className="course-progress__title">{course.title}</h3>
                    <p className="course-progress__meta">
                      {cp.lessonsDone} of {cp.lessons} {itemWord} · {cp.done} of {cp.total} tasks
                    </p>
                    <p className="course-progress__time">
                      {formatDuration(cp.minutesDone)} studied · {formatDuration(cp.minutesPlanned)} required
                    </p>
                  </div>
                </div>
                <div
                  className="week-bars"
                  role="list"
                  aria-label={`${unitMode ? 'Unit-by-unit' : 'Week-by-week'} completion for ${course.title}`}
                >
                  {cp.weeks.map((week) => {
                    const sectionLabel = unitMode
                      ? (week.label ?? `Unit ${week.index}`)
                      : `Week ${week.index}`
                    return (
                    <div key={week.index} className="week-bar" role="listitem">
                      <span
                        className="week-bar__track"
                        role="img"
                        aria-label={`${sectionLabel}, ${week.title}: ${week.progress.done} of ${week.progress.total} tasks done`}
                        title={`${sectionLabel} · ${week.title}: ${formatPercent(week.progress.ratio)}`}
                      >
                        <span
                          className="week-bar__fill"
                          style={{
                            height: `${
                              week.progress.ratio > 0 ? Math.max(6, Math.round(week.progress.ratio * 100)) : 0
                            }%`,
                          }}
                        />
                      </span>
                      <span className="week-bar__label" aria-hidden="true">
                        {unitMode
                          ? compactUnitLabel(week.label ?? `Unit ${week.index}`)
                          : `W${week.index}`}
                      </span>
                    </div>
                    )
                  })}
                </div>
                <div className="course-progress__foot">
                  <p className="course-progress__next">
                    {cp.nextDay
                      ? unitMode
                        ? `Next: ${cp.weeks[cp.nextDay.weekIndex - 1]?.label ?? `Unit ${cp.nextDay.weekIndex}`} — ${cp.nextDay.title}`
                        : `Next: Lesson ${cp.nextDay.lessonIndex} — ${cp.nextDay.title}`
                      : `Every ${unitMode ? 'unit' : 'lesson'} in this course is complete.`}
                  </p>
                  <ButtonLink
                    href={courseHash(course.id, cp.complete ? undefined : cp.nextDay?.id)}
                    variant={cp.complete ? 'secondary' : 'primary'}
                    size="sm"
                  >
                    {cp.complete ? 'Review course' : cp.done > 0 ? 'Continue' : 'Start'}
                    <ArrowRight size={15} aria-hidden="true" />
                  </ButtonLink>
                </div>
              </article>
            )
          })}
        </div>
      </section>

      <section className="section" aria-labelledby="rhythm-title">
        <SectionHeading id="rhythm-title" title="Study rhythm" />
        <div className="panel rhythm-panel">
          <Heatmap data={heat} />
        </div>
      </section>

      <details className="fold">
        <summary className="fold__summary">
          <span className="fold__title">Badges</span>
          <span className="fold__meta">
            {earnedCount} of {badges.length} unlocked
          </span>
          <ChevronDown className="fold__chevron" size={20} aria-hidden="true" />
        </summary>
        <div className="fold__body">
          <div className="badge-grid">
            {badges.map((badge) => (
              <BadgeCard key={badge.id} badge={badge} earnedAt={state.badges[badge.id]} />
            ))}
          </div>
        </div>
      </details>

      <details className="fold">
        <summary className="fold__summary">
          <span className="fold__title">Deliverables</span>
          <span className="fold__meta">
            {overall.deliverablesDone} of {overall.deliverablesTotal} logged
          </span>
          <ChevronDown className="fold__chevron" size={20} aria-hidden="true" />
        </summary>
        <div className="fold__body">
          <p className="fold__intro">
            Read-only index. Add notes or links from the lesson.
          </p>
          <div className="deliverables">
          {deliverables.map((row) => {
            const link = proofUrl(row.entry.url)
            return (
              <article
                key={row.day.id}
                className={cx(
                  'deliverable-row',
                  accentClass(row.course.accent),
                  row.completed && 'is-complete',
                )}
              >
                <div className="deliverable-row__summary">
                  <span className="deliverable-row__main">
                    <span className="deliverable-row__meta">
                      <span className="dot" aria-hidden="true" />
                      {row.course.title} · Week {row.week.index} · Lesson {row.day.lessonIndex}
                    </span>
                    <span className="deliverable-row__title">{row.day.deliverable}</span>
                    <span className="deliverable-row__lesson">{row.day.title}</span>
                  </span>
                  <Pill tone={row.completed ? 'success' : 'neutral'}>
                    {row.completed
                      ? `Logged${row.completedAt ? ` ${formatMonthDay(row.completedAt)}` : ''}`
                      : 'Pending'}
                  </Pill>
                </div>
                {(row.entry.note || row.entry.url) && (
                  <div className="deliverable-row__proof">
                    {row.entry.note && <p>{row.entry.note}</p>}
                    {link && (
                      <a href={link} target="_blank" rel="noreferrer">
                        {row.entry.url}
                      </a>
                    )}
                  </div>
                )}
                <a className="deliverable-row__link" href={courseHash(row.course.id, row.day.id)}>
                  Open lesson
                  <ArrowRight size={14} aria-hidden="true" />
                </a>
              </article>
            )
          })}
          </div>
        </div>
      </details>

      <details className="fold">
        <summary className="fold__summary">
          <span className="fold__title">Assessments</span>
          <span className="fold__meta">
            {overall.assessmentsDone} of {overall.assessmentsTotal} ticked
          </span>
          <ChevronDown className="fold__chevron" size={20} aria-hidden="true" />
        </summary>
        <div className="fold__body">
          <p className="fold__intro">
            Private self-checks. Pi, Hello Minikube and Kubernetes Basics have no written assessment —
            their proof is the work in the course.
          </p>
          <div className="assessment-grid">
            {assessedCourses.map((course) => (
              <AssessmentChecklist key={course.id} course={course} />
            ))}
          </div>
        </div>
      </details>

      <details className="fold">
        <summary className="fold__summary">
          <span className="fold__title">Data and backup</span>
          <span className="fold__meta">Stored on this device</span>
          <ChevronDown className="fold__chevron" size={20} aria-hidden="true" />
        </summary>
        <div className="fold__body">
          <p className="fold__intro">
            No account and no server. Export a backup before clearing site data, switching browsers, or
            importing another copy.
          </p>
          <div className="data-panel">
            <div className="data-panel__grid">
              <div className="data-panel__group">
                <h3 className="data-panel__heading">Back up</h3>
                <p className="data-panel__copy">
                  Download a JSON snapshot of tasks, notes, snippets, deliverables, checklists and badges.
                </p>
                <div className="data-panel__actions">
                  <Button type="button" variant="primary" onClick={handleExport}>
                    <Download size={16} aria-hidden="true" />
                    Export progress
                  </Button>
                </div>
              </div>

              <div className="data-panel__group">
                <h3 className="data-panel__heading">Restore</h3>
                <p className="data-panel__copy">
                  Choose a Flatzi export file, or paste its JSON. You&apos;ll review a summary before
                  anything is replaced.
                </p>
                <div className="data-panel__actions">
                  <Button type="button" variant="secondary" onClick={() => fileInputRef.current?.click()}>
                    <Upload size={16} aria-hidden="true" />
                    Choose JSON file
                  </Button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".json,application/json"
                    hidden
                    onChange={handleFileChange}
                  />
                </div>
                <details className="paste-import">
                  <summary>Paste JSON instead</summary>
                  <div className="paste-import__body">
                    <label className="field-label" htmlFor="paste-import-text">
                      Exported JSON
                    </label>
                    <textarea
                      id="paste-import-text"
                      className="textarea paste-import__area"
                      rows={4}
                      spellCheck={false}
                      value={pasteText}
                      placeholder={'{"app":"flatzi","version":1,...}'}
                      onChange={(event) => setPasteText(event.target.value)}
                    />
                    <div className="data-panel__actions">
                      <Button
                        type="button"
                        variant="secondary"
                        size="sm"
                        onClick={handlePasteImport}
                        disabled={pasteText.trim().length === 0}
                      >
                        Review &amp; import
                      </Button>
                    </div>
                  </div>
                </details>
              </div>

              <div className="data-panel__group data-panel__group--danger">
                <h3 className="data-panel__heading">Start over</h3>
                <p className="data-panel__copy">
                  Erase everything saved on this device and return to a fresh plan. This asks twice and
                  cannot be undone.
                </p>
                <div className="data-panel__actions">
                  <Button type="button" variant="danger" onClick={() => setResetStep(1)}>
                    <RotateCcw size={16} aria-hidden="true" />
                    Reset progress
                  </Button>
                </div>
              </div>
            </div>
            {feedback && (
              <p
                className={cx('data-feedback', feedback.tone === 'error' && 'data-feedback--error')}
                role={feedback.tone === 'error' ? 'alert' : 'status'}
              >
                {feedback.text}
              </p>
            )}
          </div>
        </div>
      </details>

      {pendingImport && (
        <ConfirmDialog
          open
          title="Replace current progress?"
          message={`"${pendingImport.source}" will replace all progress currently saved in this browser — tasks, notes, snippets, checklists, deliverables and badges.`}
          meta={`${summaryText(pendingImport.summary)} Export a backup first if you are unsure.`}
          confirmLabel="Replace my progress"
          cancelLabel="Keep current progress"
          onConfirm={confirmImport}
          onCancel={() => setPendingImport(null)}
        />
      )}

      {resetStep === 1 && (
        <ConfirmDialog
          open
          title="Reset all progress?"
          message="This clears every task, note, snippet, deliverable, checklist tick and badge stored in this browser. Export a backup first if there is any chance you want it back."
          meta={`Currently saved: ${pluralize(overall.done, 'completed task')} · ${pluralize(overall.lessonsDone, 'section')} done · ${pluralize(Object.keys(state.badges).length, 'badge')} unlocked.`}
          confirmLabel="Yes, continue"
          cancelLabel="Keep my progress"
          onConfirm={() => setResetStep(2)}
          onCancel={() => setResetStep(0)}
        />
      )}

      {resetStep === 2 && (
        <ConfirmDialog
          open
          title="Erase everything for good?"
          message="Last check: this cannot be undone and there is no copy on a server. Every course goes back to its first section, with no tasks, notes, deliverable entries or badges."
          meta="The plan will start fresh, exactly as if Flatzi were opened for the first time."
          confirmLabel="Erase all progress"
          cancelLabel="Cancel"
          onConfirm={confirmResetFinal}
          onCancel={() => setResetStep(0)}
        />
      )}
    </div>
  )
}
