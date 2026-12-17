// Labels must match the task category values exactly
const FILTERS = ['All', 'Work', 'Study', 'Personal']

export default function FilterBar({ selectedCategory, onSelect }) {
  return (
    <div className="filters">
      {FILTERS.map((category) => (
        <button
          key={category}
          type="button"
          className={category === selectedCategory ? 'active' : ''}
          onClick={() => onSelect(category)}
        >
          {category}
        </button>
      ))}
    </div>
  )
}
