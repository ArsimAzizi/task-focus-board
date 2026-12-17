import { ALL_CATEGORIES } from '../constants/tasks.js'

// randomUUID is only available in secure contexts (https / localhost), so keep a fallback
export function createId() {
  return globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`
}

// Category filter and search applied together; derived during render, never stored in state
export function filterTasks(tasks, { category, query }) {
  const normalizedQuery = query.trim().toLowerCase()
  return tasks.filter(
    (task) =>
      (category === ALL_CATEGORIES || task.category === category) &&
      task.title.toLowerCase().includes(normalizedQuery)
  )
}

export function getTaskStats(tasks) {
  let completed = 0
  let highRemaining = 0
  for (const task of tasks) {
    if (task.isDone) completed++
    else if (task.priority === 'High') highRemaining++
  }
  const total = tasks.length
  const percentComplete = total === 0 ? 0 : Math.round((completed / total) * 100)
  return { total, completed, highRemaining, percentComplete }
}
