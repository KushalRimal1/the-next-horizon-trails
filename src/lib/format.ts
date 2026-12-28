export const formatPrice = (n?: number | null, currency = 'USD') =>
  typeof n === 'number' && n >= 0
    ? new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency,
        maximumFractionDigits: 0,
      }).format(n)
    : 'On request'

export const formatAltitude = (m?: number | null) =>
  typeof m === 'number' && m > 0 ? `${m.toLocaleString('en-US')} m` : '—'

export const formatDays = (d?: number | null) =>
  typeof d === 'number' && d > 0 ? `${d} ${d === 1 ? 'day' : 'days'}` : '—'

export const formatDate = (iso?: string | null) =>
  iso
    ? new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
    : ''

export const siteUrl = () =>
  (process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000').replace(/\/$/, '')

export const absoluteUrl = (path: string) =>
  path.startsWith('http') ? path : `${siteUrl()}${path}`

/** CMS file URLs come back absolute; use a site-relative path so Next.js image optimisation accepts them. */
export const mediaSrc = (url?: string | null) => {
  if (!url) return ''
  const base = siteUrl()
  if (url.startsWith(base)) return url.slice(base.length) || '/'
  try {
    const u = new URL(url)
    if (u.pathname.startsWith('/api/media/')) return `${u.pathname}${u.search}`
  } catch {
    /* already relative */
  }
  return url
}
