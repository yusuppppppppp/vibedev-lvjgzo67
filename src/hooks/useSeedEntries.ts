import { useCallback, useEffect, useState } from 'react'
import type { SeedEntry } from '../types/SeedEntry'
import { loadSeeds, saveSeeds } from '../utils/seedStorage'

const sort = (s: SeedEntry[]) => [...s].sort((a, b) => b.plantedDate.localeCompare(a.plantedDate))

export const useSeedEntries = () => {
  const [seeds, setSeeds] = useState<SeedEntry[]>(() => loadSeeds())
  useEffect(() => { saveSeeds(seeds) }, [seeds])

  const addSeed = useCallback((plantName: string, plantedDate: string, daysToGerminate: number) => {
    setSeeds((p) => sort([...p, { id: crypto.randomUUID(), plantName: plantName.trim(), plantedDate, daysToGerminate, isSprouted: false }]))
  }, [])

  const markSprouted = useCallback((id: string) => {
    setSeeds((p) => p.map((s) => (s.id === id ? { ...s, isSprouted: true } : s)))
  }, [])

  const deleteSeed = useCallback((id: string) => {
    setSeeds((p) => p.filter((s) => s.id !== id))
  }, [])

  return { seeds, addSeed, markSprouted, deleteSeed }
}
