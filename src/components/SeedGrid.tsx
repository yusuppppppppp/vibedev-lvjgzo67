import type { SeedEntry } from '../types/SeedEntry'

interface SeedGridProps {
  seeds: SeedEntry[]
  renderSeed: (seed: SeedEntry) => React.ReactNode
}

export function SeedGrid({ seeds, renderSeed }: SeedGridProps) {
  if (seeds.length === 0) return null
  return (
    <ul className="seed-grid">
      {seeds.map((seed) => (
        <li key={seed.id}>{renderSeed(seed)}</li>
      ))}
    </ul>
  )
}
