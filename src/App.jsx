import { useState } from 'react'
import './App.css'
import Header from './components/Header.jsx'
import AddTaskForm from './components/AddTaskForm.jsx'
import StatsBar from './components/StatsBar.jsx'
import Toolbar from './components/Toolbar.jsx'
import FilterBar from './components/FilterBar.jsx'
import TaskList from './components/TaskList.jsx'
import { ALL_CATEGORIES } from './constants/tasks.js'
import { initialTasks } from './data/initialTasks.js'
import { useTasks } from './hooks/useTasks.js'
import { filterTasks, getTaskStats } from './utils/tasks.js'

export default function App() {
  const { tasks, addTask, toggleTask, renameTask, deleteTask, clearCompleted } = useTasks(initialTasks)
  const [selectedCategory, setSelectedCategory] = useState(ALL_CATEGORIES)
  const [searchText, setSearchText] = useState('')

  // Derived during render, never stored in state
  const stats = getTaskStats(tasks)
  const visibleTasks = filterTasks(tasks, { category: selectedCategory, query: searchText })

  return (
    <main className="board">
      <Header />
      <AddTaskForm onAdd={addTask} />
      <StatsBar stats={stats} />
      <Toolbar
        searchText={searchText}
        onSearchChange={setSearchText}
        completedCount={stats.completed}
        onClearCompleted={clearCompleted}
      />
      <FilterBar selectedCategory={selectedCategory} onSelect={setSelectedCategory} />
      <TaskList
        tasks={visibleTasks}
        isBoardEmpty={tasks.length === 0}
        onToggle={toggleTask}
        onRename={renameTask}
        onDelete={deleteTask}
      />
    </main>
  )
}
