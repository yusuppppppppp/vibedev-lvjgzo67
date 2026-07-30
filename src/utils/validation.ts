import { MAX_PLANT_NAME_LENGTH, type SeedEntry } from '../types/SeedEntry'

export interface SeedFormValues { plantName: string; plantedDate: string; daysToGerminate: string }
export type ValidationErrors = Partial<Record<keyof SeedFormValues, string>>

export const validateSeedForm = (v: SeedFormValues): ValidationErrors => {
  const e: ValidationErrors = {}
  const name = v.plantName.trim()
  if (!name) e.plantName = 'Plant name is required.'
  else if (name.length > MAX_PLANT_NAME_LENGTH) e.plantName = `Max ${MAX_PLANT_NAME_LENGTH} characters.`
  if (!v.plantedDate) e.plantedDate = 'Date is required.'
  const days = Number(v.daysToGerminate)
  if (!v.daysToGerminate.trim()) e.daysToGerminate = 'Required.'
  else if (!Number.isInteger(days) || days < 1) e.daysToGerminate = 'Enter at least 1 day.'
  return e
}

export const isFormValid = (e: ValidationErrors) => !Object.keys(e).length

export const isValidSeedEntry = (v: unknown): v is SeedEntry => {
  if (typeof v !== 'object' || !v) return false
  const x = v as Record<string, unknown>
  return typeof x.id === 'string' && typeof x.plantName === 'string' &&
    x.plantName.length > 0 && x.plantName.length <= MAX_PLANT_NAME_LENGTH &&
    typeof x.plantedDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(x.plantedDate) &&
    typeof x.daysToGerminate === 'number' && Number.isInteger(x.daysToGerminate) && x.daysToGerminate >= 1 &&
    typeof x.isSprouted === 'boolean'
}
