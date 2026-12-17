import { useState } from 'react'
import './App.css'
import Header from './components/Header.jsx'
import AddTaskForm from './components/AddTaskForm.jsx'
import StatsBar from './components/StatsBar.jsx'
import FilterBar from './components/FilterBar.jsx'
import TaskCard from './components/TaskCard.jsx'
import { initialTasks } from './data/initialTasks.js'

export default function App() {
  const [tasks, setTasks] = useState(initialTasks)
  const [selectedCategory, setSelectedCategory] = useState('All')

  function toggleTask(id) {
    setTasks((prevTasks) =>
      prevTasks.map((task) => (task.id === id ? { ...task, isDone: !task.isDone } : task))
    )
  }

  function addTask({ title, category, priority }) {
    const newTask = { id: Date.now(), title, category, priority, isDone: false }
    setTasks((prevTasks) => [...prevTasks, newTask])
  }

  function deleteTask(id) {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id))
  }

  function renameTask(id, newTitle) {
    if (newTitle.trim() === '') return
    setTasks((prevTasks) =>
      prevTasks.map((task) => (task.id === id ? { ...task, title: newTitle.trim() } : task))
    )
  }

  // Derived during render, never stored in state
  const visibleTasks =
    selectedCategory === 'All'
      ? tasks
      : tasks.filter((task) => task.category === selectedCategory)

  return (
    <div className="board">
      <Header />
      <AddTaskForm onAdd={addTask} />
      <StatsBar tasks={tasks} />
      <FilterBar selectedCategory={selectedCategory} onSelect={setSelectedCategory} />
      {visibleTasks.map((task) => (
        <TaskCard
          key={task.id}
          title={task.title}
          category={task.category}
          priority={task.priority}
          isDone={task.isDone}
          onToggle={() => toggleTask(task.id)}
          onDelete={() => deleteTask(task.id)}
          onRename={(newTitle) => renameTask(task.id, newTitle)}
        />
      ))}
    </div>
  )
}
