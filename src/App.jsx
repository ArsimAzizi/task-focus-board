import './App.css'
import Header from './components/Header.jsx'
import TaskCard from './components/TaskCard.jsx'
import { initialTasks } from './data/initialTasks.js'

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
