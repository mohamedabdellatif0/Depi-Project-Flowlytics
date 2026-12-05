import { CalendarDays, Flag } from 'lucide-react'
import MoreMenu from '../../../components/ui/MoreMenu'

const priorityStyles = {
  High: 'border-red-200 bg-red-50 text-red-700',
  Medium: 'border-amber-200 bg-amber-50 text-amber-700',
  Low: 'border-emerald-200 bg-emerald-50 text-emerald-700',
}

const statusStyles = {
  'On Track': 'border-emerald-200 bg-emerald-50 text-emerald-700',
  'In Progress': 'border-blue-200 bg-blue-50 text-blue-700',
  'On Hold': 'border-slate-200 bg-slate-50 text-slate-700',
  'In Review': 'border-violet-200 bg-violet-50 text-violet-700',
  Completed: 'border-emerald-200 bg-emerald-50 text-emerald-700',
}

export default function ProjectCard({ project, onEdit, onDelete, onView }) {
  const formattedDate = new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(`${project.dueDate}T00:00:00`))

  return (
    <article className="rounded-2xl border border-line bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between gap-3">
        <h2 className="min-w-0 truncate text-base font-semibold text-slate-900">{project.name}</h2>
        <MoreMenu
          plain
          width="w-60"
          items={[
            { label: 'View project details', onClick: () => onView?.(project) },
            { label: 'Edit project', onClick: () => onEdit?.(project) },
            {
              label: (
                <span className="-mx-3.5 -my-2 flex w-[calc(100%+1.75rem)] items-center px-3.5 py-2 text-red-600 transition-colors hover:bg-[#fdf2f2] hover:text-red-600">
                  Delete project
                </span>
              ),
              danger: true,
              onClick: () => onDelete?.(project),
            },
          ]}
        />
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <span className={`inline-flex items-center rounded-full border px-2 py-1 text-xs font-medium ${statusStyles[project.status]}`}>
          {project.status}
        </span>

        <span className={`inline-flex items-center gap-1 rounded-full border px-2 py-1 text-xs font-medium ${priorityStyles[project.priority]}`}
          title={`${project.priority} priority`}>
          <Flag size={12} />
          {project.priority}
        </span>
      </div>

      <div className="mt-4">
        <div className="mb-2 flex items-center justify-between text-xs">
          <span className="text-slate-500">Progress</span>
          <span className="font-medium text-slate-700">{project.progress}%</span>
        </div>
        <div
          className="h-2 overflow-hidden rounded-full bg-slate-100"
          role="progressbar"
          aria-label={`${project.name} progress`}
          aria-valuemin="0"
          aria-valuemax="100"
          aria-valuenow={project.progress}
        >
          <div
            className="h-full rounded-full bg-primary"
            style={{ width: `${project.progress}%` }}
          />
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between gap-3">
        <div className="flex shrink-0 -space-x-2" aria-label="Assigned team members">
          {(project.assignees ?? []).map((assignee) => (
            <span
              key={assignee.directoryId || assignee.uid || assignee.name}
              title={assignee.name}
              className={`flex h-8 w-8 items-center justify-center rounded-full border-2 border-white text-[10px] font-semibold text-white ${assignee.color}`}
            >
              {assignee.initials}
            </span>
          ))}
        </div>

        <div className="flex min-w-0 items-center gap-2 text-sm text-slate-600">
          <CalendarDays size={16} className="shrink-0" />
          <span className="truncate">{formattedDate}</span>
        </div>
      </div>
    </article>
  )
}