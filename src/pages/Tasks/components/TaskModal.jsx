import { useState } from 'react'
import { FiX } from 'react-icons/fi'

const emptyForm = {
  title: '',
  description: '',
  assignee: '',
  projectId: '',
  priority: 'Medium',
  status: 'To Do',
  dueDate: '',
  progress: 0,
}

const inputClass =
  'w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-[#2171B5]'

function TaskForm({ editingTask, projects, projectsLoading, projectsError, onClose, onSave, saving }) {
  const [form, setForm] = useState(
    editingTask ? { ...emptyForm, ...editingTask } : emptyForm
  )

  function handleChange(field, value) {
    setForm((previous) => ({ ...previous, [field]: value }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    if (!form.title.trim() || !form.assignee.trim() || !form.projectId) return

    onSave({
      ...form,
      title: form.title.trim(),
      description: form.description.trim(),
      assignee: form.assignee.trim(),
      progress: form.status === 'Completed' ? 100 : Number(form.progress),
    })
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      onClick={onClose}
    >
      <form
        onSubmit={handleSubmit}
        onClick={(event) => event.stopPropagation()}
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-xl"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-900">
            {editingTask ? 'Edit Task' : 'Add New Task'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            disabled={saving}
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
            aria-label="Close"
          >
            <FiX size={18} />
          </button>
        </div>

        <div className="mt-5 space-y-4">
          <label className="block text-sm font-medium text-slate-700">
            Title
            <input
              required
              maxLength={150}
              value={form.title}
              onChange={(e) => handleChange('title', e.target.value)}
              className={`${inputClass} mt-1.5`}
              placeholder="Task title"
            />
          </label>

          <label className="block text-sm font-medium text-slate-700">
            Description
            <textarea
              rows={3}
              maxLength={2000}
              value={form.description}
              onChange={(e) => handleChange('description', e.target.value)}
              className={`${inputClass} mt-1.5 resize-none`}
              placeholder="Short description"
            />
          </label>

          <label className="block text-sm font-medium text-slate-700">
            Assignee
            <input
              required
              maxLength={100}
              value={form.assignee}
              onChange={(e) => handleChange('assignee', e.target.value)}
              className={`${inputClass} mt-1.5`}
              placeholder="Assignee name"
            />
          </label>

          <label className="block text-sm font-medium text-slate-700">
            Project
            <select
              required
              value={form.projectId}
              onChange={(e) => handleChange('projectId', e.target.value)}
              className={`${inputClass} mt-1.5`}
              disabled={projectsLoading || projects.length === 0}
            >
              <option value="">
                {projectsLoading ? 'Loading projects...' : 'Select a project'}
              </option>
              {projects.map((project) => (
                <option key={project.id} value={project.id}>
                  {project.name}
                </option>
              ))}
            </select>
            {projectsError ? (
              <span role="alert" className="mt-1 block text-xs text-red-600">
                {projectsError}
              </span>
            ) : projects.length === 0 && !projectsLoading ? (
              <span className="mt-1 block text-xs text-amber-700">
                Create an active project before adding a task.
              </span>
            ) : null}
          </label>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="block text-sm font-medium text-slate-700">
              Priority
              <select
                value={form.priority}
                onChange={(e) => handleChange('priority', e.target.value)}
                className={`${inputClass} mt-1.5`}
              >
                <option>High</option>
                <option>Medium</option>
                <option>Low</option>
              </select>
            </label>

            <label className="block text-sm font-medium text-slate-700">
              Status
              <select
                value={form.status}
                onChange={(e) => handleChange('status', e.target.value)}
                className={`${inputClass} mt-1.5`}
              >
                <option>To Do</option>
                <option>In Progress</option>
                <option>Completed</option>
              </select>
            </label>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="block text-sm font-medium text-slate-700">
              Due Date
              <input
                type="date"
                value={form.dueDate}
                onChange={(e) => handleChange('dueDate', e.target.value)}
                className={`${inputClass} mt-1.5`}
              />
            </label>

            <label className="block text-sm font-medium text-slate-700">
              Progress ({form.status === 'Completed' ? 100 : form.progress}%)
              <input
                type="range"
                min="0"
                max="100"
                value={form.status === 'Completed' ? 100 : form.progress}
                onChange={(e) => handleChange('progress', e.target.value)}
                className="mt-3 w-full"
              />
            </label>
          </div>
        </div>

        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            disabled={saving}
            className="rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-600 hover:bg-slate-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={saving}
            className="rounded-lg bg-[#2171B5] px-4 py-2 text-sm font-medium text-white hover:bg-[#1b5e96] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {saving ? 'Saving...' : editingTask ? 'Save Changes' : 'Add Task'}
          </button>
        </div>
      </form>
    </div>
  )
}

function TaskModal({
  isOpen,
  onClose,
  onSave,
  editingTask,
  projects = [],
  projectsLoading = false,
  projectsError = '',
  saving = false,
}) {
  if (!isOpen) return null

  return (
    <TaskForm
      key={editingTask ? editingTask.id : 'new-task'}
      editingTask={editingTask}
      projects={projects}
      projectsLoading={projectsLoading}
      projectsError={projectsError}
      onClose={onClose}
      onSave={onSave}
      saving={saving}
    />
  )
}

export default TaskModal