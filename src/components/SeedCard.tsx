import { memo, useRef } from 'react'
import type { SeedEntry } from '../types/SeedEntry'
import {
  formatDisplayDate,
  getDaysRemaining,
  getExpectedGerminationDate,
  getProgressPercent,
  isPlantedInFuture,
} from '../utils/dateUtils'

interface SeedCardProps {
  seed: SeedEntry
  onMarkSprouted: (id: string) => void
  onDelete: (id: string) => void
}

function Countdown({ seed }: { seed: SeedEntry }) {
  if (seed.isSprouted) return <p className="cd cd-done">Sprouted! 🌱</p>
  if (isPlantedInFuture(seed.plantedDate)) return <p className="cd cd-wait">Not started yet</p>
  const left = getDaysRemaining(getExpectedGerminationDate(seed.plantedDate, seed.daysToGerminate))
  if (left < 0) return <p className="cd cd-late">Overdue!</p>
  if (left === 0) return <p className="cd cd-today">Germination day!</p>
  return <p className="cd cd-ok">{left === 1 ? '1 day left' : `${left} days left`}</p>
}

function Bar({ seed }: { seed: SeedEntry }) {
  if (seed.isSprouted) {
    return <div className="bar bar-done" aria-hidden="true"><div className="bar-i" style={{ width: '100%' }} /></div>
  }
  const pct = isPlantedInFuture(seed.plantedDate) ? 0 : getProgressPercent(seed.plantedDate, seed.daysToGerminate)
  const late = !isPlantedInFuture(seed.plantedDate) && pct >= 100
  return (
    <div className={`bar${late ? ' bar-late' : ''}`} role="progressbar" aria-valuenow={Math.round(pct)} aria-valuemin={0} aria-valuemax={100}>
      <div className="bar-i" style={{ width: `${pct}%` }} />
    </div>
  )
}

export const SeedCard = memo(function SeedCard({ seed, onMarkSprouted, onDelete }: SeedCardProps) {
  const dlg = useRef<HTMLDialogElement>(null)
  const days = seed.daysToGerminate

  return (
    <article className={`card${seed.isSprouted ? ' on' : ''}`}>
      <header>
        <h3 className="card-n">{seed.plantName}</h3>
        <p className="card-m">
          Planted {formatDisplayDate(seed.plantedDate)} · {days} {days === 1 ? 'day' : 'days'} to germinate
        </p>
      </header>
      <Countdown seed={seed} />
      <Bar seed={seed} />
      <div className="card-a">
        {!seed.isSprouted && (
          <button type="button" className="btn btn-s" onClick={() => onMarkSprouted(seed.id)}>Sprouted! 🌱</button>
        )}
        <button type="button" className="btn btn-g" onClick={() => dlg.current?.showModal()} aria-label={`Delete ${seed.plantName}`}>Delete</button>
      </div>
      <dialog ref={dlg} className="dlg" onCancel={() => dlg.current?.close()}>
        <form method="dialog" className="dlg-b">
          <h3 className="dlg-t">Delete seed entry?</h3>
          <p className="dlg-m">Remove <strong>{seed.plantName}</strong>? This cannot be undone.</p>
          <div className="dlg-a">
            <button type="button" className="btn btn-x" onClick={() => dlg.current?.close()}>Cancel</button>
            <button type="button" className="btn btn-d" onClick={() => { dlg.current?.close(); onDelete(seed.id) }}>Delete</button>
          </div>
        </form>
      </dialog>
    </article>
  )
})
