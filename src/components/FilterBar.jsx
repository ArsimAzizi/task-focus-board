import { FILTER_OPTIONS } from '../constants/tasks.js'

export default function FilterBar({ selectedCategory, onSelect }) {
  return (
    <div className="filters" role="group" aria-label="Filter by category">
      {FILTER_OPTIONS.map((category) => {
        const isActive = category === selectedCategory
        return (
          <button
            key={category}
            type="button"
            className={`chip ${isActive ? 'chip--active' : ''}`.trim()}
            aria-pressed={isActive}
            onClick={() => onSelect(category)}
          >
            {category}
          </button>
        )
      })}
    </div>
  )
}
