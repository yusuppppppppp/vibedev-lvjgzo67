import type { SeedEntry } from '../types/SeedEntry'
import type { PlantCategory } from '../types/SeedLibrary'

export interface ChartSegment {
  label: string
  value: number
  color: string
}

export interface BarSlice {
  label: string
  values: { category: PlantCategory; count: number }[]
}

export function getStatusDistribution(seeds: SeedEntry[]): ChartSegment[] {
  const now = new Date()
  let sprouted = 0
  let active = 0
  let overdue = 0

  for (const seed of seeds) {
    if (seed.isSprouted) {
      sprouted++
      continue
    }
    const expected = new Date(seed.plantedDate)
    expected.setDate(expected.getDate() + seed.daysToGerminate)
    if (expected < now) {
      overdue++
    } else {
      active++
    }
  }

  return [
    { label: 'Sprouted', value: sprouted, color: '#22c55e' },
    { label: 'Growing', value: active, color: '#3b82f6' },
    { label: 'Overdue', value: overdue, color: '#f97316' },
  ]
}

export function getCategoryDistribution(
  seeds: SeedEntry[],
  categoryMap: Record<string, PlantCategory>,
): ChartSegment[] {
  const counts: Record<PlantCategory, number> = {
    herb: 0,
    vegetable: 0,
    flower: 0,
    other: 0,
  }

  for (const seed of seeds) {
    const cat = categoryMap[seed.plantName] || 'other'
    counts[cat]++
  }

  return [
    { label: 'Herbs', value: counts.herb, color: '#22c55e' },
    { label: 'Vegetables', value: counts.vegetable, color: '#f97316' },
    { label: 'Flowers', value: counts.flower, color: '#ec4899' },
    { label: 'Other', value: counts.other, color: '#6366f1' },
  ].filter((s) => s.value > 0)
}
