import { useEffect } from 'react'
import { Trash2 } from 'lucide-react'

export default function DeleteProject({
  open,
  project,
  onClose,
  onConfirm,
  saving = false,
  error = '',
}) {
  useEffect(() => {
    if (!open) return

    const handleEscape = (event) => {
      if (event.key === 'Escape' && !saving) onClose()
    }

    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [open, onClose, saving])

  if (!open || !project) return null

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center px-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="delete-project-title"
    >
      <button
        type="button"
        className="absolute inset-0 cursor-default bg-slate-950/25"
        aria-label="Close delete confirmation"
        disabled={saving}
        onClick={saving ? undefined : onClose}
      />

      <div className="relative w-full max-w-[520px] rounded-2xl border border-slate-100 bg-white px-7 pb-7 pt-8 text-center shadow-[0_18px_44px_rgba(15,23,42,0.25)]">
        <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-red-100">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-red-700 text-white">
            <Trash2 size={38} strokeWidth={1.8} />
          </div>
        </div>

        <h2
          id="delete-project-title"
          className="mt-5 text-2xl font-semibold text-slate-900"
        >
          Delete this item?
        </h2>
        <p className="mx-auto mt-3 max-w-md text-base leading-7 text-slate-600">
          The item will be removed from this workspace. Related activity may no longer be available.
        </p>

        {error && <p role="alert" className="mt-4 text-sm text-red-600">{error}</p>}

        <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <button
            type="button"
            onClick={onClose}
            disabled={saving}
            className="h-12 rounded-xl border border-slate-200 bg-white text-base font-medium text-slate-700 shadow-[0_4px_10px_rgba(15,23,42,0.10)] transition-colors hover:bg-slate-50"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => onConfirm(project)}
            disabled={saving}
            className="h-12 rounded-xl bg-red-700 text-base font-medium text-white shadow-[0_6px_14px_rgba(185,28,28,0.22)] transition-colors hover:bg-red-800 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {saving ? 'Deleting...' : 'Delete'}
          </button>
        </div>
      </div>
    </div>
  )
}