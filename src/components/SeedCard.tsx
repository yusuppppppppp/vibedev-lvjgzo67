import { memo, useRef } from 'react'
import type { SeedEntry } from '../types/SeedEntry'
import { CATEGORY_COLORS, CATEGORY_EMOJIS } from '../types/SeedLibrary'
import { formatDisplayDate, getDaysElapsed, getDaysRemaining, getExpectedGerminationDate } from '../utils/dateUtils'
import { CountdownDisplay } from './CountdownDisplay'
import { ProgressBar } from './ProgressBar'

interface SeedCardProps {
  seed: SeedEntry
  onMarkSprouted: (id: string) => void
  onDelete: (id: string) => void
}

export const SeedCard = memo(function SeedCard({
  seed,
  onMarkSprouted,
  onDelete,
}: SeedCardProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  const elapsed = getDaysElapsed(seed.plantedDate)
  const expected = getExpectedGerminationDate(seed.plantedDate, seed.daysToGerminate)
  const remaining = getDaysRemaining(expected)

  const categoryColor = CATEGORY_COLORS[seed.category]
  const categoryEmoji = CATEGORY_EMOJIS[seed.category]

  const cardClass = [
    'seed-card',
    seed.isSprouted && 'seed-card--sprouted',
    remaining < 0 && !seed.isSprouted && 'seed-card--overdue',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <article className={cardClass}>
      <header className="seed-card__header">
        <div className="seed-card__title-row">
          <h3 className="seed-card__name">{seed.plantName}</h3>
          <span
            className="seed-card__badge"
            style={{ background: `${categoryColor}18`, color: categoryColor, borderColor: `${categoryColor}30` }}
          >
            <span aria-hidden="true">{categoryEmoji}</span>
            {seed.category}
          </span>
        </div>
        <p className="seed-card__meta">
          Planted {formatDisplayDate(seed.plantedDate)} &middot; {seed.daysToGerminate}d to germinate
        </p>
      </header>

      <CountdownDisplay
        plantedDate={seed.plantedDate}
        daysToGerminate={seed.daysToGerminate}
        isSprouted={seed.isSprouted}
      />

      <ProgressBar
        plantedDate={seed.plantedDate}
        daysToGerminate={seed.daysToGerminate}
        isSprouted={seed.isSprouted}
        showLabel
      />

      <div className="seed-card__details">
        <span className="seed-card__detail">
          <span className="seed-card__detail-label">Elapsed</span>
          <span className="seed-card__detail-value">{elapsed}d</span>
        </span>
        <span className="seed-card__detail">
          <span className="seed-card__detail-label">Remaining</span>
          <span className="seed-card__detail-value">
            {seed.isSprouted ? '\u2713' : remaining < 0 ? 'N/A' : `${remaining}d`}
          </span>
        </span>
      </div>

      {seed.notes && (
        <p className="seed-card__notes">{seed.notes}</p>
      )}

      <div className="seed-card__actions">
        {!seed.isSprouted && (
          <button
            type="button"
            className="btn btn--sprout"
            onClick={() => onMarkSprouted(seed.id)}
          >
            {'\u{1F33F}'} Sprouted!
          </button>
        )}
        <button
          type="button"
          className="btn btn--ghost"
          onClick={() => dialogRef.current?.showModal()}
          aria-label={`Delete ${seed.plantName}`}
        >
          {'\u{1F5D1}\uFE0F'} Delete
        </button>
      </div>

      <dialog ref={dialogRef} className="delete-dialog" onCancel={() => dialogRef.current?.close()}>
        <div className="delete-dialog__content">
          <h3 className="delete-dialog__title">Delete seed entry?</h3>
          <p className="delete-dialog__message">
            Remove <strong>{seed.plantName}</strong> from your tray? This cannot be undone.
          </p>
          <div className="delete-dialog__actions">
            <button type="button" className="btn btn--secondary" onClick={() => dialogRef.current?.close()}>
              Cancel
            </button>
            <button
              type="button"
              className="btn btn--danger"
              onClick={() => {
                dialogRef.current?.close()
                onDelete(seed.id)
              }}
            >
              Delete
            </button>
          </div>
        </div>
      </dialog>
    </article>
  )
})
