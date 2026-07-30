import { useCallback, useEffect, useState } from 'react'
import type { SeedEntry } from '../types/SeedEntry'
import type { PlantCategory } from '../types/SeedLibrary'
import { loadSeeds, saveSeeds } from '../utils/seedStorage'
import { getTodayISO } from '../utils/dateUtils'

function sortSeeds(seeds: SeedEntry[]): SeedEntry[] {
  return [...seeds].sort((a, b) => b.plantedDate.localeCompare(a.plantedDate))
}

export function useSeedEntries() {
  const [seeds, setSeeds] = useState<SeedEntry[]>(() => loadSeeds())

  useEffect(() => {
    saveSeeds(seeds)
  }, [seeds])

  const addSeed = useCallback(
    (
      plantName: string,
      plantedDate: string,
      daysToGerminate: number,
      category: PlantCategory = 'other',
      notes: string = '',
    ) => {
      const entry: SeedEntry = {
        id: crypto.randomUUID(),
        plantName: plantName.trim(),
        plantedDate,
        daysToGerminate,
        isSprouted: false,
        category,
        notes,
        createdAt: new Date().toISOString(),
      }
      setSeeds((prev) => sortSeeds([...prev, entry]))
    },
    [],
  )

  const markSprouted = useCallback((id: string) => {
    setSeeds((prev) =>
      prev.map((seed) =>
        seed.id === id ? { ...seed, isSprouted: true } : seed,
      ),
    )
  }, [])

  const deleteSeed = useCallback((id: string) => {
    setSeeds((prev) => prev.filter((seed) => seed.id !== id))
  }, [])

  const updateSeed = useCallback((id: string, updates: Partial<SeedEntry>) => {
    setSeeds((prev) =>
      prev.map((seed) =>
        seed.id === id ? { ...seed, ...updates } : seed,
      ),
    )
  }, [])

  const importSeeds = useCallback((newSeeds: SeedEntry[]) => {
    setSeeds((prev) => {
      const existingIds = new Set(prev.map((s) => s.id))
      const unique = newSeeds.filter((s) => !existingIds.has(s.id))
      return sortSeeds([...prev, ...unique])
    })
  }, [])

  const getSeedsByStatus = useCallback(() => {
    const today = getTodayISO()
    return {
      total: seeds.length,
      sprouted: seeds.filter((s) => s.isSprouted).length,
      overdue: seeds.filter((s) => {
        if (s.isSprouted) return false
        const expected = new Date(s.plantedDate)
        expected.setDate(expected.getDate() + s.daysToGerminate)
        return expected.toISOString().slice(0, 10) < today
      }).length,
      dueToday: seeds.filter((s) => {
        if (s.isSprouted) return false
        const expected = new Date(s.plantedDate)
        expected.setDate(expected.getDate() + s.daysToGerminate)
        return expected.toISOString().slice(0, 10) === today
      }).length,
    }
  }, [seeds])

  return {
    seeds,
    addSeed,
    markSprouted,
    deleteSeed,
    updateSeed,
    importSeeds,
    getSeedsByStatus,
  }
}
