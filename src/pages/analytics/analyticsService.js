const colors = ['#2563EB', '#0EA5E9', '#8B5CF6', '#10B981', '#F59E0B', '#EC4899', '#64748B']

function toDate(value) {
  if (!value) return null
  const date = value?.toDate ? value.toDate() : new Date(value)
  return Number.isNaN(date.getTime()) ? null : date
}

function isComplete(task) {
  return ['completed', 'done'].includes(String(task.status || '').toLowerCase())
}

function getMonthKey(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`
}

export function getAnalyticsData(tasks) {
  const completedTasks = tasks.filter(isComplete)
  const completionRate = tasks.length
    ? Math.round((completedTasks.length / tasks.length) * 100)
    : 0
  const months = []

  for (let offset = 5; offset >= 0; offset--) {
    const date = new Date()
    date.setDate(1)
    date.setMonth(date.getMonth() - offset)
    months.push({
      key: getMonthKey(date),
      month: date.toLocaleString('en-US', { month: 'short' }),
      created: 0,
      completed: 0,
    })
  }

  const monthByKey = new Map(months.map((month) => [month.key, month]))
  const categories = new Map()

  tasks.forEach((task) => {
    const createdAt = toDate(task.createdAt)
    if (createdAt) {
      const month = monthByKey.get(getMonthKey(createdAt))
      if (month) month.created++
    }

    if (isComplete(task)) {
      const completedAt = toDate(task.updatedAt)
      if (completedAt) {
        const month = monthByKey.get(getMonthKey(completedAt))
        if (month) month.completed++
      }
    }

    const category = String(task.category || 'Uncategorized').trim() || 'Uncategorized'
    categories.set(category, (categories.get(category) || 0) + 1)
  })

  const overdueTasks = tasks.filter((task) => {
    const dueDate = toDate(task.dueDate)
    return dueDate && dueDate < new Date() && !isComplete(task)
  })

  const weekdayCounts = Array.from({ length: 7 }, (_, day) => ({
    day: new Date(2024, 0, 7 + day).toLocaleString('en-US', { weekday: 'short' }),
    count: 0,
    color: colors[day],
  }))

  completedTasks.forEach((task) => {
    const completedAt = toDate(task.updatedAt)
    if (completedAt) weekdayCounts[completedAt.getDay()].count++
  })

  const completedCount = weekdayCounts.reduce((sum, item) => sum + item.count, 0)
  const productivity = completedCount
    ? weekdayCounts
      .filter((item) => item.count)
      .map(({ day, count, color }) => ({
        day,
        count,
        color,
        value: Math.round((count / completedCount) * 100),
      }))
    : []

  return {
    stats: [
      { title: 'Task Completion Rate', value: `${completionRate}%`, variant: 'green' },
      { title: 'Average Response Time', value: '—', variant: 'blue' },
      { title: 'Team Velocity', value: '—', variant: 'indigo' },
      { title: 'Sprint Success Rate', value: '—', variant: 'rose' },
    ],
    monthlyProgress: months.map(({ month, created, completed }) => ({
      month, created, completed,
    })),
    categories: [...categories].map(([category, count]) => ({ category, count })),
    insights: [
      {
        id: 'completion',
        type: 'trophy',
        title: `Task Completion Rate: ${completionRate}%`,
        description: `${completedTasks.length} completed out of ${tasks.length} tasks.`,
        bgColor: 'bg-blue-50 dark:bg-blue-950/40',
        iconColor: 'text-blue-600 dark:text-blue-400',
      },
      {
        id: 'overdue',
        type: 'warning',
        title: `${overdueTasks.length} Overdue Tasks`,
        description: 'Tasks past their due date that are not completed.',
        bgColor: 'bg-amber-50 dark:bg-amber-950/40',
        iconColor: 'text-amber-600 dark:text-amber-400',
      },
      {
        id: 'active',
        type: 'trend',
        title: `${tasks.length - completedTasks.length} Active Tasks`,
        description: 'Tasks not marked as completed.',
        bgColor: 'bg-emerald-50 dark:bg-emerald-950/40',
        iconColor: 'text-emerald-600 dark:text-emerald-400',
      },
    ],
    productivity,
  }
}
