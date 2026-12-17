import { useState } from 'react'

const DEFAULT_TITLE = ''
const DEFAULT_CATEGORY = 'Work'
const DEFAULT_PRIORITY = 'Medium'

// The form only owns its own field values; the task list stays in App
export default function AddTaskForm({ onAdd }) {
  const [title, setTitle] = useState(DEFAULT_TITLE)
  const [category, setCategory] = useState(DEFAULT_CATEGORY)
  const [priority, setPriority] = useState(DEFAULT_PRIORITY)

  function handleSubmit(e) {
    e.preventDefault()
    if (title.trim() === '') return

    onAdd({ title: title.trim(), category, priority })

    setTitle(DEFAULT_TITLE)
    setCategory(DEFAULT_CATEGORY)
    setPriority(DEFAULT_PRIORITY)
  }

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="New task title"
        aria-label="Task title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <select aria-label="Category" value={category} onChange={(e) => setCategory(e.target.value)}>
        <option value="Work">Work</option>
        <option value="Study">Study</option>
        <option value="Personal">Personal</option>
      </select>
      <select aria-label="Priority" value={priority} onChange={(e) => setPriority(e.target.value)}>
        <option value="High">High</option>
        <option value="Medium">Medium</option>
        <option value="Low">Low</option>
      </select>
      <button type="submit">Add task</button>
    </form>
  )
}
