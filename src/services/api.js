const BASE_URL = import.meta.env.VITE_API_URL ?? '/api'

const wait = (ms = 400) => new Promise((resolve) => setTimeout(resolve, ms))
const ago = (minutes) => new Date(Date.now() - minutes * 60000).toISOString()


export async function request(path, options = {}) {
  const response = await fetch(`${BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  })

  if (!response.ok) {
    const body = await response.json().catch(() => ({}))
    throw new Error(body.message || 'Something went wrong, please try again')
  }

  return response.status === 204 ? null : response.json()
}

// User & Notifications

// GET /me
export async function getCurrentUser() {
  // return request('/me')
  await wait(200)
  return { id: 1, name: 'Mohamed Abdellatif' }
}

// GET /notifications
export async function getNotifications() {
  // return request('/notifications')
  await wait(300)
  return [
    { id: 1, text: 'Sarah assigned you a task', createdAt: ago(10) },
    { id: 2, text: 'Project Website Redesign is at risk', createdAt: ago(60) },
    { id: 3, text: 'Monthly report is ready', createdAt: ago(1500) },
  ]
}

// Dashboard

// GET /dashboard/stats
export async function getDashboardStats() {
  // return request('/dashboard/stats')
  await wait()
  return { activeProjects: 156, utilizationRate: 82, averageTimeDays: 2.4, atRiskProjects: 3 }
}


// GET /dashboard/task-status
export async function getTaskStatus() {
  // return request('/dashboard/task-status')
  await wait()
  return { inProgress: 67, completed: 24, overdue: 9 }
}

// GET /dashboard/task-priority
export async function getTaskPriority() {
  // return request('/dashboard/task-priority')
  await wait()
  return { high: 40, medium: 26, low: 18 }
}

// GET /dashboard/team-activity
export async function getTeamActivity() {
  // return request('/dashboard/team-activity')
  await wait()
  return {
    productivity: 63,
    changeVsLastWeek: 8,

    slots: [
      { time: '10.00', levels: [1, 0, 2, 2, 2, 2, 2] },
      { time: '09.30', levels: [0, 2, 1, 2, 2, 2, 2] },
      { time: '09.00', levels: [0, 2, 2, 2, 2, 2, 2] },
      { time: '08.30', levels: [1, 2, 2, 2, 2, 1, 1] },
      { time: '08.00', levels: [0, 2, 2, 2, 0, 0, 0] },
    ],
  }
}

// GET /dashboard/project-overview
export async function getProjectOverview() {
  // return request('/dashboard/project-overview')
  await wait()
  return {
    project: { id: 1, name: 'Website Redesign' },
    members: [
      { id: 1, name: 'Mark Chen', role: 'Product Manager', activeWork: 12, overdue: 5, status: 'On Track' },
      { id: 2, name: 'Emily Davis', role: 'UX Researcher', activeWork: 10, overdue: 2, status: 'Under Pressure' },
      { id: 3, name: 'John Smith', role: 'Frontend Developer', activeWork: 15, overdue: 4, status: 'Sustained' },
      { id: 4, name: 'Linda Johnson', role: 'Backend Developer', activeWork: 9, overdue: 1, status: 'Overloaded' },
      { id: 5, name: 'Michael Brown', role: 'QA Specialist', activeWork: 20, overdue: 6, status: 'Balanced' },
    ],
  }
}

/* ───────────── Auth ───────────── */

// POST /auth/logout
// Backend: invalidate the session/token here. Until then we only clear what the browser stores.
export async function logout() {
  // await request('/auth/logout', { method: 'POST' })
  await wait(300)
  localStorage.removeItem('flowlytics_token')
  localStorage.removeItem('flowlytics_user')
}
