import { LinkChip } from '../components/LinkChip'
import { NotesField } from '../components/NotesField'
import { resourceGroups } from '../data/resources'
import { accentClass, cx } from '../lib/cx'
import { useProgress } from '../state/progress-context'

export function Resources() {
  const { state, setResourceNote } = useProgress()

  return (
    <div className="view resources">
      <header className="page-head">
        <h1>Resources</h1>
        <p>Official documentation, source videos and foundations for the twelve tracks.</p>
      </header>

      <div className="resource-list">
        {resourceGroups.map((group) => (
          <section
            key={group.id}
            className={cx('resource-group', accentClass(group.accent))}
            aria-labelledby={`resource-${group.id}`}
          >
            <div className="resource-group__head">
              <span className="dot" aria-hidden="true" />
              <h2 id={`resource-${group.id}`} className="resource-group__title">
                {group.title}
              </h2>
              <p className="resource-group__desc">{group.description}</p>
            </div>
            <ul className="resource-links">
              {group.links.map((link) => (
                <li key={`${link.url}-${link.label}`}>
                  <LinkChip link={link} />
                </li>
              ))}
            </ul>
            <NotesField
              id={`resource-note-${group.id}`}
              label="Notes for this set"
              value={state.resourceNotes[group.id] ?? ''}
              onChange={(value) => setResourceNote(group.id, value)}
              placeholder="Snippets, commands, aha moments — saved on this device."
            />
          </section>
        ))}
      </div>

    </div>
  )
}
