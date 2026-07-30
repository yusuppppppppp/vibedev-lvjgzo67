export interface SeedEntry {
  id: string
  plantName: string
  plantedDate: string // ISO date string YYYY-MM-DD
  daysToGerminate: number
  isSprouted: boolean
}

export const STORAGE_KEY = 'seed-trays'
export const MAX_PLANT_NAME_LENGTH = 80
