import TaskItem from './TaskItem.jsx'

export default function TaskList({ tasks, isBoardEmpty, onToggle, onRename, onDelete }) {
  if (isBoardEmpty) {
    return <p className="empty">The board is empty. Add a task to get started.</p>
  }

  if (tasks.length === 0) {
    return <p className="empty">No tasks match this filter or search.</p>
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} onToggle={onToggle} onRename={onRename} onDelete={onDelete} />
      ))}
    </ul>
  )
}
