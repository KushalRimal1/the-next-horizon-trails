import type { Photo } from './photos'

/** Wikimedia asks automated clients to identify themselves. */
const USER_AGENT = `TheNextHorizonWebsite/1.0 (seed script; ${process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000'})`

export async function downloadPhoto(p: Photo, attempts = 3): Promise<Buffer | null> {
  if (process.env.SKIP_PHOTO_DOWNLOAD) return null
  for (let i = 0; i < attempts; i++) {
    try {
      const res = await fetch(p.url, { headers: { 'User-Agent': USER_AGENT }, signal: AbortSignal.timeout(45_000) })
      if (res.ok) {
        const buf = Buffer.from(await res.arrayBuffer())
        if (buf.length > 10_000) return buf
      }
      if (res.status === 404) return null
      await new Promise((r) => setTimeout(r, 1500 * (i + 1)))
    } catch {
      await new Promise((r) => setTimeout(r, 1500 * (i + 1)))
    }
  }
  return null
}

/** Run async jobs with a small concurrency limit (be polite to Wikimedia). */
export async function mapLimit<T, R>(items: T[], limit: number, fn: (item: T) => Promise<R>): Promise<R[]> {
  const out: R[] = new Array(items.length)
  let next = 0
  await Promise.all(
    Array.from({ length: Math.min(limit, items.length) }, async () => {
      while (next < items.length) {
        const i = next++
        out[i] = await fn(items[i])
      }
    }),
  )
  return out
}
