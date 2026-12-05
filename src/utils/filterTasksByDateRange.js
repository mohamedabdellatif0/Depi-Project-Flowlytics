export function filterTasksByDateRange(tasks, rangeKey) {
  const now = new Date()
  const start = new Date(now)

  if (rangeKey === 'this-month') {
    start.setDate(1)
    start.setHours(0, 0, 0, 0)
  } else {
    const days = Number.parseInt(rangeKey, 10)
    if (!Number.isInteger(days)) {
      throw new Error(`Unsupported task date range: ${rangeKey}`)
    }
    start.setDate(start.getDate() - days)
  }

  return tasks.filter((task) => {
    const createdAt = typeof task.createdAt?.toDate === 'function'
      ? task.createdAt.toDate()
      : new Date(task.createdAt)

    return !Number.isNaN(createdAt.getTime()) && createdAt >= start && createdAt <= now
  })
}
