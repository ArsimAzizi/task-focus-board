import { useCallback, useEffect, useState } from 'react'
import { createId } from '../utils/tasks.js'

// Versioned so a future change to the task shape can ignore old data instead of crashing
const STORAGE_KEY = 'task-focus-board:tasks:v1'

function isValidTask(task) {
  return (
    task !== null &&
    typeof task === 'object' &&
    (typeof task.id === 'string' || typeof task.id === 'number') &&
    typeof task.title === 'string' &&
    typeof task.category === 'string' &&
    typeof task.priority === 'string' &&
    typeof task.isDone === 'boolean'
  )
}

// Storage can be missing, full, corrupted or blocked (private mode), so every access is guarded
function loadTasks(fallback) {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw === null) return fallback
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) && parsed.every(isValidTask) ? parsed : fallback
  } catch {
    return fallback
  }
}

function saveTasks(tasks) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  } catch {
    // Not fatal: the board keeps working in memory for this session
  }
}

// Owns the task list and every way it can change, persisted to localStorage.
// Callbacks are stable across renders, so memoized task items only re-render when their own task changes.
export function useTasks(initialTasks) {
  // Lazy initializer: storage is read once on mount, not on every render
  const [tasks, setTasks] = useState(() => loadTasks(initialTasks))

  useEffect(() => {
    saveTasks(tasks)
  }, [tasks])

  const addTask = useCallback(({ title, category, priority }) => {
    const trimmed = title.trim()
    if (!trimmed) return
    setTasks((prev) => [...prev, { id: createId(), title: trimmed, category, priority, isDone: false }])
  }, [])

  const toggleTask = useCallback((id) => {
    setTasks((prev) => prev.map((task) => (task.id === id ? { ...task, isDone: !task.isDone } : task)))
  }, [])

  const renameTask = useCallback((id, title) => {
    const trimmed = title.trim()
    if (!trimmed) return
    setTasks((prev) => prev.map((task) => (task.id === id ? { ...task, title: trimmed } : task)))
  }, [])

  const deleteTask = useCallback((id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id))
  }, [])

  const clearCompleted = useCallback(() => {
    setTasks((prev) => prev.filter((task) => !task.isDone))
  }, [])

  return { tasks, addTask, toggleTask, renameTask, deleteTask, clearCompleted }
}
