import { STORAGE_KEY, type SeedEntry } from '../types/SeedEntry'
import { isValidSeedEntry } from './validation'

export const loadSeeds = (): SeedEntry[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed.filter(isValidSeedEntry) : []
  } catch { return [] }
}

export const saveSeeds = (seeds: SeedEntry[]) => {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(seeds)) } catch { /* quota */ }
}
