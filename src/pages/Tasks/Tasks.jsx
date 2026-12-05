import { useEffect, useMemo, useState } from 'react'
import { FiCheckCircle, FiClock, FiList, FiTarget } from 'react-icons/fi'

import Header from '../../components/layout/Header'
import TaskFilters from './components/TaskFilters'
import TaskTable from './components/TaskTable'
import TaskModal from './components/TaskModal'
import useAuth from '../../contexts/useAuth'
import {
  addTask,
  deleteTask,
  subscribeToTasks,
  updateTask,
} from '../../services/tasks'
import { subscribeToProjects } from '../../services/projects'

function StatCard({
  title,
  value,
  icon: Icon,
  description,
  iconBg,
  iconColor,
}) {
  return (
    <div className="rounded-2xl border border-line bg-white p-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-500">{title}</p>
          <h3 className="mt-2 text-3xl font-bold text-slate-900">
            {value}
          </h3>
        </div>

        <div
          className={`flex h-12 w-12 items-center justify-center rounded-xl ${iconBg} ${iconColor}`}
        >
          <Icon size={22} />
        </div>
      </div>

      <p className="mt-3 text-xs text-slate-400">
        {description}
      </p>
    </div>
  )
}

function Tasks() {
  const { user } = useAuth()
  const [tasks, setTasks] = useState([])
  const [projects, setProjects] = useState([])
  const [projectsLoading, setProjectsLoading] = useState(true)
  const [projectsError, setProjectsError] = useState('')
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  const [actionError, setActionError] = useState('')
  const [saving, setSaving] = useState(false)
  const [subscriptionAttempt, setSubscriptionAttempt] = useState(0)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [priorityFilter, setPriorityFilter] = useState('All')

  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingTask, setEditingTask] = useState(null)

  const [currentPage, setCurrentPage] = useState(1)
  const tasksPerPage = 5

  useEffect(() => {
    if (!user?.workspaceId) return undefined

    return subscribeToTasks(
      user.workspaceId,
      (nextTasks) => {
        setTasks(nextTasks)
        setLoading(false)
        setLoadError('')
      },
      (error) => {
        console.error('Error loading tasks:', error)
        setLoadError(error.message || 'Failed to load tasks.')
        setLoading(false)
      },
    )
  }, [user?.workspaceId, subscriptionAttempt])

  useEffect(() => {
    if (!user?.workspaceId) return undefined

    return subscribeToProjects(
      user.workspaceId,
      (nextProjects) => {
        setProjects(nextProjects)
        setProjectsLoading(false)
        setProjectsError('')
      },
      (error) => {
        console.error('Error loading projects for tasks:', error)
        setProjectsError(error.message || 'Failed to load projects.')
        setProjectsLoading(false)
      },
    )
  }, [user?.workspaceId])

  const activeProjects = useMemo(
    () => projects.filter((project) => !project.archived && project.status !== 'Completed'),
    [projects],
  )
  const taskFormProjects = useMemo(() => {
    if (!editingTask?.projectId || activeProjects.some((project) => project.id === editingTask.projectId)) {
      return activeProjects
    }

    const assignedProject = projects.find((project) => project.id === editingTask.projectId)
    return assignedProject ? [...activeProjects, assignedProject] : activeProjects
  }, [activeProjects, editingTask, projects])
  const projectsById = useMemo(
    () => new Map(projects.map((project) => [project.id, project])),
    [projects],
  )
  const visibleLoadError = user?.workspaceId
    ? loadError
    : 'Your workspace is unavailable. Please sign in again.'

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const matchesSearch =
        task.title.toLowerCase().includes(search.toLowerCase()) ||
        task.assignee.toLowerCase().includes(search.toLowerCase()) ||
        (projectsById.get(task.projectId)?.name || '').toLowerCase().includes(search.toLowerCase())

      const matchesStatus =
        statusFilter === 'All' || task.status === statusFilter

      const matchesPriority =
        priorityFilter === 'All' || task.priority === priorityFilter

      return matchesSearch && matchesStatus && matchesPriority
    })
  }, [tasks, projectsById, search, statusFilter, priorityFilter])

  const totalPages = Math.ceil(filteredTasks.length / tasksPerPage)

  const safeCurrentPage = Math.min(currentPage, Math.max(totalPages, 1))
  const startIndex = (safeCurrentPage - 1) * tasksPerPage

  const displayedTasks = filteredTasks.slice(
    startIndex,
    startIndex + tasksPerPage,
  )

  const completedTasks = tasks.filter(
    (task) => task.status === 'Completed',
  ).length

  const inProgressTasks = tasks.filter(
    (task) => task.status === 'In Progress',
  ).length

  const pendingTasks = tasks.filter(
    (task) => task.status === 'To Do',
  ).length

  function handleAddTask() {
    setEditingTask(null)
    setIsModalOpen(true)
  }

  function handleEditTask(task) {
    setEditingTask(task)
    setIsModalOpen(true)
  }

  async function handleSaveTask(formData) {
    if (!user?.workspaceId) {
      setActionError('Your workspace is unavailable. Please sign in again.')
      return
    }

    setSaving(true)
    setActionError('')
    try {
      if (editingTask) {
        await updateTask(user.workspaceId, editingTask.id, formData)
      } else {
        await addTask(user.workspaceId, user, formData)
        setCurrentPage(1)
      }

      setIsModalOpen(false)
      setEditingTask(null)
    } catch (error) {
      console.error('Error saving task:', error)
      setActionError(error.message || 'Failed to save task.')
    } finally {
      setSaving(false)
    }
  }

  async function handleDeleteTask(id) {
    const confirmed = window.confirm(
      'Are you sure you want to delete this task?',
    )

    if (!confirmed) return

    if (!user?.workspaceId) {
      setActionError('Your workspace is unavailable. Please sign in again.')
      return
    }

    setActionError('')
    try {
      await deleteTask(user.workspaceId, id)
    } catch (error) {
      console.error('Error deleting task:', error)
      setActionError(error.message || 'Failed to delete task.')
    }
  }

  function retryLoadingTasks() {
    setLoading(true)
    setLoadError('')
    setSubscriptionAttempt((attempt) => attempt + 1)
  }

  function handleCloseModal() {
    setIsModalOpen(false)
    setEditingTask(null)
  }

  function handleSearchChange(value) {
    setSearch(value)
    setCurrentPage(1)
  }

  function handleStatusChange(value) {
    setStatusFilter(value)
    setCurrentPage(1)
  }

  function handlePriorityChange(value) {
    setPriorityFilter(value)
    setCurrentPage(1)
  }

  return (
    <>
      <Header
        title="Tasks"
        subtitle="Manage, organize, and track all your tasks in one place."
      />

      {actionError && (
        <p role="alert" className="mb-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
          {actionError}
        </p>
      )}

      <section
        className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
        aria-label="Task metrics"
      >
        <StatCard
          title="Total Tasks"
          value={tasks.length}
          icon={FiList}
          description="All tasks in your workspace"
          iconBg="bg-[#EAF3FB]"
          iconColor="text-[#2171B5]"
        />

        <StatCard
          title="Completed"
          value={completedTasks}
          icon={FiCheckCircle}
          description="Successfully completed tasks"
          iconBg="bg-[#ECFDF5]"
          iconColor="text-[#16A34A]"
        />

        <StatCard
          title="In Progress"
          value={inProgressTasks}
          icon={FiClock}
          description="Tasks currently being worked on"
          iconBg="bg-[#E8F2FA]"
          iconColor="text-[#4B91C5]"
        />

        <StatCard
          title="To Do"
          value={pendingTasks}
          icon={FiTarget}
          description="Tasks waiting to be started"
          iconBg="bg-[#FFF7ED]"
          iconColor="text-[#F97316]"
        />
      </section>

      <div className="mb-6">
        <TaskFilters
          search={search}
          setSearch={handleSearchChange}
          statusFilter={statusFilter}
          setStatusFilter={handleStatusChange}
          priorityFilter={priorityFilter}
          setPriorityFilter={handlePriorityChange}
          onAddTask={handleAddTask}
        />
      </div>

      {visibleLoadError ? (
        <div className="rounded-2xl border border-red-100 bg-white py-12 text-center">
          <p role="alert" className="text-sm text-red-600">{visibleLoadError}</p>
          {user?.workspaceId && (
            <button
              type="button"
              onClick={retryLoadingTasks}
              className="mt-3 text-sm font-medium text-primary hover:underline"
            >
              Try again
            </button>
          )}
        </div>
      ) : loading ? (
        <div className="rounded-2xl border border-line bg-white py-16 text-center text-slate-500">
          Loading tasks...
        </div>
      ) : (
        <TaskTable
          tasks={displayedTasks.map((task) => ({
            ...task,
            projectName: projectsById.get(task.projectId)?.name,
          }))}
          onEdit={handleEditTask}
          onDelete={handleDeleteTask}
        />
      )}

      {!loading && !visibleLoadError && (
        <div className="mt-6 flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-sm text-slate-500">
            Showing {filteredTasks.length === 0 ? 0 : startIndex + 1}
            {' - '}
            {Math.min(startIndex + tasksPerPage, filteredTasks.length)}
            {' '}of {filteredTasks.length} Tasks
          </p>

          <div className="flex items-center gap-2">
            <button
              disabled={safeCurrentPage === 1}
              onClick={() => setCurrentPage((page) => page - 1)}
              className="rounded-lg border border-line bg-white px-4 py-2 text-sm text-slate-600 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Previous
            </button>

            <span className="px-2 text-sm text-slate-600">
              Page {totalPages === 0 ? 0 : safeCurrentPage} of {totalPages}
            </span>

            <button
              disabled={safeCurrentPage >= totalPages}
              onClick={() => setCurrentPage((page) => page + 1)}
              className="rounded-lg border border-line bg-white px-4 py-2 text-sm text-slate-600 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      )}

      <TaskModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSave={handleSaveTask}
        editingTask={editingTask}
        projects={taskFormProjects}
        projectsLoading={projectsLoading}
        projectsError={projectsError}
        saving={saving}
      />
    </>
  )
}

export default Tasks