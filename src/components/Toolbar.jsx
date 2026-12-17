import Button from './ui/Button.jsx'

export default function Toolbar({ searchText, onSearchChange, completedCount, onClearCompleted }) {
  return (
    <div className="toolbar">
      <input
        className="field toolbar__search"
        type="search"
        placeholder="Search tasks"
        aria-label="Search tasks"
        value={searchText}
        onChange={(e) => onSearchChange(e.target.value)}
      />
      <Button onClick={onClearCompleted} disabled={completedCount === 0}>
        Clear completed{completedCount > 0 && ` (${completedCount})`}
      </Button>
    </div>
  )
}
