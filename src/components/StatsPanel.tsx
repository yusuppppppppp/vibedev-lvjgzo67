import type { SeedEntry } from '../types/SeedEntry'
import type { PlantCategory } from '../types/SeedLibrary'
import { CATEGORY_COLORS, CATEGORY_EMOJIS } from '../types/SeedLibrary'
import { getGerminationStatus } from '../utils/dateUtils'

interface StatsPanelProps {
  seeds: SeedEntry[]
}

export function StatsPanel({ seeds }: StatsPanelProps) {
  const total = seeds.length
  const sprouted = seeds.filter((s) => s.isSprouted).length

  let overdue = 0
  let dueToday = 0
  let growing = 0

  for (const seed of seeds) {
    if (seed.isSprouted) continue
    const status = getGerminationStatus(seed.plantedDate, seed.daysToGerminate, false)
    if (status === 'overdue') overdue++
    else if (status === 'today') dueToday++
    else growing++
  }

  const categoryCounts: Record<PlantCategory, number> = {
    herb: 0,
    vegetable: 0,
    flower: 0,
    other: 0,
  }
  for (const seed of seeds) {
    categoryCounts[seed.category]++
  }

  return (
    <div className="stats-panel">
      <h2 className="stats-panel__title">Overview</h2>
      <p className="stats-panel__subtitle">Last update: just now</p>

      <div className="stats-grid">
        <div className="stat-card stat-card--total">
          <span className="stat-card__icon" aria-hidden="true">{'\u{1F331}'}</span>
          <div className="stat-card__info">
            <span className="stat-card__value">{total}</span>
            <span className="stat-card__label">Total Seeds</span>
          </div>
        </div>

        <div className="stat-card stat-card--sprouted">
          <span className="stat-card__icon" aria-hidden="true">{'\u{1F33F}'}</span>
          <div className="stat-card__info">
            <span className="stat-card__value">{sprouted}</span>
            <span className="stat-card__label">Sprouted</span>
          </div>
        </div>

        <div className="stat-card stat-card--growing">
          <span className="stat-card__icon" aria-hidden="true">{'\u{1F33B}'}</span>
          <div className="stat-card__info">
            <span className="stat-card__value">{growing}</span>
            <span className="stat-card__label">Growing</span>
          </div>
        </div>

        <div className="stat-card stat-card--overdue">
          <span className="stat-card__icon" aria-hidden="true">{'\u26A0\uFE0F'}</span>
          <div className="stat-card__info">
            <span className="stat-card__value">{overdue + dueToday}</span>
            <span className="stat-card__label">Attention</span>
          </div>
        </div>
      </div>

      {total > 0 && (
        <div className="stats-categories">
          <h3 className="stats-categories__title">By Category</h3>
          {(Object.keys(categoryCounts) as PlantCategory[]).map((cat) => (
            categoryCounts[cat] > 0 && (
              <div key={cat} className="stats-categories__item">
                <span className="stats-categories__dot" style={{ background: CATEGORY_COLORS[cat] }} />
                <span className="stats-categories__emoji" aria-hidden="true">{CATEGORY_EMOJIS[cat]}</span>
                <span className="stats-categories__name">{cat.charAt(0).toUpperCase() + cat.slice(1)}</span>
                <span className="stats-categories__count">{categoryCounts[cat]}</span>
              </div>
            )
          ))}
        </div>
      )}
    </div>
  )
}
