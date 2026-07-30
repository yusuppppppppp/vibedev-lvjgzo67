import { useState, type FormEvent } from 'react'
import { MAX_PLANT_NAME_LENGTH } from '../types/SeedEntry'
import { isFormValid, validateSeedForm, type SeedFormValues, type ValidationErrors } from '../utils/validation'

interface SeedFormProps {
  onAdd: (plantName: string, plantedDate: string, daysToGerminate: number) => void
}

const todayISO = () => {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

const empty: SeedFormValues = { plantName: '', plantedDate: todayISO(), daysToGerminate: '' }

export function SeedForm({ onAdd }: SeedFormProps) {
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState<ValidationErrors>({})
  const [touched, setTouched] = useState<Record<string, boolean>>({})
  const valid = isFormValid(validateSeedForm(values))

  const set = (field: keyof SeedFormValues, value: string) => {
    const next = { ...values, [field]: value }
    setValues(next)
    if (touched[field]) setErrors(validateSeedForm(next))
  }

  const blur = (field: keyof SeedFormValues) => {
    setTouched((t) => ({ ...t, [field]: true }))
    setErrors(validateSeedForm(values))
  }

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const err = validateSeedForm(values)
    setErrors(err)
    setTouched({ plantName: true, plantedDate: true, daysToGerminate: true })
    if (!isFormValid(err)) return
    onAdd(values.plantName, values.plantedDate, Number(values.daysToGerminate))
    setValues({ ...empty, plantedDate: todayISO() })
    setErrors({})
    setTouched({})
  }

  const field = (id: string, label: string, key: keyof SeedFormValues, type: string, extra?: object) => (
    <div className="fld">
      <label htmlFor={id}>{label}</label>
      <input id={id} type={type} value={values[key]} onChange={(e) => set(key, e.target.value)} onBlur={() => blur(key)}
        aria-invalid={!!errors[key]} {...extra} />
      {touched[key] && errors[key] && <span className="err" role="alert">{errors[key]}</span>}
    </div>
  )

  return (
    <form className="form" onSubmit={submit} noValidate>
      {field('plant-name', 'Plant name', 'plantName', 'text', { placeholder: 'e.g. Basil', maxLength: MAX_PLANT_NAME_LENGTH })}
      {field('planted-date', 'Planted date', 'plantedDate', 'date')}
      {field('days-to-germinate', 'Days to germinate', 'daysToGerminate', 'number', { min: 1, step: 1, placeholder: 'e.g. 7' })}
      <button type="submit" className="btn btn-p" disabled={!valid}>Add to tray</button>
    </form>
  )
}
