import './App.css'

// Four hardcoded tasks: all 3 priorities, all 3 categories, 1 done and 3 not done
const initialTasks = [
  { id: 1, title: 'Finish React challenge', category: 'Study', priority: 'High', isDone: false },
  { id: 2, title: 'Send weekly report', category: 'Work', priority: 'Medium', isDone: true },
  { id: 3, title: 'Review pull requests', category: 'Work', priority: 'Low', isDone: false },
  { id: 4, title: 'Go to the gym', category: 'Personal', priority: 'High', isDone: false },
]

const PRIORITY_COLORS = { High: 'red', Medium: '#eab308', Low: 'green' }

function Header() {
  const today = new Date().toLocaleDateString(undefined, {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return (
    <header className="header">
      <h1>Task &amp; Focus Board</h1>
      <p>{today}</p>
    </header>
  )
}

function TaskCard({ title, category, priority, isDone }) {
  const color = PRIORITY_COLORS[priority] ?? 'gray'

  return (
    <div className="task-card">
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

export default function App() {
  return (
    <div className="board">
      <Header />
      {initialTasks.map((task) => (
        <TaskCard
          key={task.id}
          title={task.title}
          category={task.category}
          priority={task.priority}
          isDone={task.isDone}
        />
      ))}
    </div>
  )
}
