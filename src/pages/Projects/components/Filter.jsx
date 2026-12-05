import { useEffect, useState } from 'react'
import { ChevronDown } from 'lucide-react'

const STATUS_OPTIONS = ['All', 'On Track', 'In Progress', 'On Hold', 'In Review', 'Completed']
const PRIORITY_OPTIONS = ['All Priorities', 'High', 'Medium', 'Low']

export default function Filter({
  open,
  onClose,
  projects,
  activeFilters,
  onApply,
}) {
  const [status, setStatus] = useState(activeFilters.status)
  const [priority, setPriority] = useState(activeFilters.priority)
  const [project, setProject] = useState(activeFilters.project)

  useEffect(() => {
    if (!open) return

    const handleEscape = (event) => {
      if (event.key === 'Escape') onClose()
    }

    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [open, activeFilters, onClose])

  if (!open) return null

  const handleCancel = () => {
    setStatus(activeFilters.status)
    setPriority(activeFilters.priority)
    setProject(activeFilters.project)
    onClose()
  }

  const handleApply = () => {
    onApply({ status, priority, project })
    onClose()
  }

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center px-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="filter-title"
    >
      <button
        type="button"
        className="absolute inset-0 cursor-default bg-slate-950/20"
        aria-label="Close filter"
        onClick={handleCancel}
      />

      <div className="relative w-full max-w-[620px] rounded-2xl border border-slate-100 bg-white px-6 py-6 shadow-[0_16px_40px_rgba(15,23,42,0.22)] sm:px-7">
        <h2 id="filter-title" className="text-xl font-semibold leading-none text-slate-900">
          Filter
        </h2>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-slate-600">Project Status</span>
            <div className="relative">
              <select
                value={status}
                onChange={(event) => setStatus(event.target.value)}
                className="h-14 w-full appearance-none rounded-xl border border-slate-200 bg-white px-4 pr-11 text-base text-slate-900 outline-none transition-colors focus:border-primary"
              >
                {STATUS_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option === 'All' ? 'All' : option}
                  </option>
                ))}
              </select>
              <ChevronDown
                size={20}
                strokeWidth={2}
                className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-600"
              />
            </div>
          </label>

          <label className="block">
            <span className="mb-2 block text-sm font-medium text-slate-600">Priority</span>
            <div className="relative">
              <select
                value={priority}
                onChange={(event) => setPriority(event.target.value)}
                className="h-14 w-full appearance-none rounded-xl border border-slate-200 bg-white px-4 pr-11 text-base text-slate-900 outline-none transition-colors focus:border-primary"
              >
                {PRIORITY_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              <ChevronDown
                size={20}
                strokeWidth={2}
                className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-600"
              />
            </div>
          </label>
        </div>

        <label className="mt-5 block">
          <span className="mb-2 block text-sm font-medium text-slate-600">Project</span>
          <div className="relative">
            <select
              value={project}
              onChange={(event) => setProject(event.target.value)}
              className="h-14 w-full appearance-none rounded-xl border border-slate-200 bg-white px-4 pr-11 text-base text-slate-900 outline-none transition-colors focus:border-primary"
            >
              <option value="All">All Projects</option>
              {projects.map((item) => (
                <option key={item.id} value={item.name}>
                  {item.name}
                </option>
              ))}
            </select>
            <ChevronDown
              size={20}
              strokeWidth={2}
              className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-600"
            />
          </div>
        </label>

        <div className="mt-6 grid grid-cols-[1fr_1.5fr] gap-3">
          <button
            type="button"
            onClick={handleCancel}
            className="h-12 rounded-xl border border-slate-200 bg-white text-base font-medium text-slate-600 shadow-[0_4px_10px_rgba(15,23,42,0.10)] transition-colors hover:bg-slate-50"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleApply}
            className="h-12 rounded-xl bg-primary text-base font-medium text-white shadow-[0_6px_14px_rgba(34,114,184,0.18)] transition-opacity hover:opacity-90"
          >
            Apply
          </button>
        </div>
      </div>
    </div>
  )
}