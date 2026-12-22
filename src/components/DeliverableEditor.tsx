import { formatMonthDay } from '../lib/dates'
import { deliverableEntry } from '../lib/progress'
import { useProgress } from '../state/progress-context'

export function DeliverableEditor({ dayId }: { dayId: string }) {
  const { state, setDeliverable } = useProgress()
  const entry = deliverableEntry(state, dayId)

  return (
    <div className="deliverable-editor">
      <div className="field">
        <label className="field-label" htmlFor={`deliverable-note-${dayId}`}>
          What did you build or learn?
        </label>
        <textarea
          id={`deliverable-note-${dayId}`}
          className="textarea"
          rows={3}
          value={entry.note}
          placeholder="A sentence or two you'll thank yourself for later."
          onChange={(event) => setDeliverable(dayId, 'note', event.target.value)}
        />
      </div>
      <div className="field">
        <label className="field-label" htmlFor={`deliverable-url-${dayId}`}>
          Link to your work
        </label>
        <input
          id={`deliverable-url-${dayId}`}
          className="input"
          type="url"
          inputMode="url"
          value={entry.url}
          placeholder="https://…"
          autoComplete="off"
          onChange={(event) => setDeliverable(dayId, 'url', event.target.value)}
        />
      </div>
      <p className="deliverable-editor__meta">
        {entry.updatedAt
          ? `Last saved ${formatMonthDay(entry.updatedAt)} — stored on this device.`
          : 'Saved on this device as you type. Optional, but it makes the work real.'}
      </p>
    </div>
  )
}
