// Every number is derived from tasks during render; none of it is stored in state
export default function StatsBar({ tasks }) {
  const total = tasks.length
  const completed = tasks.filter((task) => task.isDone).length
  const highRemaining = tasks.filter((task) => task.priority === 'High' && !task.isDone).length

  return (
    <div className="stats">
      <span>Total: {total}</span>
      <span>Completed: {completed}</span>
      <span>High priority left: {highRemaining}</span>
    </div>
  )
}
