import { useEffect, useState } from 'react'
import Header from '../../components/layout/Header'
import useCurrentUser from '../../hooks/useCurrentUser'
import { subscribeToProjects } from '../../services/projects'
import { subscribeToTasks } from '../../services/tasks'
import StatsCards from './components/StatsCards'
import TaskStatus from './components/TaskStatus'
import TaskPriority from './components/TaskPriority'
import TeamActivity from './components/TeamActivity'
import WebsiteRedesign from './components/WebsiteRedesign'

function getProjectStats(projects) {
  const activeProjects = projects.filter((project) => project.status !== 'Completed')
  const utilizationRate = projects.length
    ? Math.round(
        projects.reduce((total, project) => total + (project.progress || 0), 0)
          / projects.length,
      )
    : 0
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const remainingDays = activeProjects
    .filter((project) => project.dueDate)
    .map((project) => {
      const dueDate = new Date(`${project.dueDate}T00:00:00`)
      return Number.isNaN(dueDate.getTime())
        ? null
        : Math.ceil((dueDate - today) / 86400000)
    })
    .filter((days) => days !== null)
  const averageTimeDays = remainingDays.length
    ? Math.round(remainingDays.reduce((total, days) => total + days, 0) / remainingDays.length)
    : null
  const atRiskProjects = projects.filter((project) => {
    if (project.status === 'Completed') return false
    if (project.status === 'On Hold' || project.status === 'In Review') return true
    if ((project.progress || 0) < 50) return true

    const dueDate = new Date(`${project.dueDate}T00:00:00`)
    return !Number.isNaN(dueDate.getTime()) && dueDate < today
  }).length

  return {
    activeProjects: activeProjects.length,
    utilizationRate,
    averageTimeDays,
    atRiskProjects,
  }
}

export default function Dashboard() {
  const user = useCurrentUser()
  const firstName = user?.name?.split(' ')[0]
  const workspaceId = user?.workspaceId
  const [reloadKey, setReloadKey] = useState(0)
  const [dashboardData, setDashboardData] = useState({
    workspaceId: null,
    reloadKey: -1,
    tasks: [],
    projects: [],
    loading: true,
    error: '',
  })

  useEffect(() => {
    if (!workspaceId) return undefined

    let tasksLoaded = false
    let projectsLoaded = false
    let active = true

    const updateData = (key, value) => {
      if (!active) return
      if (key === 'tasks') tasksLoaded = true
      if (key === 'projects') projectsLoaded = true

      setDashboardData((current) => {
        const sameRequest = current.workspaceId === workspaceId
          && current.reloadKey === reloadKey

        return {
          workspaceId,
          reloadKey,
          tasks: key === 'tasks' ? value : sameRequest ? current.tasks : [],
          projects: key === 'projects' ? value : sameRequest ? current.projects : [],
          loading: !(tasksLoaded && projectsLoaded),
          error: sameRequest ? current.error : '',
        }
      })
    }

    const handleError = (subscriptionError) => {
      if (!active) return
      setDashboardData((current) => {
        const sameRequest = current.workspaceId === workspaceId
          && current.reloadKey === reloadKey

        return {
          workspaceId,
          reloadKey,
          tasks: sameRequest ? current.tasks : [],
          projects: sameRequest ? current.projects : [],
          loading: false,
          error: subscriptionError.message || 'Failed to load dashboard data.',
        }
      })
    }

    const unsubscribeTasks = subscribeToTasks(
      workspaceId,
      (nextTasks) => updateData('tasks', nextTasks),
      handleError,
    )
    const unsubscribeProjects = subscribeToProjects(
      workspaceId,
      (nextProjects) => updateData('projects', nextProjects),
      handleError,
    )

    return () => {
      active = false
      unsubscribeTasks()
      unsubscribeProjects()
    }
  }, [workspaceId, reloadKey])

  const sameRequest = dashboardData.workspaceId === workspaceId
    && dashboardData.reloadKey === reloadKey
  const tasks = sameRequest ? dashboardData.tasks : []
  const projects = sameRequest ? dashboardData.projects : []
  const loading = !sameRequest || dashboardData.loading
  const error = sameRequest ? dashboardData.error : ''
  const dataLoading = loading || Boolean(error)
  const retry = () => setReloadKey((key) => key + 1)
  const projectStats = getProjectStats(projects)

  return (
    <>
      <Header
        title={firstName ? `Welcome back, ${firstName} 👋` : 'Welcome back 👋'}
        subtitle="Here's what's happening with your team today"
      />

      {error && (
        <div className="mb-4 flex items-center justify-between gap-3 rounded-lg bg-red-50 p-3 text-sm text-red-600">
          <p>{error}</p>
          <button type="button" onClick={retry} className="font-semibold underline">
            Retry
          </button>
        </div>
      )}

      <div className="grid gap-6 xl:grid-cols-3">
        <div className="space-y-6 xl:col-span-2">
          <StatsCards
            stats={projectStats}
            loading={dataLoading}
          />
          <TaskStatus tasks={tasks} loading={dataLoading} />
        </div>
        <TaskPriority tasks={tasks} loading={dataLoading} />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-5">
        <div className="flex flex-col xl:col-span-2">
          <TeamActivity />
        </div>
        <div className="flex flex-col xl:col-span-3">
          <WebsiteRedesign />
        </div>
      </div>
    </>
  )
}