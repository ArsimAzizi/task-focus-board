export default function Header() {
  const today = new Date().toLocaleDateString(undefined, {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return (
    <header className="header">
      <h1>Task &amp; Focus Board</h1>
      <p>{today}</p>
    </header>
  )
}
