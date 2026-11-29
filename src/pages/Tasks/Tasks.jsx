import { useEffect, useMemo, useState } from 'react'
import { FiCheckCircle, FiClock, FiList, FiTarget } from 'react-icons/fi'

import Header from '../../components/layout/Header'
import TaskFilters from './components/TaskFilters'
import TaskTable from './components/TaskTable'
import TaskModal from './components/TaskModal'

const initialTasks = [
  {
    id: '1',
    title: 'Design Landing Page',
    description: 'Create a responsive landing page design.',
    assignee: 'Basma Tarek',
    priority: 'High',
    status: 'In Progress',
    dueDate: '2026-11-20',
    progress: 65,
  },
  {
    id: '2',
    title: 'Build Authentication',
    description: 'Implement login and registration.',
    assignee: 'Ahmed Mohamed',
    priority: 'High',
    status: 'To Do',
    dueDate: '2026-11-22',
    progress: 0,
  },
  {
    id: '3',
    title: 'Create Dashboard UI',
    description: 'Build dashboard components.',
    assignee: 'Mariam Ali',
    priority: 'Medium',
    status: 'Completed',
    dueDate: '2026-11-10',
    progress: 100,
  },
  {
    id: '4',
    title: 'Connect REST API',
    description: 'Connect frontend with backend APIs.',
    assignee: 'Omar Hassan',
    priority: 'Low',
    status: 'In Progress',
    dueDate: '2026-11-25',
    progress: 40,
  },
  {
    id: '5',
    title: 'Test Responsive Layout',
    description: 'Check the application on different screens.',
    assignee: 'Basma Tarek',
    priority: 'Medium',
    status: 'To Do',
    dueDate: '2026-11-28',
    progress: 0,
  },
]

function getSavedTasks() {
  try {
    const savedTasks = localStorage.getItem('flowstic-tasks')
    return savedTasks ? JSON.parse(savedTasks) : initialTasks
  } catch {
    return initialTasks
  }
}

function StatCard({
  title,
  value,
  icon: Icon,
  description,
  iconBg,
  iconColor,
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-500">{title}</p>

          <h3 className="mt-2 text-3xl font-bold text-slate-800">
            {value}
          </h3>
        </div>

        <div
          className={`flex h-12 w-12 items-center justify-center rounded-xl ${iconBg} ${iconColor}`}
        >
          <Icon size={23} />
        </div>
      </div>

      <p className="mt-4 text-xs text-slate-400">
        {description}
      </p>
    </div>
  )
}

function Tasks() {
  const [tasks, setTasks] = useState(getSavedTasks)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [priorityFilter, setPriorityFilter] = useState('All')

  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingTask, setEditingTask] = useState(null)

  const [currentPage, setCurrentPage] = useState(1)
  const tasksPerPage = 5

  useEffect(() => {
    localStorage.setItem('flowstic-tasks', JSON.stringify(tasks))
  }, [tasks])

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const matchesSearch =
        task.title.toLowerCase().includes(search.toLowerCase()) ||
        task.assignee.toLowerCase().includes(search.toLowerCase())

      const matchesStatus =
        statusFilter === 'All' || task.status === statusFilter

      const matchesPriority =
        priorityFilter === 'All' || task.priority === priorityFilter

      return matchesSearch && matchesStatus && matchesPriority
    })
  }, [tasks, search, statusFilter, priorityFilter])

  const totalPages = Math.ceil(filteredTasks.length / tasksPerPage)

  const startIndex = (currentPage - 1) * tasksPerPage

  const displayedTasks = filteredTasks.slice(
    startIndex,
    startIndex + tasksPerPage
  )

  const completedTasks = tasks.filter(
    (task) => task.status === 'Completed'
  ).length

  const inProgressTasks = tasks.filter(
    (task) => task.status === 'In Progress'
  ).length

  const pendingTasks = tasks.filter(
    (task) => task.status === 'To Do'
  ).length

  function handleAddTask() {
    setEditingTask(null)
    setIsModalOpen(true)
  }

  function handleEditTask(task) {
    setEditingTask(task)
    setIsModalOpen(true)
  }

  function handleSaveTask(formData) {
    if (editingTask) {
      setTasks((previousTasks) =>
        previousTasks.map((task) =>
          task.id === editingTask.id
            ? { ...formData, id: editingTask.id }
            : task
        )
      )
    } else {
      const newTask = {
        ...formData,
        id: crypto.randomUUID(),
      }

      setTasks((previousTasks) => [newTask, ...previousTasks])
      setCurrentPage(1)
    }

    setIsModalOpen(false)
    setEditingTask(null)
  }

  function handleDeleteTask(id) {
    const confirmed = window.confirm(
      'Are you sure you want to delete this task?'
    )

    if (!confirmed) return

    setTasks((previousTasks) =>
      previousTasks.filter((task) => task.id !== id)
    )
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
    <div className="min-w-0 w-full">
      <Header />

      <div className="mx-auto max-w-[1600px] p-5 sm:p-7 lg:p-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">
            Tasks
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Manage, organize, and track all your tasks in one place.
          </p>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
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
        </div>

        <TaskFilters
          search={search}
          setSearch={handleSearchChange}
          statusFilter={statusFilter}
          setStatusFilter={handleStatusChange}
          priorityFilter={priorityFilter}
          setPriorityFilter={handlePriorityChange}
          onAddTask={handleAddTask}
        />

        <TaskTable
          tasks={displayedTasks}
          onEdit={handleEditTask}
          onDelete={handleDeleteTask}
        />

        <div className="mt-5 flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-sm text-slate-500">
            Showing {filteredTasks.length === 0 ? 0 : startIndex + 1}
            {' - '}
            {Math.min(startIndex + tasksPerPage, filteredTasks.length)}
            {' '}of {filteredTasks.length} Tasks
          </p>

          <div className="flex items-center gap-2">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((page) => page - 1)}
              className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm text-slate-600 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Previous
            </button>

            <span className="px-2 text-sm text-slate-600">
              Page {totalPages === 0 ? 0 : currentPage} of {totalPages}
            </span>

            <button
              disabled={currentPage >= totalPages}
              onClick={() => setCurrentPage((page) => page + 1)}
              className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm text-slate-600 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      </div>

      <TaskModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSave={handleSaveTask}
        editingTask={editingTask}
      />
    </div>
  )
}

export default Tasks