import { Info, Sparkles, X } from 'lucide-react'
import { useProgress } from '../state/progress-context'

export function ToastViewport() {
  const { toast, dismissToast } = useProgress()
  const Icon = toast?.tone === 'badge' ? Sparkles : Info

  return (
    <div className="toast-region" role="status" aria-live="polite" aria-atomic="true">
      {toast && (
        <div key={toast.id} className="toast">
          <Icon className="toast__icon" size={18} aria-hidden="true" />
          <div className="toast__body">
            <p className="toast__title">{toast.title}</p>
            <p className="toast__message">{toast.message}</p>
          </div>
          <button type="button" className="toast__close" onClick={dismissToast} aria-label="Dismiss notification">
            <X size={16} aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  )
}
