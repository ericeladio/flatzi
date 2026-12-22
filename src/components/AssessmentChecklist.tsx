import { Check } from 'lucide-react'
import { accentClass } from '../lib/cx'
import { assessmentProgress } from '../lib/progress'
import { useProgress } from '../state/progress-context'
import type { Course } from '../types'
import { Pill, ProgressBar } from './ui'

export function AssessmentChecklist({ course }: { course: Course }) {
  const { state, toggleAssessment } = useProgress()
  const assessment = course.assessment
  if (!assessment) return null

  const progress = assessmentProgress(course, state)
  if (!progress) return null
  const headingId = `assessment-${course.id}`

  return (
    <article className={`assessment-card ${accentClass(course.accent)}`} aria-labelledby={headingId}>
      <div className="assessment-card__head">
        <h3 id={headingId} className="assessment-card__title">
          {assessment.title}
        </h3>
        <p className="assessment-card__intro">{assessment.intro}</p>
      </div>
      <div className="assessment-card__meta">
        <span>
          {progress.done} of {progress.total} ticked
        </span>
        <ProgressBar value={progress.ratio} size="sm" label={`${assessment.title} self-check progress`} />
        <Pill tone={progress.complete ? 'success' : 'neutral'}>{progress.complete ? 'All checked' : `${Math.round(progress.ratio * 100)}%`}</Pill>
      </div>
      <fieldset className="assessment-card__items">
        <legend className="sr-only">{assessment.title}</legend>
        {assessment.items.map((item) => {
          const checked = state.assessmentChecks[item.id] === true
          const inputId = `assessment-${item.id}`
          return (
            <label key={item.id} className="assessment-item" htmlFor={inputId}>
              <input
                id={inputId}
                className="check__input"
                type="checkbox"
                checked={checked}
                onChange={() => toggleAssessment(item.id)}
              />
              <span className="check__box" aria-hidden="true">
                {checked && <Check size={14} strokeWidth={3} />}
              </span>
              <span className="assessment-item__content">
                <span className="assessment-item__label">{item.label}</span>
                <span className="assessment-item__detail">{item.detail}</span>
              </span>
            </label>
          )
        })}
      </fieldset>
      <p className="assessment-card__pass">{assessment.passLine}</p>
    </article>
  )
}
