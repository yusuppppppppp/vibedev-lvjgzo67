import { MAX_PLANT_NAME_LENGTH, type SeedEntry } from '../types/SeedEntry'
import type { PlantCategory } from '../types/SeedLibrary'

export interface SeedFormValues {
  plantName: string
  plantedDate: string
  daysToGerminate: string
  category: PlantCategory
  notes: string
}

export type ValidationErrors = Partial<Record<keyof SeedFormValues, string>>

export function validateSeedForm(values: SeedFormValues): ValidationErrors {
  const errors: ValidationErrors = {}
  const trimmedName = values.plantName.trim()

  if (!trimmedName) {
    errors.plantName = 'Plant name is required.'
  } else if (trimmedName.length > MAX_PLANT_NAME_LENGTH) {
    errors.plantName = `Max ${MAX_PLANT_NAME_LENGTH} characters.`
  }

  if (!values.plantedDate) {
    errors.plantedDate = 'Planted date is required.'
  }

  const days = Number(values.daysToGerminate)
  if (!values.daysToGerminate.trim()) {
    errors.daysToGerminate = 'Days to germinate is required.'
  } else if (!Number.isInteger(days) || days < 1) {
    errors.daysToGerminate = 'Enter a whole number of at least 1.'
  }

  return errors
}

export function isFormValid(errors: ValidationErrors): boolean {
  return Object.keys(errors).length === 0
}

export function isValidSeedEntry(v: unknown): v is SeedEntry {
  if (typeof v !== 'object' || v === null) return false
  const x = v as Record<string, unknown>
  return (
    typeof x.id === 'string' &&
    typeof x.plantName === 'string' &&
    x.plantName.length > 0 &&
    x.plantName.length <= MAX_PLANT_NAME_LENGTH &&
    typeof x.plantedDate === 'string' &&
    /^\d{4}-\d{2}-\d{2}$/.test(x.plantedDate) &&
    typeof x.daysToGerminate === 'number' &&
    Number.isInteger(x.daysToGerminate) &&
    x.daysToGerminate >= 1 &&
    typeof x.isSprouted === 'boolean' &&
    typeof x.category === 'string' &&
    ['herb', 'vegetable', 'flower', 'other'].includes(x.category) &&
    typeof x.notes === 'string' &&
    typeof x.createdAt === 'string'
  )
}
