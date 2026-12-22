import { useEffect, useId, useRef } from 'react'
import { ArrowRight, PartyPopper, X } from 'lucide-react'
import { trapDialogFocus } from '../lib/focus'
import type { Celebration } from '../types'

interface CelebrationDialogProps {
  celebration: Celebration | null
  onDismiss: () => void
}

export function CelebrationDialog({ celebration, onDismiss }: CelebrationDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  const messageId = useId()
  const metaId = useId()
  const open = celebration !== null

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open) {
      if (!dialog.open) dialog.showModal()
      dialog.querySelector<HTMLElement>('[data-autofocus]')?.focus()
    } else if (dialog.open) {
      dialog.close()
    }
  }, [open])

  return (
    <dialog
      ref={dialogRef}
      className="dialog"
      aria-labelledby={titleId}
      aria-describedby={celebration ? `${messageId} ${metaId}` : undefined}
      onKeyDown={trapDialogFocus}
      onCancel={(event) => {
        event.preventDefault()
        onDismiss()
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onDismiss()
      }}
    >
      <div className="dialog__panel">
        <button type="button" className="dialog__close" onClick={onDismiss} aria-label="Close dialog">
          <X size={18} aria-hidden="true" />
        </button>
        <span className="dialog__icon" aria-hidden="true">
          <PartyPopper size={24} />
        </span>
        <h2 id={titleId} className="dialog__title">
          {celebration?.title ?? 'Milestone'}
        </h2>
        {celebration && (
          <>
            <p id={messageId} className="dialog__message">
              {celebration.message}
            </p>
            <p id={metaId} className="dialog__meta">
              {celebration.meta}
            </p>
            <div className="dialog__actions">
              {celebration.ctaLabel && celebration.ctaHash ? (
                <a
                  className="btn btn--primary"
                  href={celebration.ctaHash}
                  data-autofocus
                  onClick={onDismiss}
                >
                  {celebration.ctaLabel}
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
              ) : (
                <button type="button" className="btn btn--primary" data-autofocus onClick={onDismiss}>
                  Keep going
                </button>
              )}
            </div>
          </>
        )}
      </div>
    </dialog>
  )
}
