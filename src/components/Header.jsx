const DATE_FORMAT = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }

export default function Header() {
  const today = new Date().toLocaleDateString(undefined, DATE_FORMAT)

  return (
    <header className="header">
      <h1>Task &amp; Focus Board</h1>
      <p className="header__date">{today}</p>
    </header>
  )
}
