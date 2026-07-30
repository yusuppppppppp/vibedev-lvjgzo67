import { STORAGE_KEY, type SeedEntry } from '../types/SeedEntry'
import { isValidSeedEntry } from './validation'

function migrateOldEntry(entry: Record<string, unknown>): SeedEntry {
  return {
    id: entry.id as string,
    plantName: entry.plantName as string,
    plantedDate: entry.plantedDate as string,
    daysToGerminate: entry.daysToGerminate as number,
    isSprouted: entry.isSprouted as boolean,
    category: 'other',
    notes: '',
    createdAt: new Date().toISOString(),
  }
}

export function loadSeeds(): SeedEntry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.map((item) => {
      if (isValidSeedEntry(item)) return item
      if (typeof item === 'object' && item !== null) {
        const obj = item as Record<string, unknown>
        if (
          typeof obj.id === 'string' &&
          typeof obj.plantName === 'string' &&
          typeof obj.plantedDate === 'string' &&
          typeof obj.daysToGerminate === 'number' &&
          typeof obj.isSprouted === 'boolean'
        ) {
          return migrateOldEntry(obj)
        }
      }
      return null
    }).filter(Boolean) as SeedEntry[]
  } catch {
    return []
  }
}

export function saveSeeds(seeds: SeedEntry[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seeds))
  } catch {
    // quota exceeded
  }
}
