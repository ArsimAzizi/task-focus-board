import { useState } from 'react'
import Button from './ui/Button.jsx'
import Select from './ui/Select.jsx'
import { CATEGORIES, DEFAULT_CATEGORY, DEFAULT_PRIORITY, PRIORITIES } from '../constants/tasks.js'

// The form only owns its own field values; the task list stays in useTasks
export default function AddTaskForm({ onAdd }) {
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState(DEFAULT_CATEGORY)
  const [priority, setPriority] = useState(DEFAULT_PRIORITY)

  const canSubmit = title.trim() !== ''

  function handleSubmit(e) {
    e.preventDefault()
    if (!canSubmit) return

    onAdd({ title, category, priority })

    setTitle('')
    setCategory(DEFAULT_CATEGORY)
    setPriority(DEFAULT_PRIORITY)
  }

  return (
    <form className="add-form panel" onSubmit={handleSubmit}>
      <input
        className="field add-form__title"
        type="text"
        placeholder="What needs to be done?"
        aria-label="Task title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <Select label="Category" options={CATEGORIES} value={category} onChange={setCategory} />
      <Select label="Priority" options={PRIORITIES} value={priority} onChange={setPriority} />
      <Button type="submit" variant="primary" disabled={!canSubmit}>
        Add task
      </Button>
    </form>
  )
}
