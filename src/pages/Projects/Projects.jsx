import { useEffect, useMemo, useState } from 'react'
import { Search, SlidersHorizontal } from 'lucide-react'
import Header from '../../components/layout/Header'
import ProjectCard from './components/ProjectCard'
import Filter from './components/Filter'
import CreateProject from './components/CreateProject'
import DeleteProject from './components/DeleteProject'
import EditProject from './components/EditProject'
import Pagination from '../../components/ui/Pagination'
import ProjectDetails from './components/ProjectDetails'
import QueryState from '../../components/ui/QueryState'
import useAuth from '../../contexts/useAuth'
import { subscribeToTeamMembers } from '../../services/teamMembers'
import { subscribeToTasks } from '../../services/tasks'
import {
  createProject as createFirestoreProject,
  deleteProject as deleteFirestoreProject,
  subscribeToProjects,
  updateProject as updateFirestoreProject,
} from '../../services/projects'

export default function Projects() {
  const PROJECTS_PER_PAGE = 6
  const [searchQuery, setSearchQuery] = useState('')
  const [filterOpen, setFilterOpen] = useState(false)
  const [dialog, setDialog] = useState(null)
  const [currentPage, setCurrentPage] = useState(1)
  const [activeFilters, setActiveFilters] = useState({
    status: 'All',
    priority: 'All Priorities',
    project: 'All',
  })
  const [projects, setProjects] = useState([])
  const [projectsLoading, setProjectsLoading] = useState(true)
  const [projectsError, setProjectsError] = useState('')
  const [tasks, setTasks] = useState([])
  const [tasksLoading, setTasksLoading] = useState(true)
  const [tasksError, setTasksError] = useState('')
  const [actionError, setActionError] = useState('')
  const [saving, setSaving] = useState(false)
  const [subscriptionAttempt, setSubscriptionAttempt] = useState(0)
  const [teamMembers, setTeamMembers] = useState([])
  const [teamMembersLoading, setTeamMembersLoading] = useState(true)
  const [teamMembersError, setTeamMembersError] = useState('')
  const [teamMembersSubscriptionAttempt, setTeamMembersSubscriptionAttempt] = useState(0)
  const { user } = useAuth()

  const displayedProjects = useMemo(() => {
    const teamMembersById = new Map(teamMembers.map((member) => [member.id, member]))
    return projects.map((project) => ({
      ...project,
      assignees: (project.assignees ?? []).map((assignee) => {
        const member = assignee.directoryId
          ? teamMembersById.get(assignee.directoryId)
          : null
        return member
          ? { ...assignee, name: member.name, initials: member.initials }
          : assignee
      }),
    }))
  }, [projects, teamMembers])

  const dialogProject =
    dialog?.projectId == null
      ? null
      : displayedProjects.find((project) => project.id === dialog.projectId) ?? null

  useEffect(() => {
    return subscribeToProjects(
      user.workspaceId,
      (nextProjects) => {
        setProjects(nextProjects)
        setProjectsLoading(false)
      },
      (error) => {
        setProjectsError(error.message || 'Unable to load projects.')
        setProjectsLoading(false)
      },
    )
  }, [user?.workspaceId, subscriptionAttempt])

  useEffect(() => {
    return subscribeToTeamMembers(
      user.workspaceId,
      (nextMembers) => {
        setTeamMembers(nextMembers)
        setTeamMembersLoading(false)
        setTeamMembersError('')
      },
      (error) => {
        setTeamMembersError(error.message || 'Unable to load team directory.')
        setTeamMembersLoading(false)
      },
    )
  }, [user?.workspaceId, teamMembersSubscriptionAttempt])

  useEffect(() => {
    if (!user?.workspaceId) return undefined

    return subscribeToTasks(
      user.workspaceId,
      (nextTasks) => {
        setTasks(nextTasks)
        setTasksLoading(false)
        setTasksError('')
      },
      (error) => {
        console.error('Error loading project tasks:', error)
        setTasksError(error.message || 'Unable to load project tasks.')
        setTasksLoading(false)
      },
    )
  }, [user?.workspaceId])

  const handleCreate = async (project) => {
    setSaving(true)
    setActionError('')
    try {
      await createFirestoreProject(user.workspaceId, user, project, teamMembers)
      setSearchQuery('')
      setActiveFilters({
        status: 'All',
        priority: 'All Priorities',
        project: 'All',
      })
      setCurrentPage(1)
      setDialog(null)
    } catch (error) {
      setActionError(error.message || 'Unable to create the project.')
    } finally {
      setSaving(false)
    }

  }

  const retryProjects = () => {
    setProjectsLoading(true)
    setProjectsError('')
    setSubscriptionAttempt((attempt) => attempt + 1)
  }

  const retryTeamMembers = () => {
    setTeamMembersLoading(true)
    setTeamMembersError('')
    setTeamMembersSubscriptionAttempt((attempt) => attempt + 1)
  }

  const handleDelete = async (project) => {
    setSaving(true)
    setActionError('')
    try {
      await deleteFirestoreProject(user.workspaceId, project.id)
      setDialog(null)
      setCurrentPage((page) =>
        Math.min(page, Math.max(1, Math.ceil((projects.length - 1) / PROJECTS_PER_PAGE))),
      )
    } catch (error) {
      setActionError(error.message || 'Unable to delete the project.')
    } finally {
      setSaving(false)
    }
  }

  const handleEdit = async (updatedProject) => {
    setSaving(true)
    setActionError('')
    try {
      await updateFirestoreProject(user.workspaceId, updatedProject, teamMembers)
      setDialog(null)
    } catch (error) {
      setActionError(error.message || 'Unable to save the project.')
    } finally {
      setSaving(false)
    }
  }

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    return displayedProjects.filter((project) => {
      const matchesSearch = !query || project.name.toLowerCase().includes(query)
      const matchesStatus =
        activeFilters.status === 'All' || project.status === activeFilters.status
      const matchesPriority =
        activeFilters.priority === 'All Priorities' ||
        project.priority === activeFilters.priority
      const matchesProject =
        activeFilters.project === 'All' || project.name === activeFilters.project

      return matchesSearch && matchesStatus && matchesPriority && matchesProject
    })
  }, [displayedProjects, searchQuery, activeFilters])

  const totalPages = Math.ceil(filteredProjects.length / PROJECTS_PER_PAGE)
  const safeCurrentPage = Math.min(currentPage, Math.max(1, totalPages))
  const paginatedProjects = filteredProjects.slice(
    (safeCurrentPage - 1) * PROJECTS_PER_PAGE,
    safeCurrentPage * PROJECTS_PER_PAGE,
  )

  const projectMetrics = useMemo(() => {
    const activeProjects = projects.filter(
      (project) => project.status !== 'Completed',
    )
    const utilizationRate = projects.length
      ? Math.round(
          projects.reduce((total, project) => total + (project.progress || 0), 0) /
            projects.length,
        )
      : 0
    const today = new Date()
    today.setHours(0, 0, 0, 0)

    const remainingDays = activeProjects
      .filter((project) => project.dueDate)
      .map((project) => {
        const dueDate = new Date(`${project.dueDate}T00:00:00`)
        return Number.isNaN(dueDate.getTime())
          ? 0
          : Math.ceil((dueDate - today) / 86400000)
      })
    const averageTime = remainingDays.length
      ? Math.round(
          remainingDays.reduce((total, days) => total + days, 0) /
            remainingDays.length,
        )
      : 0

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
      averageTime,
      atRiskProjects,
    }
  }, [projects])

  return (
    <>
      <Header title="Projects" subtitle="Manage and monitor all active projects" />

      {actionError && (
        <p role="alert" className="mb-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
          {actionError}
        </p>
      )}

      <div>
        <section className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4" aria-label="Project metrics">
          {[
            { value: String(projectMetrics.activeProjects), label: 'Active Projects' },
            { value: `${projectMetrics.utilizationRate}%`, label: 'Utilization Rate' },
            { value: `${projectMetrics.averageTime}d`, label: 'Average Time' },
            { value: String(projectMetrics.atRiskProjects), label: 'At Risk Projects' },
          ].map((metric, index) => (
            <div
              key={metric.label}
              className={`flex min-h-32 flex-col items-center justify-center rounded-2xl p-5 text-center ${
                index === 3
                  ? 'border border-red-100 bg-red-50'
                  : 'border border-line bg-white'
              }`}
            >
              <span
                className={`text-3xl font-bold ${
                  index === 3 ? 'text-red-700' : 'text-slate-900'
                }`}
              >
                {metric.value}
              </span>
              <span
                className={`mt-2 text-sm ${
                  index === 3 ? 'font-medium text-red-700' : 'text-slate-500'
                }`}
              >
                {metric.label}
              </span>
            </div>
          ))}
        </section>
      </div>

      <div className="mb-6 flex items-center justify-between gap-4">
        <div className="w-full max-w-md">
          <label htmlFor="project-search" className="sr-only">
            Search projects
          </label>
          <div className="relative">
            <Search
              size={18}
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              id="project-search"
              type="search"
              value={searchQuery}
              onChange={(event) => {
                setSearchQuery(event.target.value)
                setCurrentPage(1)
              }}
              placeholder="Search projects..."
              className="h-12 w-full rounded-xl border border-line bg-white pl-11 pr-4 text-sm text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:border-primary"
            />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setFilterOpen(true)}
            className="flex h-12 items-center justify-center rounded-xl border border-line bg-white px-5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50"
          >
            <SlidersHorizontal size={18} className="mr-2" />
            Filter
          </button>
          <button
            type="button"
            onClick={() => setDialog({ type: 'create' })}
            className="flex h-12 items-center justify-center rounded-xl bg-primary px-5 text-sm font-medium text-white transition-opacity hover:opacity-90"
          >
            <span className="mr-2 text-lg leading-none">+</span>
            New Project
          </button>
        </div>
      </div>

      <QueryState
        loading={projectsLoading}
        error={projectsError}
        onRetry={retryProjects}
        className="min-h-48"
      >
        {filteredProjects.length > 0 ? (
          <section
            className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3"
            aria-label="Projects"
          >
            {paginatedProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onEdit={(selectedProject) =>
                  setDialog({ type: 'edit', projectId: selectedProject.id })
                }
                onDelete={(selectedProject) =>
                  setDialog({ type: 'delete', projectId: selectedProject.id })
                }
                onView={(selectedProject) =>
                  setDialog({ type: 'details', projectId: selectedProject.id })
                }
              />
            ))}
          </section>
        ) : (
          <div className="rounded-2xl border border-dashed border-line py-16 text-center text-sm text-slate-500">
            {projects.length === 0
              ? 'No projects yet. Create a project to get started.'
              : `No projects match "${searchQuery}"`}
          </div>
        )}
      </QueryState>

      {filteredProjects.length > 0 && (
        <Pagination
          currentPage={safeCurrentPage}
          totalItems={filteredProjects.length}
          itemsPerPage={PROJECTS_PER_PAGE}
          onPageChange={(page) =>
            setCurrentPage(Math.min(Math.max(page, 1), totalPages))
          }
        />
      )}

      {filterOpen && (
        <Filter
          open
          onClose={() => setFilterOpen(false)}
          projects={projects}
          activeFilters={activeFilters}
          onApply={(filters) => {
            setActiveFilters(filters)
            setCurrentPage(1)
          }}
        />
      )}

      {dialog?.type === 'create' && (
        <CreateProject
          open
          onClose={() => setDialog(null)}
          ownerName={user.displayName}
          teamMembers={teamMembers}
          teamMembersLoading={teamMembersLoading}
          teamMembersError={teamMembersError}
          onRetryTeamMembers={retryTeamMembers}
          saving={saving}
          error={actionError}
          onCreate={handleCreate}
        />
      )}

      <DeleteProject
        open={dialog?.type === 'delete'}
        project={dialogProject}
        onClose={() => setDialog(null)}
        onConfirm={handleDelete}
        saving={saving}
        error={actionError}
      />

      {dialog?.type === 'edit' && dialogProject && (
        <EditProject
          key={dialogProject.id}
          open
          project={dialogProject}
          teamMembers={teamMembers}
          teamMembersLoading={teamMembersLoading}
          teamMembersError={teamMembersError}
          onRetryTeamMembers={retryTeamMembers}
          onClose={() => setDialog(null)}
          onSave={handleEdit}
          saving={saving}
          error={actionError}
        />
      )}

      <ProjectDetails
        open={dialog?.type === 'details'}
        project={dialogProject}
        tasks={tasks.filter((task) => task.projectId === dialogProject?.id)}
        tasksLoading={tasksLoading}
        tasksError={tasksError}
        onClose={() => setDialog(null)}
      />
    </>
  )
}
