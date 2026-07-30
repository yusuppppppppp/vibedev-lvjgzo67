import { getProgressPercent, isPlantedInFuture } from '../utils/dateUtils'

type ProgressVariant = 'normal' | 'overdue' | 'sprouted'

interface ProgressBarProps {
  plantedDate: string
  daysToGerminate: number
  isSprouted: boolean
  showLabel?: boolean
}

function getVariant(
  plantedDate: string,
  daysToGerminate: number,
  isSprouted: boolean,
): ProgressVariant {
  if (isSprouted) return 'sprouted'
  if (isPlantedInFuture(plantedDate)) return 'normal'
  const percent = getProgressPercent(plantedDate, daysToGerminate)
  if (percent >= 100) return 'overdue'
  return 'normal'
}

export function ProgressBar({
  plantedDate,
  daysToGerminate,
  isSprouted,
  showLabel = false,
}: ProgressBarProps) {
  const percent = isSprouted
    ? 100
    : isPlantedInFuture(plantedDate)
      ? 0
      : getProgressPercent(plantedDate, daysToGerminate)
  const variant = getVariant(plantedDate, daysToGerminate, isSprouted)

  return (
    <div className="progress-wrapper">
      <div
        className={`progress-bar progress-bar--${variant}`}
        role="progressbar"
        aria-valuenow={Math.round(percent)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Germination progress"
      >
        <div
          className="progress-bar__fill"
          style={{ width: `${percent}%` }}
        />
      </div>
      {showLabel && (
        <span className="progress-label">{Math.round(percent)}%</span>
      )}
    </div>
  )
}
