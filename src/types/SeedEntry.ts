import type { PlantCategory } from './SeedLibrary'

export interface SeedEntry {
  id: string
  plantName: string
  plantedDate: string
  daysToGerminate: number
  isSprouted: boolean
  category: PlantCategory
  notes: string
  createdAt: string
}

export const STORAGE_KEY = 'seed-trays'
export const MAX_PLANT_NAME_LENGTH = 80
