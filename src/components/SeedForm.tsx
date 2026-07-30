import { useState, type FormEvent } from 'react'
import { MAX_PLANT_NAME_LENGTH, type SeedEntry } from '../types/SeedEntry'
import type { PlantCategory } from '../types/SeedLibrary'
import { CATEGORY_EMOJIS } from '../types/SeedLibrary'
import {
  isFormValid,
  validateSeedForm,
  type SeedFormValues,
  type ValidationErrors,
} from '../utils/validation'
import { getTodayISO } from '../utils/dateUtils'

interface SeedFormProps {
  onAdd: (
    plantName: string,
    plantedDate: string,
    daysToGerminate: number,
    category: PlantCategory,
    notes: string,
  ) => void
  quickFill?: Partial<SeedEntry>
  onClearQuickFill?: () => void
}

const initialValues: SeedFormValues = {
  plantName: '',
  plantedDate: getTodayISO(),
  daysToGerminate: '',
  category: 'other',
  notes: '',
}

export function SeedForm({ onAdd, quickFill, onClearQuickFill }: SeedFormProps) {
  const [values, setValues] = useState<SeedFormValues>(() => {
    if (quickFill) {
      return {
        plantName: quickFill.plantName || '',
        plantedDate: quickFill.plantedDate || getTodayISO(),
        daysToGerminate: quickFill.daysToGerminate ? String(quickFill.daysToGerminate) : '',
        category: quickFill.category || 'other',
        notes: quickFill.notes || '',
      }
    }
    return initialValues
  })
  const [errors, setErrors] = useState<ValidationErrors>({})
  const [touched, setTouched] = useState<Record<string, boolean>>({})

  const currentErrors = validateSeedForm(values)
  const canSubmit = isFormValid(currentErrors)

  const handleChange = (field: keyof SeedFormValues, value: string) => {
    const next = { ...values, [field]: value }
    setValues(next)
    if (touched[field]) {
      setErrors(validateSeedForm(next))
    }
  }

  const handleBlur = (field: keyof SeedFormValues) => {
    setTouched((prev) => ({ ...prev, [field]: true }))
    setErrors(validateSeedForm(values))
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const validationErrors = validateSeedForm(values)
    setErrors(validationErrors)
    setTouched({ plantName: true, plantedDate: true, daysToGerminate: true })

    if (!isFormValid(validationErrors)) return

    onAdd(
      values.plantName,
      values.plantedDate,
      Number(values.daysToGerminate),
      values.category,
      values.notes,
    )
    setValues({ ...initialValues, plantedDate: getTodayISO() })
    setErrors({})
    setTouched({})
    onClearQuickFill?.()
  }

  return (
    <form className="seed-form" onSubmit={handleSubmit} noValidate>
      <div className="seed-form__row">
        <div className="seed-form__field">
          <label htmlFor="plant-name">Plant name</label>
          <input
            id="plant-name"
            type="text"
            value={values.plantName}
            onChange={(e) => handleChange('plantName', e.target.value)}
            onBlur={() => handleBlur('plantName')}
            placeholder="e.g. Basil"
            maxLength={MAX_PLANT_NAME_LENGTH}
            aria-invalid={!!errors.plantName}
          />
          {touched.plantName && errors.plantName && (
            <span className="seed-form__error" role="alert">{errors.plantName}</span>
          )}
        </div>

        <div className="seed-form__field">
          <label htmlFor="planted-date">Planted date</label>
          <input
            id="planted-date"
            type="date"
            value={values.plantedDate}
            onChange={(e) => handleChange('plantedDate', e.target.value)}
            onBlur={() => handleBlur('plantedDate')}
            aria-invalid={!!errors.plantedDate}
          />
          {touched.plantedDate && errors.plantedDate && (
            <span className="seed-form__error" role="alert">{errors.plantedDate}</span>
          )}
        </div>

        <div className="seed-form__field">
          <label htmlFor="days-to-germinate">Days to germinate</label>
          <input
            id="days-to-germinate"
            type="number"
            min={1}
            step={1}
            value={values.daysToGerminate}
            onChange={(e) => handleChange('daysToGerminate', e.target.value)}
            onBlur={() => handleBlur('daysToGerminate')}
            placeholder="e.g. 7"
            aria-invalid={!!errors.daysToGerminate}
          />
          {touched.daysToGerminate && errors.daysToGerminate && (
            <span className="seed-form__error" role="alert">{errors.daysToGerminate}</span>
          )}
        </div>
      </div>

      <div className="seed-form__row">
        <div className="seed-form__field">
          <label htmlFor="category">Category</label>
          <select
            id="category"
            value={values.category}
            onChange={(e) => handleChange('category', e.target.value)}
          >
            {(Object.keys(CATEGORY_EMOJIS) as PlantCategory[]).map((cat) => (
              <option key={cat} value={cat}>
                {CATEGORY_EMOJIS[cat]} {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </option>
            ))}
          </select>
        </div>

        <div className="seed-form__field seed-form__field--wide">
          <label htmlFor="notes">Notes (optional)</label>
          <input
            id="notes"
            type="text"
            value={values.notes}
            onChange={(e) => handleChange('notes', e.target.value)}
            placeholder="e.g. Sunny spot, water daily"
          />
        </div>
      </div>

      <button type="submit" className="btn btn--primary" disabled={!canSubmit}>
        Add to tray
      </button>
    </form>
  )
}
