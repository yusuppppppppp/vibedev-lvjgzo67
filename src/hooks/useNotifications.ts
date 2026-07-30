import { useCallback, useEffect, useRef } from 'react'
import type { SeedEntry } from '../types/SeedEntry'

interface NotificationPayload {
  title: string
  body: string
  tag: string
}

function sendNotification(payload: NotificationPayload) {
  if (Notification.permission === 'granted') {
    new Notification(payload.title, {
      body: payload.body,
      tag: payload.tag,
      icon: '/favicon.svg',
    })
  }
}

function checkDueSeeds(seeds: SeedEntry[]) {
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  for (const seed of seeds) {
    if (seed.isSprouted) continue

    const expected = new Date(seed.plantedDate)
    expected.setDate(expected.getDate() + seed.daysToGerminate)
    expected.setHours(0, 0, 0, 0)

    const diff = expected.getTime() - today.getTime()
    const daysLeft = Math.round(diff / (1000 * 60 * 60 * 24))

    if (daysLeft === 0) {
      sendNotification({
        title: 'Germination Day! \u{1F331}',
        body: `${seed.plantName} should be sprouting today!`,
        tag: `germination-${seed.id}`,
      })
    } else if (daysLeft < 0 && daysLeft > -3) {
      sendNotification({
        title: 'Overdue! \u26A0\uFE0F',
        body: `${seed.plantName} is ${Math.abs(daysLeft)} days overdue for germination.`,
        tag: `overdue-${seed.id}`,
      })
    }
  }
}

export function useNotifications(seeds: SeedEntry[]) {
  const hasRequested = useRef(false)

  const requestPermission = useCallback(async () => {
    if (hasRequested.current) return
    hasRequested.current = true
    if ('Notification' in window && Notification.permission === 'default') {
      await Notification.requestPermission()
    }
  }, [])

  useEffect(() => {
    if (seeds.length === 0) return
    checkDueSeeds(seeds)

    const interval = setInterval(() => {
      checkDueSeeds(seeds)
    }, 60 * 60 * 1000)

    return () => clearInterval(interval)
  }, [seeds])

  return { requestPermission }
}
