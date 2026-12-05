
import { FiEdit2, FiTrash2 } from 'react-icons/fi'

function TaskTable({ tasks, onEdit, onDelete }) {
  const statusStyles = {
  'Completed': 'bg-green-50 text-green-600',
  'In Progress': 'bg-[#2171B5]/10 text-[#2171B5]',
  'To Do': 'bg-amber-50 text-amber-600',
}
  const priorityStyles = {
  High: 'bg-red-50 text-red-600',
  Medium: 'bg-orange-50 text-orange-500',
  Low: 'bg-slate-100 text-slate-600',
}

  if (tasks.length === 0) {
    return (
      <div className="mt-6 rounded-2xl border border-slate-200 bg-white py-16 text-center">
        <p className="font-semibold text-slate-700">No tasks found</p>
        <p className="mt-1 text-sm text-slate-400">
          Try changing your search or filters.
        </p>
      </div>
    )
  }

  return (
    <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
      <table className="w-full min-w-[850px] text-left">
        <thead className="border-b border-slate-100 bg-slate-50">
          <tr className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            <th className="px-6 py-4">Task</th>
            <th className="px-4 py-4">Project</th>
            <th className="px-4 py-4">Assignee</th>
            <th className="px-4 py-4">Priority</th>
            <th className="px-4 py-4">Status</th>
            <th className="px-4 py-4">Due Date</th>
            <th className="px-4 py-4">Progress</th>
            <th className="px-4 py-4">Actions</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-slate-100">
          {tasks.map((task) => (
            <tr key={task.id} className="transition hover:bg-slate-50">
              <td className="px-6 py-5">
                <p className="font-semibold text-slate-800">
                  {task.title}
                </p>
                <p className="mt-1 max-w-xs truncate text-xs text-slate-400">
                  {task.description || 'No description'}
                </p>
              </td>

              <td className="px-4 py-5 text-sm text-slate-600">
                {task.projectName || task.projectId || 'No project'}
              </td>

              <td className="px-4 py-5 text-sm text-slate-600">
                {task.assignee || 'Unassigned'}
              </td>

              <td className="px-4 py-5">
                <span className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${priorityStyles[task.priority]}`}>
                  {task.priority}
                </span>
              </td>

              <td className="px-4 py-5">
                <span className={`whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold ${statusStyles[task.status]}`}>
                  {task.status}
                </span>
              </td>

              <td className="px-4 py-5 text-sm text-slate-500">
                {task.dueDate
                  ? new Date(task.dueDate).toLocaleDateString()
                  : '—'}
              </td>

              <td className="px-4 py-5">
                <div className="flex items-center gap-2">
                  <div className="h-2 w-20 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-[#2171B5]"
                      style={{ width: `${task.progress}%` }}
                    />
                  </div>
                  <span className="text-xs text-slate-500">
                    {task.progress}%
                  </span>
                </div>
              </td>

              <td className="px-4 py-5">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onEdit(task)}
                    title="Edit task"
                    className="rounded-lg p-2 text-slate-400 hover:bg-indigo-50 hover:text-indigo-600"
                  >
                    <FiEdit2 size={16} />
                  </button>

                  <button
                    onClick={() => onDelete(task.id)}
                    title="Delete task"
                    className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-600"
                  >
                    <FiTrash2 size={16} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default TaskTable
