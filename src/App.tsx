import { useCountdown } from './hooks/useCountdown'
import { useSeedEntries } from './hooks/useSeedEntries'
import { SeedCard } from './components/SeedCard'
import { SeedForm } from './components/SeedForm'

function App() {
  const { seeds, addSeed, markSprouted, deleteSeed } = useSeedEntries()
  useCountdown()

  return (
    <div className="app">
      <header className="hdr">
        <p className="hdr-e">Greenhouse Dashboard</p>
        <h1 className="hdr-t">Seed Germination Tracker</h1>
        <p className="hdr-s">Track your seed trays from planting day to first sprout.</p>
      </header>
      <main className="main">
        <section className="panel" aria-labelledby="add-h">
          <h2 id="add-h" className="sec-t">Add a seed tray</h2>
          <SeedForm onAdd={addSeed} />
        </section>
        <section aria-labelledby="tray-h">
          <h2 id="tray-h" className="sec-t">
            Your trays{seeds.length > 0 && <span className="sec-n">{seeds.length}</span>}
          </h2>
          {seeds.length === 0 ? (
            <div className="empty">
              <span className="empty-i" aria-hidden="true">🌿</span>
              <h3 className="empty-t">Your greenhouse is empty</h3>
              <p className="empty-p">Add your first seed tray above to start tracking germination days.</p>
            </div>
          ) : (
            <ul className="grid">
              {seeds.map((s) => (
                <li key={s.id}><SeedCard seed={s} onMarkSprouted={markSprouted} onDelete={deleteSeed} /></li>
              ))}
            </ul>
          )}
        </section>
      </main>
    </div>
  )
}

export default App
