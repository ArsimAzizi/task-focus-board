function Stat({ label, value }) {
  return (
    <div className="stat">
      <span className="stat__value">{value}</span>
      <span className="stat__label">{label}</span>
    </div>
  )
}

export default function StatsBar({ stats }) {
  const { total, completed, highRemaining, percentComplete } = stats

  return (
    <section className="stats" aria-label="Task statistics">
      <div className="stats__grid">
        <Stat label="Total" value={total} />
        <Stat label="Completed" value={completed} />
        <Stat label="High priority left" value={highRemaining} />
      </div>
      <div
        className="progress"
        role="progressbar"
        aria-label="Tasks completed"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percentComplete}
      >
        <div className="progress__bar" style={{ width: `${percentComplete}%` }} />
      </div>
    </section>
  )
}
