import { useEffect } from 'react'
import { CalendarDays, Flag, Users, X } from 'lucide-react'

const statusStyles = {
  'In Progress': 'border-blue-200 bg-blue-50 text-blue-700',
  'On Track': 'border-emerald-200 bg-emerald-50 text-emerald-700',
  'On Hold': 'border-slate-200 bg-slate-50 text-slate-700',
  'In Review': 'border-violet-200 bg-violet-50 text-violet-700',
  Completed: 'border-emerald-200 bg-emerald-50 text-emerald-700',
}

export default function ProjectDetails({
  open,
  project,
  tasks = [],
  tasksLoading = false,
  tasksError = '',
  onClose,
}) {
  useEffect(() => {
    if (!open) return

    const handleEscape = (event) => {
      if (event.key === 'Escape') onClose()
    }

    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [open, onClose])

  if (!open || !project) return null

  const formatDate = (date) => {
    if (!date) return 'Not set'
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }).format(new Date(`${date}T00:00:00`))
  }

  const owner =
    project.assignees?.[0]?.name ||
    project.owner ||
    'Not assigned'

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center px-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-details-title"
    >
      <button
        type="button"
        className="absolute inset-0 cursor-default bg-slate-950/25"
        aria-label="Close project details"
        onClick={onClose}
      />

      <div className="relative max-h-[calc(100vh-2rem)] w-full max-w-[620px] overflow-y-auto rounded-2xl border border-slate-100 bg-white px-7 py-6 shadow-[0_18px_44px_rgba(15,23,42,0.25)]">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h2
              id="project-details-title"
              className="truncate text-2xl font-semibold text-slate-900"
            >
              {project.name}
            </h2>
            <p className="mt-1 text-sm text-slate-500">Project overview and delivery status</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100"
            aria-label="Close"
          >
            <X size={20} />
          </button>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-slate-400">Status</p>
            <span
              className={`mt-2 inline-flex rounded-full border px-3 py-1.5 text-sm font-medium ${statusStyles[project.status] || 'border-slate-200 bg-slate-50 text-slate-700'}`}
            >
              {project.status || 'Not set'}
            </span>
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-slate-400">Priority</p>
            <span className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-medium text-slate-700">
              <Flag size={14} />
              {project.priority || 'Not set'}
            </span>
          </div>
        </div>

        <div className="mt-5">
          <p className="text-xs font-medium uppercase tracking-wide text-slate-400">Description</p>
          <p className="mt-2 rounded-xl border border-slate-200 px-4 py-3 text-sm leading-6 text-slate-600">
            {project.description || 'No description provided.'}
          </p>
        </div>

        <div className="mt-5">
          <div className="mb-2 flex items-center justify-between text-sm">
            <span className="font-medium text-slate-600">Progress</span>
            <span className="text-slate-600">{project.progress || 0}%</span>
          </div>
          <div
            className="h-2 overflow-hidden rounded-full bg-slate-100"
            role="progressbar"
            aria-label={`${project.name} progress`}
            aria-valuemin="0"
            aria-valuemax="100"
            aria-valuenow={project.progress || 0}
          >
            <div
              className="h-full rounded-full bg-primary"
              style={{ width: `${project.progress || 0}%` }}
            />
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-200 px-4 py-3">
            <p className="text-xs font-medium uppercase tracking-wide text-slate-400">Owner</p>
            <p className="mt-1.5 text-sm font-medium text-slate-700">{owner}</p>
          </div>
          <div className="rounded-xl border border-slate-200 px-4 py-3">
            <p className="text-xs font-medium uppercase tracking-wide text-slate-400">Project ID</p>
            <p className="mt-1.5 text-sm font-medium text-slate-700">#{project.id}</p>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-200 px-4 py-3">
            <p className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide text-slate-400">
              <CalendarDays size={13} />
              Timeline
            </p>
            <p className="mt-1.5 text-sm text-slate-700">
              {formatDate(project.startDate)} - {formatDate(project.dueDate)}
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 px-4 py-3">
            <p className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide text-slate-400">
              <Users size={13} />
              Assigned team
            </p>
            <div className="mt-2 flex -space-x-2">
              {(project.assignees || []).map((assignee) => (
                <span
                  key={assignee.directoryId || assignee.uid || assignee.name}
                  title={assignee.name}
                  className={`flex h-8 w-8 items-center justify-center rounded-full border-2 border-white text-[10px] font-semibold text-white ${assignee.color || 'bg-primary'}`}
                >
                  {assignee.initials}
                </span>
              ))}
              {!project.assignees?.length && (
                <span className="text-sm text-slate-500">No assignees</span>
              )}
            </div>
          </div>
        </div>

        <section className="mt-6" aria-labelledby="project-tasks-title">
          <div className="mb-3 flex items-center justify-between">
            <h3 id="project-tasks-title" className="text-sm font-semibold text-slate-800">
              Project tasks
            </h3>
            {!tasksLoading && !tasksError && (
              <span className="text-xs text-slate-500">{tasks.length}</span>
            )}
          </div>

          {tasksLoading ? (
            <p className="rounded-xl border border-slate-200 px-4 py-5 text-sm text-slate-500">
              Loading project tasks...
            </p>
          ) : tasksError ? (
            <p role="alert" className="rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-700">
              {tasksError}
            </p>
          ) : tasks.length === 0 ? (
            <p className="rounded-xl border border-dashed border-slate-200 px-4 py-5 text-sm text-slate-500">
              No tasks are associated with this project yet.
            </p>
          ) : (
            <ul className="max-h-56 divide-y divide-slate-100 overflow-y-auto rounded-xl border border-slate-200">
              {tasks.map((task) => (
                <li key={task.id} className="flex items-center justify-between gap-4 px-4 py-3">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-slate-700">{task.title}</p>
                    <p className="mt-1 truncate text-xs text-slate-500">
                      {task.assignee || 'Unassigned'}
                      {task.dueDate ? ` · Due ${task.dueDate}` : ''}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-600">
                    {task.status}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="h-11 min-w-28 rounded-xl border border-slate-200 bg-white text-sm font-medium text-slate-700 shadow-[0_4px_10px_rgba(15,23,42,0.08)] transition-colors hover:bg-slate-50"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )
}