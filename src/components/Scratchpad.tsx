import { RotateCcw } from 'lucide-react'
import { useProgress } from '../state/progress-context'
import type { Day } from '../types'

export function Scratchpad({ day }: { day: Day }) {
  const { state, setSnippet } = useProgress()
  const snippet = day.snippet
  if (!snippet) return null

  const saved = state.snippets[day.id] ?? snippet.starter
  const edited = saved !== snippet.starter
  const inputId = `scratch-${day.id}`

  return (
    <div className="scratchpad">
      <div className="scratchpad__head">
        <label className="scratchpad__label" htmlFor={inputId}>
          <span>{snippet.title}</span>
          <span className="scratchpad__lang">{snippet.language}</span>
          {edited && <span className="scratchpad__edited">Edited</span>}
        </label>
        <button
          type="button"
          className="scratchpad__reset"
          onClick={() => setSnippet(day.id, snippet.starter)}
          disabled={!edited}
        >
          <RotateCcw size={13} aria-hidden="true" />
          Reset to starter
        </button>
      </div>
      <textarea
        id={inputId}
        className="scratchpad__code"
        value={saved}
        rows={8}
        wrap="off"
        spellCheck={false}
        autoCapitalize="off"
        autoCorrect="off"
        placeholder="Yours to break. Draft code or notes here — kept on this device."
        onChange={(event) => setSnippet(day.id, event.target.value)}
      />
    </div>
  )
}
