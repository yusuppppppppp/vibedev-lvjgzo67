export type PlantCategory = 'herb' | 'vegetable' | 'flower' | 'other'

export interface SeedLibraryEntry {
  name: string
  category: PlantCategory
  daysToGerminate: number
  description: string
  tips: string
}

export const CATEGORY_LABELS: Record<PlantCategory, string> = {
  herb: 'Herb',
  vegetable: 'Vegetable',
  flower: 'Flower',
  other: 'Other',
}

export const CATEGORY_COLORS: Record<PlantCategory, string> = {
  herb: '#22c55e',
  vegetable: '#f97316',
  flower: '#ec4899',
  other: '#6366f1',
}

export const CATEGORY_EMOJIS: Record<PlantCategory, string> = {
  herb: '\u{1F33F}',
  vegetable: '\u{1F966}',
  flower: '\u{1F338}',
  other: '\u{1F331}',
}
