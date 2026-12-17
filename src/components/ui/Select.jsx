export default function Select({ label, options, value, onChange, className = '', ...props }) {
  return (
    <select
      className={`field ${className}`.trim()}
      aria-label={label}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      {...props}
    >
      {options.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
  )
}
