import { useMemo, useState } from 'react'
import { Search, SlidersHorizontal } from 'lucide-react'
import Header from '../../components/layout/Header'
import { addProject, getProjects, removeProject, updateProject } from '../../data/mockDb'
import ProjectCard from './components/ProjectCard'
import Filter from './components/Filter'
import CreateProject from './components/CreateProject'
import DeleteProject from './components/DeleteProject'
import EditProject from './components/EditProject'
import Pagination from '../../components/ui/Pagination'
import ProjectDetails from './components/ProjectDetails'

export default function Projects() {
  const PROJECTS_PER_PAGE = 6
  const [searchQuery, setSearchQuery] = useState('')
  const [filterOpen, setFilterOpen] = useState(false)
  const [createOpen, setCreateOpen] = useState(false)
  const [projectToDelete, setProjectToDelete] = useState(null)
  const [projectToEdit, setProjectToEdit] = useState(null)
  const [projectToView, setProjectToView] = useState(null)
  const [currentPage, setCurrentPage] = useState(1)
  const [activeFilters, setActiveFilters] = useState({
    status: 'All',
    priority: 'All Priorities',
    project: 'All',
  })
  const [projects, setProjects] = useState(() => getProjects())
  const handleCreate = (project) => {
    const newProject = addProject(project)
    setProjects((currentProjects) => [
      newProject,
      ...currentProjects.filter((item) => item.id !== newProject.id),
    ])
    setSearchQuery('')
    setActiveFilters({
      status: 'All',
      priority: 'All Priorities',
      project: 'All',
    })
    setCurrentPage(1)
  }

  const handleDelete = (project) => {
    removeProject(project.id)
    setProjects((currentProjects) =>
      currentProjects.filter((item) => item.id !== project.id),
    )
    setProjectToDelete(null)
    setCurrentPage((page) =>
      Math.min(page, Math.max(1, Math.ceil((projects.length - 1) / PROJECTS_PER_PAGE))),
    )
  }

  const handleEdit = (updatedProject) => {
    updateProject(updatedProject.id, updatedProject)
    setProjects((currentProjects) =>
      currentProjects.map((project) =>
        project.id === updatedProject.id ? updatedProject : project,
      ),
    )
    setProjectToEdit(null)
  }

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    return projects.filter((project) => {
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
  }, [projects, searchQuery, activeFilters])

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
            onClick={() => setCreateOpen(true)}
            className="flex h-12 items-center justify-center rounded-xl bg-primary px-5 text-sm font-medium text-white transition-opacity hover:opacity-90"
          >
            <span className="mr-2 text-lg leading-none">+</span>
            New Project
          </button>
        </div>
      </div>

      {filteredProjects.length > 0 ? (
        <section
          className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3"
          aria-label="Projects"
        >
          {paginatedProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onEdit={setProjectToEdit}
              onDelete={setProjectToDelete}
              onView={setProjectToView}
              onDuplicate={(selectedProject) => console.info('Duplicate project:', selectedProject)}
              onArchive={(selectedProject) => console.info('Archive project:', selectedProject)}
            />
          ))}
        </section>
      ) : (
        <div className="rounded-2xl border border-dashed border-line py-16 text-center text-sm text-slate-500">
          No projects match "{searchQuery}"
        </div>
      )}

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

      {createOpen && (
        <CreateProject
          open
          onClose={() => setCreateOpen(false)}
          onCreate={(project) => {
            handleCreate(project)
            setCreateOpen(false)
          }}
        />
      )}

      <DeleteProject
        open={Boolean(projectToDelete)}
        project={projectToDelete}
        onClose={() => setProjectToDelete(null)}
        onConfirm={handleDelete}
      />

      {projectToEdit && (
        <EditProject
          open
          project={projectToEdit}
          onClose={() => setProjectToEdit(null)}
          onSave={handleEdit}
        />
      )}

      <ProjectDetails
        open={Boolean(projectToView)}
        project={projectToView}
        onClose={() => setProjectToView(null)}
      />
    </>
  )
}
