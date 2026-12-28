/**
 * Small browser-side helpers for the wishlist and comparison tools.
 * Only trip ids are stored; the server pages already have the trip data.
 */
export const SAVED_KEY = 'tnh:saved-trips'
export const COMPARE_KEY = 'tnh:compare-trips'
export const SAVED_EVENT = 'tnh:saved'
export const COMPARE_EVENT = 'tnh:compare'
export const COMPARE_LIMIT = 4

function read(key: string): string[] {
  try {
    const raw = window.localStorage.getItem(key)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed.filter((v): v is string => typeof v === 'string') : []
  } catch {
    return []
  }
}

function write(key: string, items: string[], event: string) {
  try {
    window.localStorage.setItem(key, JSON.stringify(items))
  } catch {
    /* storage can be unavailable in private mode */
  }
  window.dispatchEvent(new Event(event))
}

export const readSaved = () => (typeof window === 'undefined' ? [] : read(SAVED_KEY))
export const readCompare = () => (typeof window === 'undefined' ? [] : read(COMPARE_KEY))

export function toggleSaved(id: string) {
  const items = read(SAVED_KEY)
  const exists = items.includes(id)
  const next = exists ? items.filter((v) => v !== id) : [...items, id]
  write(SAVED_KEY, next, SAVED_EVENT)
  return !exists
}

export function toggleCompare(id: string): { selected: boolean; full: boolean } {
  const items = read(COMPARE_KEY)
  if (items.includes(id)) {
    write(
      COMPARE_KEY,
      items.filter((v) => v !== id),
      COMPARE_EVENT,
    )
    return { selected: false, full: false }
  }
  if (items.length >= COMPARE_LIMIT) return { selected: false, full: true }
  write(COMPARE_KEY, [...items, id], COMPARE_EVENT)
  return { selected: true, full: false }
}

export function clearSaved() {
  write(SAVED_KEY, [], SAVED_EVENT)
}

export function clearCompare() {
  write(COMPARE_KEY, [], COMPARE_EVENT)
}

export function subscribe(key: 'saved' | 'compare', callback: () => void) {
  if (typeof window === 'undefined') return () => {}
  const event = key === 'saved' ? SAVED_EVENT : COMPARE_EVENT
  window.addEventListener(event, callback)
  window.addEventListener('storage', callback)
  return () => {
    window.removeEventListener(event, callback)
    window.removeEventListener('storage', callback)
  }
}
