import { getExpectedGerminationDate, getDaysRemaining, isPlantedInFuture } from '../utils/dateUtils'

interface CountdownDisplayProps {
  plantedDate: string
  daysToGerminate: number
  isSprouted: boolean
}

export function CountdownDisplay({
  plantedDate,
  daysToGerminate,
  isSprouted,
}: CountdownDisplayProps) {
  if (isSprouted) {
    return (
      <div className="countdown countdown--sprouted">
        <span className="countdown__icon" aria-hidden="true">{'\u{1F331}'}</span>
        <span>Sprouted!</span>
      </div>
    )
  }

  if (isPlantedInFuture(plantedDate)) {
    return (
      <div className="countdown countdown--future">
        <span className="countdown__icon" aria-hidden="true">{'\u23F3'}</span>
        <span>Not started yet</span>
      </div>
    )
  }

  const expected = getExpectedGerminationDate(plantedDate, daysToGerminate)
  const daysLeft = getDaysRemaining(expected)

  if (daysLeft < 0) {
    return (
      <div className="countdown countdown--overdue">
        <span className="countdown__icon" aria-hidden="true">{'\u26A0\uFE0F'}</span>
        <span>Overdue!</span>
      </div>
    )
  }

  if (daysLeft === 0) {
    return (
      <div className="countdown countdown--today">
        <span className="countdown__icon" aria-hidden="true">{'\u{1F389}'}</span>
        <span>Germination day!</span>
      </div>
    )
  }

  return (
    <div className="countdown countdown--normal">
      <span className="countdown__icon" aria-hidden="true">{'\u23F1\uFE0F'}</span>
      <span>{daysLeft === 1 ? '1 day left' : `${daysLeft} days left`}</span>
    </div>
  )
}
