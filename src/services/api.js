const BASE_URL = import.meta.env.VITE_API_URL ?? '/api'

// خليها true لتجربة الشات ببيانات تجريبية
const USE_SEED_DATA = true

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

// Messages

const swatch = (color) =>
  'data:image/svg+xml,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="80" height="64"><rect width="80" height="64" fill="${color}"/></svg>`
  )

const contactsDb = [
  { id: 1, name: 'Sarah Johnson', email: 'sarah.johnson@example.com', online: true },
  { id: 2, name: 'Mark Chen', email: 'mark.chen@example.com', online: false },
  { id: 3, name: 'Emily Davis', email: 'emily.davis@example.com', online: true },
  { id: 4, name: 'Michael Brown', email: 'michael.brown@example.com', online: true },
  { id: 5, name: 'Nora Saleh', email: 'nora.saleh@example.com', online: false },
  { id: 6, name: 'Omar Hassan', email: 'omar.hassan@example.com', online: true },
  { id: 7, name: 'Leila Mostafa', email: 'leila.mostafa@example.com', online: false },
  { id: 8, name: 'Adam Khaled', email: 'adam.khaled@example.com', online: true },
  { id: 9, name: 'Youssef Omar', email: 'youssef.omar@example.com', online: false },
]

let nextMessageId = 100
const msg = (isMine, text, minutes, attachments = []) => ({
  id: nextMessageId++,
  isMine,
  text,
  createdAt: ago(minutes),
  attachments,
})

const messagesDb = USE_SEED_DATA
  ? {
      1: [
        msg(false, 'Hi! I wanted to update you on the database schema changes', 12),
        msg(true, 'Great! What are the main changes?', 10),
        msg(
          false,
          'I added indexes on the tasks table and split the users table',
          7,
        ),
        msg(true, 'Looks good, thanks for the update', 6),
        msg(false, "I've completed the database schema changes", 5),
      ],
      2: [
        msg(true, 'Are we still on for the design review today?', 90),
        msg(false, 'Can we move the review to tomorrow?', 42),
        msg(false, 'I still need to finish the mockups', 40),
      ],
      3: [
        msg(false, 'Hey! Quick question about the dashboard cards', 130),
        msg(true, 'Sure, go ahead', 125),
        msg(false, 'The new designs are ready for your review', 90),
      ],
      4: [
        msg(false, 'The login bug is fixed on my branch', 200),
        msg(true, 'Awesome, please open a pull request', 190),
        msg(false, "Thanks! I'll push the fix this afternoon", 180),
      ],
      5: [
        msg(true, 'How is the sprint going?', 340),
        msg(false, 'Almost done, just two tasks left', 320),
        msg(false, 'Could you share the sprint report?', 300),
      ],
      6: [
        msg(true, 'Can you send me the meeting notes?', 1600),
        msg(false, 'Meeting notes are in the shared folder', 1500),
      ],
      7: [
        msg(false, 'The launch went really well today', 3100),
        msg(true, 'Amazing, congrats to the whole team!', 3050),
        msg(false, 'Great work on the launch! 🎉', 3000),
      ],
    }
  : {}

const unreadSeed = { 2: 2, 3: 1, 5: 3 }

const lastOf = (id) => {
  const last = messagesDb[id].at(-1)
  return {
    text: last.text || `📎 ${last.attachments[0].name}`,
    createdAt: last.createdAt,
  }
}

let conversationsDb = USE_SEED_DATA
  ? Object.keys(messagesDb).map((key) => {
      const id = Number(key)
      const contact = contactsDb.find((c) => c.id === id)
      return { ...contact, unread: unreadSeed[id] ?? 0, lastMessage: lastOf(id) }
    })
  : []

function buildMessage({ text, files = [] }) {
  return {
    id: nextMessageId++,
    isMine: true,
    text,
    createdAt: new Date().toISOString(),
    attachments: files.map((file) => ({
      name: file.name,
      url: URL.createObjectURL(file),
      isImage: file.type.startsWith('image/'),
    })),
  }
}

export async function getUnreadCount() {
  // return request('/conversations/unread-count')
  const conversations = await getConversations()
  const count = conversations
    .filter((c) => !c.muted && !c.archived)
    .reduce((sum, c) => sum + c.unread, 0)
  return { count }
}

// GET /contacts
export async function getContacts() {
  // return request('/contacts')
  await wait(250)
  return [...contactsDb]
}

// GET /conversations
export async function getConversations() {
  // return request('/conversations')
  await wait()
  return [...conversationsDb].sort(
    (a, b) => new Date(b.lastMessage.createdAt) - new Date(a.lastMessage.createdAt)
  )
}

// PATCH /conversations/:id   body: { unread?, muted?, archived? }
export async function updateConversation(id, patch) {
  // return request(`/conversations/${id}`, { method: 'PATCH', body: JSON.stringify(patch) })
  await wait(200)
  conversationsDb = conversationsDb.map((c) => (c.id === id ? { ...c, ...patch } : c))
  return conversationsDb.find((c) => c.id === id)
}

// GET /conversations/:id/messages
export async function getMessages(conversationId) {
  // return request(`/conversations/${conversationId}/messages`)
  await wait(300)
  return messagesDb[conversationId] ?? []
}

// POST /conversations/:id/messages  (multipart/form-data: text + files[])
export async function sendMessage(conversationId, { text, files = [] }) {
  // const body = new FormData()
  // body.append('text', text)
  // files.forEach((file) => body.append('files', file))
  // return request(`/conversations/${conversationId}/messages`, { method: 'POST', body, headers: {} })
  await wait(300)

  const message = buildMessage({ text, files })

  messagesDb[conversationId] = [...(messagesDb[conversationId] ?? []), message]
  conversationsDb = conversationsDb.map((c) =>
    c.id === conversationId
      ? { ...c, lastMessage: { text: text || `📎 ${files[0].name}`, createdAt: message.createdAt } }
      : c
  )

  return message
}

export async function startConversation(contactId, { text }) {
  // return request('/conversations', { method: 'POST', body: JSON.stringify({ contactId, text }) })
  await wait(300)

  const contact = contactsDb.find((c) => c.id === contactId)
  if (!contact) throw new Error('This contact no longer exists')

  const message = buildMessage({ text })
  messagesDb[contactId] = [...(messagesDb[contactId] ?? []), message]

  const lastMessage = { text, createdAt: message.createdAt }
  const existing = conversationsDb.find((c) => c.id === contactId)
  const conversation = { ...contact, unread: 0, ...existing, lastMessage }

  conversationsDb = [conversation, ...conversationsDb.filter((c) => c.id !== contactId)]

  return conversation
}