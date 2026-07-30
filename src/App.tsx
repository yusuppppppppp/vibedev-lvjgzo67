import { useMemo, useState } from 'react'
import { Header } from './components/Header'
import { StatsPanel } from './components/StatsPanel'
import { SearchBar, type SortOption } from './components/SearchBar'
import { SeedGrid } from './components/SeedGrid'
import { SeedCard } from './components/SeedCard'
import { SeedForm } from './components/SeedForm'
import { EmptyState } from './components/EmptyState'
import { ExportImport } from './components/ExportImport'
import { useSeedEntries } from './hooks/useSeedEntries'
import { useCountdown } from './hooks/useCountdown'
import { useDarkMode } from './hooks/useDarkMode'
import { useNotifications } from './hooks/useNotifications'
import type { PlantCategory } from './types/SeedLibrary'
import { seedLibrary } from './utils/seedLibraryData'
import { getProgressPercent } from './utils/dateUtils'

type View = 'dashboard' | 'library'

function App() {
  const {
    seeds,
    addSeed,
    markSprouted,
    deleteSeed,
    importSeeds,
  } = useSeedEntries()

  useCountdown()
  const { isDark, toggle: toggleDark } = useDarkMode()
  const { requestPermission } = useNotifications(seeds)

  const [activeView, setActiveView] = useState<View>('dashboard')
  const [searchQuery, setSearchQuery] = useState('')
  const [filterCategory, setFilterCategory] = useState<PlantCategory | 'all'>('all')
  const [sortBy, setSortBy] = useState<SortOption>('date-newest')
  const [quickFill, setQuickFill] = useState<Partial<import('./types/SeedEntry').SeedEntry> | null>(null)

  const filteredSeeds = useMemo(() => {
    let result = [...seeds]

    if (searchQuery) {
      const q = searchQuery.toLowerCase()
      result = result.filter(
        (s) =>
          s.plantName.toLowerCase().includes(q) ||
          s.notes.toLowerCase().includes(q),
      )
    }

    if (filterCategory !== 'all') {
      result = result.filter((s) => s.category === filterCategory)
    }

    switch (sortBy) {
      case 'date-newest':
        result.sort((a, b) => b.plantedDate.localeCompare(a.plantedDate))
        break
      case 'date-oldest':
        result.sort((a, b) => a.plantedDate.localeCompare(b.plantedDate))
        break
      case 'name-asc':
        result.sort((a, b) => a.plantName.localeCompare(b.plantName))
        break
      case 'name-desc':
        result.sort((a, b) => b.plantName.localeCompare(a.plantName))
        break
      case 'progress':
        result.sort((a, b) => getProgressPercent(b.plantedDate, b.daysToGerminate) - getProgressPercent(a.plantedDate, a.daysToGerminate))
        break
    }

    return result
  }, [seeds, searchQuery, filterCategory, sortBy])

  const handleQuickAdd = (entry: typeof seedLibrary[0]) => {
    setQuickFill({
      plantName: entry.name,
      daysToGerminate: entry.daysToGerminate,
      category: entry.category,
      notes: entry.tips,
    })
    setActiveView('dashboard')
  }

  return (
    <div className="app">
      <Header
        isDark={isDark}
        onToggleDark={toggleDark}
        activeView={activeView}
        onViewChange={setActiveView}
        onRequestNotify={requestPermission}
      />

      <main className="app-main">
        {activeView === 'dashboard' ? (
          <div className="dashboard">
            <aside className="dashboard__sidebar">
              <StatsPanel seeds={seeds} />
              <ExportImport seeds={seeds} onImport={importSeeds} />
            </aside>

            <section className="dashboard__content">
              <div className="add-section">
                <h2 className="section-title">
                  {'\u2795'} Add a seed tray
                </h2>
                <SeedForm
                  onAdd={addSeed}
                  quickFill={quickFill || undefined}
                  onClearQuickFill={() => setQuickFill(null)}
                />
              </div>

              <div className="tray-section">
                <h2 className="section-title">
                  Your trays
                  {seeds.length > 0 && (
                    <span className="section-title__count">{seeds.length}</span>
                  )}
                </h2>

                {seeds.length > 0 && (
                  <SearchBar
                    searchQuery={searchQuery}
                    onSearchChange={setSearchQuery}
                    filterCategory={filterCategory}
                    onFilterChange={setFilterCategory}
                    sortBy={sortBy}
                    onSortChange={setSortBy}
                  />
                )}

                {filteredSeeds.length === 0 && seeds.length > 0 ? (
                  <EmptyState isFiltered />
                ) : seeds.length === 0 ? (
                  <EmptyState />
                ) : (
                  <SeedGrid
                    seeds={filteredSeeds}
                    renderSeed={(seed) => (
                      <SeedCard
                        seed={seed}
                        onMarkSprouted={markSprouted}
                        onDelete={deleteSeed}
                      />
                    )}
                  />
                )}
              </div>
            </section>
          </div>
        ) : (
          <section className="library-view">
            <h2 className="section-title">{'\u{1F4DA}'} Seed Library</h2>
            <p className="library-view__desc">
              Browse common plants and quick-add them to your tracker.
            </p>
            <div className="library-grid">
              {seedLibrary.map((entry) => (
                <div key={entry.name} className="library-card">
                  <div className="library-card__header">
                    <h3 className="library-card__name">{entry.name}</h3>
                    <span className="library-card__category">{entry.category}</span>
                  </div>
                  <p className="library-card__desc">{entry.description}</p>
                  <div className="library-card__meta">
                    <span>{entry.daysToGerminate} days to germinate</span>
                  </div>
                  <p className="library-card__tips">{entry.tips}</p>
                  <button
                    type="button"
                    className="btn btn--primary btn--sm"
                    onClick={() => handleQuickAdd(entry)}
                  >
                    Quick Add
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  )
}

export default App
