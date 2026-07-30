import { useCallback, useEffect, useState } from 'react'

const STORAGE_KEY = 'dark-mode'

function getSystemPreference(): boolean {
  return window.matchMedia('(prefers-color-scheme: dark)').matches
}

function getStoredPreference(): boolean | null {
  const stored = localStorage.getItem(STORAGE_KEY)
  if (stored === 'true') return true
  if (stored === 'false') return false
  return null
}

export function useDarkMode() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    const stored = getStoredPreference()
    return stored !== null ? stored : getSystemPreference()
  })

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark)
    localStorage.setItem(STORAGE_KEY, String(isDark))
  }, [isDark])

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    const handler = (e: MediaQueryListEvent) => {
      if (getStoredPreference() === null) {
        setIsDark(e.matches)
      }
    }
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  const toggle = useCallback(() => setIsDark((p) => !p), [])

  return { isDark, toggle }
}
