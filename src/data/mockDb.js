export const projectsDb = [
  {
    id: 1,
    name: 'Website Redesign',
    progress: 75,
    dueDate: '2026-12-18',
    priority: 'High',
    status: 'In Progress',
    assignees: [
      { name: 'Mohamed Ali', initials: 'MA', color: 'bg-slate-700' },
      { name: 'Sarah Ahmed', initials: 'SA', color: 'bg-primary' },
      { name: 'Omar Hassan', initials: 'OH', color: 'bg-amber-600' },
    ],
  },
  {
    id: 2,
    name: 'Mobile App Launch',
    progress: 48,
    dueDate: '2027-01-09',
    priority: 'Medium',
    status: 'In Progress',
    assignees: [
      { name: 'Nora Saleh', initials: 'NS', color: 'bg-emerald-600' },
      { name: 'Adam Khaled', initials: 'AK', color: 'bg-violet-600' },
    ],
  },
  {
    id: 3,
    name: 'Marketing Campaign',
    progress: 92,
    dueDate: '2026-12-02',
    priority: 'Low',
    status: 'In Progress',
    assignees: [
      { name: 'Sara Ibrahim', initials: 'SI', color: 'bg-pink-600' },
      { name: 'Youssef Omar', initials: 'YO', color: 'bg-sky-600' },
      { name: 'Leila Mostafa', initials: 'LM', color: 'bg-orange-600' },
    ],
  },
  {
    id: 4,
    name: 'Customer Portal',
    progress: 36,
    dueDate: '2027-02-14',
    priority: 'High',
    assignees: [
      { name: 'Omar Hassan', initials: 'OH', color: 'bg-amber-600' },
      { name: 'Mohamed Ali', initials: 'MA', color: 'bg-slate-700' },
    ],
    status: 'In Progress',
  },
  {
    id: 5,
    name: 'Analytics Dashboard',
    progress: 64,
    dueDate: '2027-01-22',
    priority: 'Medium',
    status: 'In Progress',
    assignees: [
      { name: 'Adam Khaled', initials: 'AK', color: 'bg-violet-600' },
      { name: 'Nora Saleh', initials: 'NS', color: 'bg-emerald-600' },
    ],
  },
  {
    id: 6,
    name: 'Design System',
    progress: 81,
    dueDate: '2026-12-28',
    priority: 'Low',
    status: 'In Progress',
    assignees: [
      { name: 'Leila Mostafa', initials: 'LM', color: 'bg-orange-600' },
      { name: 'Sara Ibrahim', initials: 'SI', color: 'bg-pink-600' },
    ],
  },
  {
    id: 7,
    name: 'Website Redesign',
    progress: 75,
    dueDate: '2026-12-18',
    priority: 'High',
    status: 'In Progress',
    assignees: [
      { name: 'Mohamed Ali', initials: 'MA', color: 'bg-slate-700' },
      { name: 'Sarah Ahmed', initials: 'SA', color: 'bg-primary' },
      { name: 'Omar Hassan', initials: 'OH', color: 'bg-amber-600' },
    ],
  },
  {
    id: 8,
    name: 'Website Redesign',
    progress: 75,
    dueDate: '2026-12-18',
    priority: 'High',
    status: 'In Progress',
    assignees: [
      { name: 'Mohamed Ali', initials: 'MA', color: 'bg-slate-700' },
      { name: 'Sarah Ahmed', initials: 'SA', color: 'bg-primary' },
      { name: 'Omar Hassan', initials: 'OH', color: 'bg-amber-600' },
    ],
  },
  {
    id: 9,
    name: 'Website Redesign',
    progress: 75,
    dueDate: '2026-12-18',
    priority: 'High',
    status: 'In Progress',
    assignees: [
      { name: 'Mohamed Ali', initials: 'MA', color: 'bg-slate-700' },
      { name: 'Sarah Ahmed', initials: 'SA', color: 'bg-primary' },
      { name: 'Omar Hassan', initials: 'OH', color: 'bg-amber-600' },
    ],
  },
  {
    id: 10,
    name: 'Website Redesign',
    progress: 75,
    dueDate: '2026-12-18',
    priority: 'High',
    status: 'In Progress',
    assignees: [
      { name: 'Mohamed Ali', initials: 'MA', color: 'bg-slate-700' },
      { name: 'Sarah Ahmed', initials: 'SA', color: 'bg-primary' },
      { name: 'Omar Hassan', initials: 'OH', color: 'bg-amber-600' },
    ],
  },
  {
    id: 11,
    name: 'Website Redesign',
    progress: 75,
    dueDate: '2026-12-18',
    priority: 'High',
    status: 'In Progress',
    assignees: [
      { name: 'Mohamed Ali', initials: 'MA', color: 'bg-slate-700' },
      { name: 'Sarah Ahmed', initials: 'SA', color: 'bg-primary' },
      { name: 'Omar Hassan', initials: 'OH', color: 'bg-amber-600' },
    ],
  },
]

export function getProjects() {
  return projectsDb
}

export function addProject(project) {
  const newProject = {
    id: Math.max(0, ...projectsDb.map((item) => item.id)) + 1,
    progress: 0,
    priority: 'Medium',
    dueDate: project.dueDate,
    description: '',
    assignees: [
      {
        name: project.owner,
        initials: project.owner
          .split(' ')
          .map((name) => name[0])
          .join('')
          .slice(0, 2)
          .toUpperCase(),
        color: 'bg-primary',
      },
    ],
    ...project,
  }

  projectsDb.unshift(newProject)
  return newProject
}

export function removeProject(projectId) {
  const projectIndex = projectsDb.findIndex((project) => project.id === projectId)
  if (projectIndex === -1) return null

  return projectsDb.splice(projectIndex, 1)[0]
}

export function updateProject(projectId, updates) {
  const project = projectsDb.find((item) => item.id === projectId)
  if (!project) return null

  Object.assign(project, updates)
  return project
}
