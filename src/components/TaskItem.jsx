import { memo, useState } from 'react'
import Button from './ui/Button.jsx'
import PriorityBadge from './ui/PriorityBadge.jsx'

// Memoized: with stable callbacks from useTasks, typing in search or editing
// another task does not re-render this one.
function TaskItem({ task, onToggle, onRename, onDelete }) {
  const { id, title, category, priority, isDone } = task

  // Edit mode only lives inside this item; the saved title lives in useTasks
  const [isEditing, setIsEditing] = useState(false)
  const [draftTitle, setDraftTitle] = useState(title)
  const canSave = draftTitle.trim() !== ''

  function startEditing() {
    setDraftTitle(title)
    setIsEditing(true)
  }

  function cancelEditing() {
    setIsEditing(false)
  }

  function handleSave(e) {
    e.preventDefault()
    if (!canSave) return
    onRename(id, draftTitle)
    setIsEditing(false)
  }

  function handleEditKeyDown(e) {
    if (e.key === 'Escape') cancelEditing()
  }

  return (
    <li className={`task ${isDone ? 'task--done' : ''}`.trim()}>
      <input
        className="task__check"
        type="checkbox"
        checked={isDone}
        onChange={() => onToggle(id)}
        aria-label={`Mark "${title}" as ${isDone ? 'not done' : 'done'}`}
      />

      {isEditing ? (
        <form className="task__edit" onSubmit={handleSave}>
          <input
            className="field"
            type="text"
            aria-label="Edit task title"
            value={draftTitle}
            onChange={(e) => setDraftTitle(e.target.value)}
            onKeyDown={handleEditKeyDown}
            autoFocus
          />
          <Button type="submit" variant="primary" disabled={!canSave}>
            Save
          </Button>
          <Button onClick={cancelEditing}>Cancel</Button>
        </form>
      ) : (
        <span className="task__title">{title}</span>
      )}

      <div className="task__meta">
        <span className="tag">{category}</span>
        <PriorityBadge priority={priority} />
      </div>

      <div className="task__actions">
        {!isEditing && (
          <Button variant="ghost" onClick={startEditing} aria-label={`Edit "${title}"`}>
            Edit
          </Button>
        )}
        <Button variant="danger" onClick={() => onDelete(id)} aria-label={`Delete "${title}"`}>
          Delete
        </Button>
      </div>
    </li>
  )
}

export default memo(TaskItem)
