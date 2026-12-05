import { useEffect, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import TeamMemberPicker from './TeamMemberPicker'

const STATUS_OPTIONS = ['On Track', 'In Progress', 'On Hold', 'In Review', 'Completed']

export default function EditProject({
  open,
  project,
  onClose,
  onSave,
  teamMembers = [],
  teamMembersLoading = false,
  teamMembersError = '',
  onRetryTeamMembers,
  saving = false,
  error = '',
}) {
  const [description, setDescription] = useState(
    project?.description || '',
  )
  const [status, setStatus] = useState(project?.status || 'In Progress')
  const [progress, setProgress] = useState(project?.progress || 0)
  const [startDate, setStartDate] = useState(project?.startDate || '')
  const [dueDate, setDueDate] = useState(project?.dueDate || '')
  const [selectedMemberIds, setSelectedMemberIds] = useState(() =>
    (project?.assignees || [])
      .filter((assignee) => assignee.directoryId)
      .map((assignee) => assignee.directoryId),
  )

  useEffect(() => {
    if (!open) return
    const handleEscape = (event) => {
      if (event.key === 'Escape' && !saving) onClose()
    }
    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [open, onClose, saving])

  if (!open || !project) return null

  const handleSubmit = (event) => {
    event.preventDefault()

    onSave({
      ...project,
      description: description.trim(),
      status,
      progress: Number(progress),
      startDate,
      dueDate,
      assigneeIds: selectedMemberIds,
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
        disabled={saving}
        onClick={saving ? undefined : onClose}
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

        <div className="mt-4">
          <span className="mb-2 block text-sm font-medium text-slate-600">Project owner</span>
          <p className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-4 text-base text-slate-700">
            {project.owner || project.assignees?.[0]?.name || 'Workspace owner'}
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

        <div className="mt-5 flex justify-end gap-3">
          {error && (
            <p role="alert" className="mr-auto self-center text-sm text-red-600">
              {error}
            </p>
          )}
          <button
            type="button"
            onClick={onClose}
            disabled={saving}
            className="h-12 min-w-32 rounded-xl border border-slate-200 bg-white text-base font-medium text-slate-700 shadow-[0_4px_10px_rgba(15,23,42,0.10)] hover:bg-slate-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={saving}
            className="h-12 min-w-40 rounded-xl bg-primary text-base font-medium text-white shadow-[0_6px_14px_rgba(34,114,184,0.18)] hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </form>
    </div>
  )
}