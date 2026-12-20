import { initialAnnouncements } from '../data'
import type { Announcement } from '../types'

const STORAGE_KEY = 'sapaunit-announcements-v1'

function isAnnouncement(value: unknown): value is Announcement {
  if (typeof value !== 'object' || value === null) return false
  const item = value as Record<string, unknown>
  return (
    typeof item.id === 'string' &&
    typeof item.title === 'string' &&
    typeof item.category === 'string' &&
    typeof item.date === 'string' &&
    typeof item.summary === 'string' &&
    typeof item.body === 'string' &&
    (item.status === 'draft' || item.status === 'published')
  )
}

export function loadAnnouncements(): Announcement[] {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (!saved) return initialAnnouncements
    const parsed: unknown = JSON.parse(saved)
    if (Array.isArray(parsed) && parsed.every(isAnnouncement)) return parsed
  } catch {
    return initialAnnouncements
  }
  return initialAnnouncements
}

export function saveAnnouncements(announcements: Announcement[]) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(announcements))
}

export function formatDate(date: string) {
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(`${date}T00:00:00`))
}
