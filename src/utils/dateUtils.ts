export function normalizeToLocalMidnight(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate())
}

export function parseDateString(dateStr: string): Date {
  const [year, month, day] = dateStr.split('-').map(Number)
  return normalizeToLocalMidnight(new Date(year, month - 1, day))
}

export function getExpectedGerminationDate(
  plantedDate: string,
  daysToGerminate: number,
): Date {
  const planted = parseDateString(plantedDate)
  const expected = new Date(planted)
  expected.setDate(expected.getDate() + daysToGerminate)
  return expected
}

export function getDaysRemaining(expectedDate: Date, today = new Date()): number {
  const todayMidnight = normalizeToLocalMidnight(today)
  const expectedMidnight = normalizeToLocalMidnight(expectedDate)
  const diffMs = expectedMidnight.getTime() - todayMidnight.getTime()
  return Math.round(diffMs / (1000 * 60 * 60 * 24))
}

export function getProgressPercent(
  plantedDate: string,
  daysToGerminate: number,
  today = new Date(),
): number {
  const planted = parseDateString(plantedDate)
  const todayMidnight = normalizeToLocalMidnight(today)
  if (todayMidnight < planted) return 0

  const expected = getExpectedGerminationDate(plantedDate, daysToGerminate)
  const totalMs = expected.getTime() - planted.getTime()
  if (totalMs <= 0) return 100

  const elapsedMs = todayMidnight.getTime() - planted.getTime()
  return Math.min((elapsedMs / totalMs) * 100, 100)
}

export function isPlantedInFuture(plantedDate: string, today = new Date()): boolean {
  const planted = parseDateString(plantedDate)
  return normalizeToLocalMidnight(today) < planted
}

export function formatDisplayDate(dateStr: string): string {
  const date = parseDateString(dateStr)
  return date.toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

export function getDaysElapsed(plantedDate: string, today = new Date()): number {
  const planted = parseDateString(plantedDate)
  const todayMidnight = normalizeToLocalMidnight(today)
  const diffMs = todayMidnight.getTime() - planted.getTime()
  return Math.max(0, Math.round(diffMs / (1000 * 60 * 60 * 24)))
}

export function getGerminationStatus(
  plantedDate: string,
  daysToGerminate: number,
  isSprouted: boolean,
): 'sprouted' | 'overdue' | 'today' | 'counting' | 'future' {
  if (isSprouted) return 'sprouted'
  if (isPlantedInFuture(plantedDate)) return 'future'

  const expected = getExpectedGerminationDate(plantedDate, daysToGerminate)
  const remaining = getDaysRemaining(expected)
  if (remaining < 0) return 'overdue'
  if (remaining === 0) return 'today'
  return 'counting'
}

export function getTodayISO(): string {
  const d = new Date()
  const year = d.getFullYear()
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}
