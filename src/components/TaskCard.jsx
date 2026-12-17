const PRIORITY_COLORS = { High: 'red', Medium: '#eab308', Low: 'green' }

export default function TaskCard({ title, category, priority, isDone, onToggle }) {
  const color = PRIORITY_COLORS[priority] ?? 'gray'

  return (
    <div className="task-card">
      <input type="checkbox" checked={isDone} onChange={onToggle} aria-label={`Mark "${title}" done`} />
      <h3 className="task-title" style={{ textDecoration: isDone ? 'line-through' : 'none' }}>
        {title}
      </h3>
      <span className="category">{category}</span>
      <span className="badge" style={{ color: color, border: `2px solid ${color}` }}>
        {priority}
      </span>
    </div>
  )
}
