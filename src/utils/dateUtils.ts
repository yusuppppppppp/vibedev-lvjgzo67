export const midnight = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate())

export const parseDate = (s: string) => {
  const [y, m, d] = s.split('-').map(Number)
  return midnight(new Date(y, m - 1, d))
}

export const expectedDate = (planted: string, days: number) => {
  const d = parseDate(planted)
  d.setDate(d.getDate() + days)
  return d
}

export const daysLeft = (expected: Date, now = new Date()) =>
  Math.round((midnight(expected).getTime() - midnight(now).getTime()) / 864e5)

export const progressPct = (planted: string, days: number, now = new Date()) => {
  const p = parseDate(planted)
  const t = midnight(now)
  if (t < p) return 0
  const e = expectedDate(planted, days)
  const total = e.getTime() - p.getTime()
  if (total <= 0) return 100
  return Math.min(((t.getTime() - p.getTime()) / total) * 100, 100)
}

export const isFuture = (planted: string, now = new Date()) => midnight(now) < parseDate(planted)

export const formatDisplayDate = (s: string) =>
  parseDate(s).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })

// Aliases for readability in components
export const getExpectedGerminationDate = expectedDate
export const getDaysRemaining = daysLeft
export const getProgressPercent = progressPct
export const isPlantedInFuture = isFuture
export const parseDateString = parseDate
export const normalizeToLocalMidnight = midnight
