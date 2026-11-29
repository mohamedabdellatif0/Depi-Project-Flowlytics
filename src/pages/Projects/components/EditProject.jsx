import { useEffect, useState } from 'react'
import { ChevronDown } from 'lucide-react'

const STATUS_OPTIONS = ['On Track', 'In Progress', 'On Hold', 'In Review', 'Completed']

export default function EditProject({ open, project, onClose, onSave }) {
  const [description, setDescription] = useState(
    project?.description || 'Refresh the marketing website and improve conversion.',
  )
  const [status, setStatus] = useState(project?.status || 'On Track')
  const [owner, setOwner] = useState(project?.assignees?.[0]?.name || 'Sarah Johnson')
  const [progress, setProgress] = useState(project?.progress || 0)
  const [startDate, setStartDate] = useState(project?.startDate || '2026-09-15')
  const [dueDate, setDueDate] = useState(project?.dueDate || '2026-11-20')

  useEffect(() => {
    if (!open) return
    const handleEscape = (event) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [open, onClose])

  if (!open || !project) return null

  const handleSubmit = (event) => {
    event.preventDefault()
    const cleanOwner = owner.trim()
    const initials = cleanOwner
      .split(' ')
      .map((name) => name[0])
      .join('')
      .slice(0, 2)
      .toUpperCase()

    onSave({
      ...project,
      description: description.trim(),
      status,
      progress: Number(progress),
      startDate,
      dueDate,
      assignees: project.assignees?.length
        ? [
            { ...project.assignees[0], name: cleanOwner, initials },
            ...project.assignees.slice(1),
          ]
        : [{ name: cleanOwner, initials, color: 'bg-primary' }],
    })
  }

  const fieldClass =
    'h-14 w-full rounded-xl border border-slate-200 bg-white px-4 text-base text-slate-600 outline-none transition-colors focus:border-primary'

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center px-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="edit-project-title"
    >
      <button
        type="button"
        className="absolute inset-0 cursor-default bg-slate-950/25"
        aria-label="Close edit project"
        onClick={onClose}
      />

      <form
        onSubmit={handleSubmit}
        className="relative max-h-[calc(100vh-2rem)] w-full max-w-[620px] overflow-y-auto rounded-2xl border border-slate-100 bg-white px-7 py-6 shadow-[0_18px_44px_rgba(15,23,42,0.25)]"
      >
        <h2 id="edit-project-title" className="text-2xl font-semibold text-slate-900">
          {project.name}
        </h2>
        <p className="mt-1 text-sm text-slate-500">Project overview and delivery status.</p>

        <label className="mt-5 block">
          <span className="mb-2 block text-sm font-medium text-slate-600">Description</span>
          <textarea
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            rows="2"
            className="h-16 w-full resize-none rounded-xl border border-slate-200 bg-white px-4 py-4 text-base text-slate-600 outline-none transition-colors focus:border-primary"
          />
        </label>

        <label className="mt-4 block">
          <span className="mb-2 block text-sm font-medium text-slate-600">Status</span>
          <div className="relative">
            <select
              value={status}
              onChange={(event) => setStatus(event.target.value)}
              className={`${fieldClass} appearance-none pr-11`}
            >
              {STATUS_OPTIONS.map((option) => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
            <ChevronDown
              size={20}
              className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-600"
            />
          </div>
        </label>

        <label className="mt-4 block">
          <span className="mb-2 block text-sm font-medium text-slate-600">Project owner</span>
          <input value={owner} onChange={(event) => setOwner(event.target.value)} className={fieldClass} />
        </label>

        <label className="mt-4 block">
          <span className="mb-2 block text-sm font-medium text-slate-600">Progress</span>
          <input
            type="number"
            min="0"
            max="100"
            value={progress}
            onChange={(event) => setProgress(event.target.value)}
            className={`${fieldClass} text-slate-500`}
          />
        </label>

        <fieldset className="mt-4">
          <legend className="mb-2 block text-sm font-medium text-slate-600">Timeline</legend>
          <div className="grid h-14 grid-cols-[1fr_auto_1fr] items-center rounded-xl border border-slate-200 px-3">
            <input
              type="date"
              value={startDate}
              onChange={(event) => setStartDate(event.target.value)}
              aria-label="Project start date"
              className="min-w-0 border-0 bg-transparent text-sm text-slate-600 outline-none"
            />
            <span className="px-2 text-slate-400">-</span>
            <input
              type="date"
              value={dueDate}
              min={startDate}
              onChange={(event) => setDueDate(event.target.value)}
              aria-label="Project due date"
              className="min-w-0 border-0 bg-transparent text-sm text-slate-600 outline-none"
            />
          </div>
        </fieldset>

        <p className="mt-4 text-sm text-slate-500">Team: Design, Product, Engineering</p>

        <div className="mt-5 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="h-12 min-w-32 rounded-xl border border-slate-200 bg-white text-base font-medium text-slate-700 shadow-[0_4px_10px_rgba(15,23,42,0.10)] hover:bg-slate-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="h-12 min-w-40 rounded-xl bg-primary text-base font-medium text-white shadow-[0_6px_14px_rgba(34,114,184,0.18)] hover:opacity-90"
          >
            Edit Project
          </button>
        </div>
      </form>
    </div>
  )
}