import { useRef } from 'react'
import type { SeedEntry } from '../types/SeedEntry'

interface ExportImportProps {
  seeds: SeedEntry[]
  onImport: (seeds: SeedEntry[]) => void
}

function downloadFile(content: string, filename: string) {
  const blob = new Blob([content], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}

function todayStamp(): string {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

export function ExportImport({ seeds, onImport }: ExportImportProps) {
  const fileRef = useRef<HTMLInputElement>(null)

  const handleExport = () => {
    const json = JSON.stringify(seeds, null, 2)
    downloadFile(json, `seed-tracks-${todayStamp()}.json`)
  }

  const handleImport = () => {
    fileRef.current?.click()
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result as string)
        if (!Array.isArray(parsed)) {
          alert('Invalid file format. Expected a JSON array of seed entries.')
          return
        }
        const valid = parsed.filter(
          (item: unknown): item is SeedEntry =>
            typeof item === 'object' &&
            item !== null &&
            typeof (item as Record<string, unknown>).id === 'string' &&
            typeof (item as Record<string, unknown>).plantName === 'string' &&
            typeof (item as Record<string, unknown>).plantedDate === 'string' &&
            typeof (item as Record<string, unknown>).daysToGerminate === 'number' &&
            typeof (item as Record<string, unknown>).isSprouted === 'boolean',
        )
        if (valid.length === 0) {
          alert('No valid seed entries found in the file.')
          return
        }
        onImport(valid)
      } catch {
        alert('Failed to parse file. Make sure it is valid JSON.')
      }
    }
    reader.readAsText(file)
    e.target.value = ''
  }

  return (
    <div className="export-import">
      <button type="button" className="btn btn--secondary" onClick={handleExport}>
        Export Data
      </button>
      <button type="button" className="btn btn--secondary" onClick={handleImport}>
        Import Data
      </button>
      <input
        ref={fileRef}
        type="file"
        accept=".json"
        onChange={handleFileChange}
        style={{ display: 'none' }}
      />
    </div>
  )
}
