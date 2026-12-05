import { useEffect, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import TeamMemberPicker from './TeamMemberPicker'

const STATUS_OPTIONS = ['In Progress', 'On Hold', 'In Review', 'Completed']

export default function CreateProject({
  open,
  onClose,
  onCreate,
  ownerName,
  teamMembers = [],
  teamMembersLoading = false,
  teamMembersError = '',
  onRetryTeamMembers,
  saving = false,
  error = '',
}) {
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [status, setStatus] = useState('In Progress')
  const [startDate, setStartDate] = useState('')
  const [dueDate, setDueDate] = useState('')
  const [selectedMemberIds, setSelectedMemberIds] = useState([])
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (!open) return

    const handleEscape = (event) => {
      if (event.key === 'Escape' && !saving) onClose()
    }

    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [open, onClose, saving])

  if (!open) return null

  const handleCancel = () => {
    setName('')
    setDescription('')
    setStatus('In Progress')
    setStartDate('')
    setDueDate('')
    setSelectedMemberIds([])
    setErrors({})
    onClose()
  }

  const handleCreate = (event) => {
    event.preventDefault()

    const nextErrors = {}
    if (!name.trim()) nextErrors.name = 'Project name is required'
    if (!startDate) nextErrors.startDate = 'Start date is required'
    if (!dueDate) nextErrors.dueDate = 'Due date is required'
    if (startDate && dueDate && dueDate < startDate) {
      nextErrors.dueDate = 'Due date must be after the start date'
    }

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    onCreate({
      name: name.trim(),
      description: description.trim(),
      status,
      startDate,
      dueDate,
      progress: status === 'Completed' ? 100 : 0,
      assigneeIds: selectedMemberIds,
    })
  }

  const fieldClass = 'h-14 w-full rounded-xl border border-slate-200 bg-white px-4 text-base text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:border-primary'

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center px-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="create-project-title"
    >
      <button
        type="button"
        className="absolute inset-0 cursor-default bg-slate-950/20"
        aria-label="Close add project"
        disabled={saving}
        onClick={saving ? undefined : handleCancel}
      />

      <form
        onSubmit={handleCreate}
        className="relative max-h-[calc(100vh-2rem)] w-full max-w-[680px] overflow-y-auto rounded-2xl border border-slate-100 bg-white px-6 py-6 shadow-[0_16px_40px_rgba(15,23,42,0.22)] sm:px-7"
      >
        <h2 id="create-project-title" className="text-xl font-semibold text-slate-900">
          Add Project
        </h2>

        <label className="mt-5 block">
          <span className="mb-2 block text-sm font-medium text-slate-600">Project Name</span>
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Enter project name"
            className={`${fieldClass} ${errors.name ? 'border-red-400' : ''}`}
          />
          {errors.name && <span className="mt-1 block text-xs text-red-600">{errors.name}</span>}
        </label>

        <label className="mt-5 block">
          <span className="mb-2 block text-sm font-medium text-slate-600">Project Description</span>
          <textarea
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="Enter project description"
            rows="3"
            className="min-h-20 w-full resize-none rounded-xl border border-slate-200 bg-white px-4 py-4 text-base text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:border-primary"
          />
        </label>

        <div className="mt-5">
          <span className="mb-2 block text-sm font-medium text-slate-600">Project owner</span>
          <p className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-4 text-base text-slate-700">
            {ownerName || 'Signed-in workspace owner'}
          </p>
        </div>

        <TeamMemberPicker
          teamMembers={teamMembers}
          selectedMemberIds={selectedMemberIds}
          onChange={setSelectedMemberIds}
          onRetry={onRetryTeamMembers}
          loading={teamMembersLoading}
          error={teamMembersError}
        />

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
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
                    {option}
                  </option>
                ))}
              </select>
              <ChevronDown
                size={20}
                className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-600"
              />
            </div>
          </label>

          <fieldset className="min-w-0">
            <legend className="mb-2 block text-sm font-medium text-slate-600">Timeline</legend>
            <div className="grid h-14 grid-cols-[1fr_auto_1fr] items-center rounded-xl border border-slate-200 bg-white px-3">
              <input
                type="date"
                value={startDate}
                onChange={(event) => setStartDate(event.target.value)}
                aria-label="Project start date"
                className="min-w-0 border-0 bg-transparent text-sm text-slate-700 outline-none"
              />
              <span className="px-2 text-slate-400">-</span>
              <input
                type="date"
                value={dueDate}
                min={startDate}
                onChange={(event) => setDueDate(event.target.value)}
                aria-label="Project due date"
                className="min-w-0 border-0 bg-transparent text-sm text-slate-700 outline-none"
              />
            </div>
            {(errors.startDate || errors.dueDate) && (
              <span className="mt-1 block text-xs text-red-600">
                {errors.startDate || errors.dueDate}
              </span>
            )}
          </fieldset>
        </div>

        <div className="mt-6 grid grid-cols-[1fr_1.5fr] gap-3">
          {error && (
            <p role="alert" className="col-span-full text-sm text-red-600">
              {error}
            </p>
          )}
          <button
            type="button"
            onClick={handleCancel}
            disabled={saving}
            className="h-12 rounded-xl border border-slate-200 bg-white text-base font-medium text-slate-600 shadow-[0_4px_10px_rgba(15,23,42,0.10)] transition-colors hover:bg-slate-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={saving}
            className="h-12 rounded-xl bg-primary text-base font-medium text-white shadow-[0_6px_14px_rgba(34,114,184,0.18)] transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {saving ? 'Creating...' : 'Create Project'}
          </button>
        </div>
      </form>
    </div>
  )
}