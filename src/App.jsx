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
  const [searchText, setSearchText] = useState('')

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

  // One setTasks call removes every finished task
  function clearCompleted() {
    setTasks((prevTasks) => prevTasks.filter((task) => task.isDone !== true))
  }

  // Derived during render, never stored in state: category filter and search applied together
  const query = searchText.trim().toLowerCase()
  const visibleTasks = tasks.filter(
    (task) =>
      (selectedCategory === 'All' || task.category === selectedCategory) &&
      task.title.toLowerCase().includes(query)
  )

  return (
    <div className="board">
      <Header />
      <AddTaskForm onAdd={addTask} />
      <StatsBar tasks={tasks} />
      <div className="toolbar">
        <input
          type="search"
          placeholder="Search tasks"
          aria-label="Search tasks"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />
        <button type="button" onClick={clearCompleted}>
          Clear completed
        </button>
      </div>
      <FilterBar selectedCategory={selectedCategory} onSelect={setSelectedCategory} />
      {tasks.length === 0 && <p className="empty">The board is empty. Add a task to get started.</p>}
      {tasks.length > 0 && visibleTasks.length === 0 && (
        <p className="empty">No tasks match this filter or search.</p>
      )}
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
