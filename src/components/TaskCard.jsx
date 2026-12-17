import { useState } from 'react'

const PRIORITY_COLORS = { High: 'red', Medium: '#eab308', Low: 'green' }

export default function TaskCard({ title, category, priority, isDone, onToggle, onDelete, onRename }) {
  const color = PRIORITY_COLORS[priority] ?? 'gray'

  // Edit mode only lives inside this card; the saved title lives in App
  const [isEditing, setIsEditing] = useState(false)
  const [draftTitle, setDraftTitle] = useState(title)

  function startEditing() {
    setDraftTitle(title)
    setIsEditing(true)
  }

  function handleSave(e) {
    e.preventDefault()
    if (draftTitle.trim() === '') return
    onRename(draftTitle.trim())
    setIsEditing(false)
  }

  return (
    <div className="task-card">
      <input type="checkbox" checked={isDone} onChange={onToggle} aria-label={`Mark "${title}" done`} />

      {isEditing ? (
        <form className="edit-form" onSubmit={handleSave}>
          <input
            className="edit-input"
            type="text"
            aria-label="Edit task title"
            value={draftTitle}
            onChange={(e) => setDraftTitle(e.target.value)}
            autoFocus
          />
          <button type="submit">Save</button>
        </form>
      ) : (
        <h3 className="task-title" style={{ textDecoration: isDone ? 'line-through' : 'none' }}>
          {title}
        </h3>
      )}

      <span className="category">{category}</span>
      <span className="badge" style={{ color: color, border: `2px solid ${color}` }}>
        {priority}
      </span>

      {!isEditing && (
        <button type="button" onClick={startEditing}>
          Edit
        </button>
      )}
      <button type="button" onClick={onDelete}>
        Delete
      </button>
    </div>
  )
}
