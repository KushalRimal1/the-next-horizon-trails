import 'server-only'
import config from '@payload-config'
import { draftMode, headers } from 'next/headers'
import { permanentRedirect } from 'next/navigation'
import { getPayload, type Where } from 'payload'
import { cache } from 'react'
import type {
  AboutPage,
  Destination,
  Faq,
  HelicopterTour,
  Homepage,
  Media,
  Post,
  Review,
  SiteSetting,
  Tour,
  Trek,
  TripCategory,
} from '@/payload-types'
export type { Destination } from '@/payload-types'
export type { TripCategory } from '@/payload-types'

export const payloadClient = cache(() => getPayload({ config }))

/** True only when an editor has turned on preview from the admin panel. */
export const isPreview = cache(async () => {
  try {
    if (!(await draftMode()).isEnabled) return false
    const payload = await payloadClient()
    const { user } = await payload.auth({ headers: await headers() })
    return Boolean(user && (user.role === 'admin' || user.role === 'editor'))
  } catch {
    return false // outside a request (e.g. generateStaticParams)
  }
})

type CacheEntry<T> = { data: T; expires: number }
const globalForCache = globalThis as unknown as {
  __tnhMemoryCache?: Map<string, CacheEntry<unknown>>
  __tnhClearDataCache?: () => void
}
const memoryCache = (globalForCache.__tnhMemoryCache ??= new Map<string, CacheEntry<unknown>>())

function getCached<T>(key: string): T | undefined {
  const entry = memoryCache.get(key)
  if (!entry) return undefined
  if (Date.now() > entry.expires) {
    memoryCache.delete(key)
    return undefined
  }
  return entry.data as T
}

function setCached<T>(key: string, data: T, ttlMs = 10_000): T {
  const isBuild = process.env.NEXT_PHASE === 'phase-production-build'
  const effectiveTtl = isBuild ? ttlMs : Math.min(ttlMs, 10_000)
  memoryCache.set(key, { data, expires: Date.now() + effectiveTtl })
  return data
}

export function clearDataCache() {
  memoryCache.clear()
}
;(globalThis as unknown as { __tnhClearDataCache?: () => void }).__tnhClearDataCache =
  clearDataCache

const publishedOnly = async (where: Where = {}): Promise<Where> =>
  (await isPreview())
    ? where
    : { and: [where, { _status: { equals: 'published' } }, { archived: { not_equals: true } }] }

export type TripCollection = 'treks' | 'tours' | 'helicopter-tours'
export type AnyTrip = Trek | Tour | HelicopterTour

export const getTrips = cache(async <C extends TripCollection>(collection: C, limit = 100) => {
  const draft = await isPreview()
  const cacheKey = `trips:${collection}:${limit}`
  if (!draft) {
    const cached =
      getCached<C extends 'treks' ? Trek[] : C extends 'tours' ? Tour[] : HelicopterTour[]>(
        cacheKey,
      )
    if (cached) return cached
  }
  const payload = await payloadClient()
  const res = await payload.find({
    collection,
    where: await publishedOnly(),
    sort: 'sortOrder',
    limit,
    depth: 1,
    draft,
  })
  const docs = res.docs as unknown as C extends 'treks'
    ? Trek[]
    : C extends 'tours'
      ? Tour[]
      : HelicopterTour[]
  if (!draft) {
    setCached(cacheKey, docs, 900_000)
  }
  return docs
})

export const getTripBySlug = cache(
  async <C extends TripCollection>(collection: C, slug: string) => {
    const draft = await isPreview()
    const cacheKey = `trip:${collection}:${slug}`
    if (!draft) {
      const cached = getCached<
        (C extends 'treks' ? Trek : C extends 'tours' ? Tour : HelicopterTour) | null
      >(cacheKey)
      if (cached !== undefined) return cached
    }
    const payload = await payloadClient()
    const res = await payload.find({
      collection,
      where: await publishedOnly({ slug: { equals: slug } }),
      limit: 1,
      depth: 2,
      draft,
    })
    if (!res.docs[0]) await followRedirect(collection, slug)
    const doc = (res.docs[0] ?? null) as unknown as
      (C extends 'treks' ? Trek : C extends 'tours' ? Tour : HelicopterTour) | null
    if (!draft && doc) {
      setCached(cacheKey, doc, 300_000)
    }
    return doc
  },
)

export const getSlugs = cache(
  async (collection: TripCollection | 'posts' | 'pages'): Promise<string[]> => {
    const cacheKey = `slugs:${collection}`
    const cached = getCached<string[]>(cacheKey)
    if (cached) return cached
    const payload = await payloadClient()
    const res = await payload.find({
      collection,
      where: { and: [{ _status: { equals: 'published' } }, { archived: { not_equals: true } }] },
      limit: 1000,
      depth: 0,
      select: { slug: true },
    })
    const slugs = res.docs.map((d) => (d as { slug: string }).slug)
    setCached(cacheKey, slugs, 300_000)
    return slugs
  },
)

export const getPosts = cache(async (limit = 50): Promise<Post[]> => {
  const draft = await isPreview()
  const cacheKey = `posts:${limit}`
  if (!draft) {
    const cached = getCached<Post[]>(cacheKey)
    if (cached) return cached
  }
  const payload = await payloadClient()
  const where = await publishedOnly()
  const res = await withRetry(() =>
    payload.find({
      collection: 'posts',
      where,
      sort: '-publishedAt',
      limit,
      depth: 1,
      draft,
    }),
  )
  const docs = res.docs as Post[]
  if (!draft) setCached(cacheKey, docs, 300_000)
  return docs
})

export const getPostBySlug = cache(async (slug: string): Promise<Post | null> => {
  const draft = await isPreview()
  const cacheKey = `post:${slug}`
  if (!draft) {
    const cached = getCached<Post | null>(cacheKey)
    if (cached !== undefined) return cached
  }
  const payload = await payloadClient()
  const where = await publishedOnly({ slug: { equals: slug } })
  const res = await withRetry(() =>
    payload.find({
      collection: 'posts',
      where,
      limit: 1,
      depth: 1,
      draft,
    }),
  )
  if (!res.docs[0]) await followRedirect('posts', slug)
  const doc = (res.docs[0] as Post) ?? null
  if (!draft && doc) setCached(cacheKey, doc, 300_000)
  return doc
})

export const getPageBySlug = cache(async (slug: string) => {
  const draft = await isPreview()
  const cacheKey = `page:${slug}`
  if (!draft) {
    const cached = getCached<any>(cacheKey)
    if (cached !== undefined) return cached
  }
  const payload = await payloadClient()
  const res = await payload.find({
    collection: 'pages',
    where: await publishedOnly({ slug: { equals: slug } }),
    limit: 1,
    draft,
  })
  if (!res.docs[0]) await followRedirect('pages', slug)
  const doc = res.docs[0] ?? null
  if (!draft && doc) setCached(cacheKey, doc, 300_000)
  return doc
})

export const getSettings = cache(async (): Promise<SiteSetting> => {
  const cached = getCached<SiteSetting>('site-settings')
  if (cached) return cached
  const payload = await payloadClient()
  const res = (await withRetry(() =>
    payload.findGlobal({
      slug: 'site-settings',
      depth: 1,
      overrideAccess: false,
    }),
  )) as SiteSetting
  setCached('site-settings', res, 300_000)
  return res
})

export const getHomepage = cache(async (): Promise<Homepage> => {
  const draft = await isPreview()
  const cacheKey = 'homepage'
  if (!draft) {
    const cached = getCached<Homepage>(cacheKey)
    if (cached) return cached
  }
  const payload = await payloadClient()
  const res = (await withRetry(() =>
    payload.findGlobal({ slug: 'homepage', depth: 2, draft }),
  )) as Homepage
  if (!draft) setCached(cacheKey, res, 300_000)
  return res
})

export const getAbout = cache(async (): Promise<AboutPage> => {
  const draft = await isPreview()
  const cacheKey = 'about-page'
  if (!draft) {
    const cached = getCached<AboutPage>(cacheKey)
    if (cached) return cached
  }
  const payload = await payloadClient()
  const res = (await withRetry(() =>
    payload.findGlobal({ slug: 'about-page', depth: 1, draft }),
  )) as AboutPage
  if (!draft) setCached(cacheKey, res, 300_000)
  return res
})

export const getDestinations = cache(async (): Promise<Destination[]> => {
  const cached = getCached<Destination[]>('destinations')
  if (cached) return cached
  const payload = await payloadClient()
  const res = await payload.find({
    collection: 'destinations',
    sort: 'sortOrder',
    limit: 100,
    depth: 1,
  })
  const docs = res.docs as Destination[]
  setCached('destinations', docs, 300_000)
  return docs
})

/** Every published trip category, in display order. */
export const getCategories = cache(async (limit = 100) => {
  const cacheKey = `categories:${limit}`
  const cached = getCached<TripCategory[]>(cacheKey)
  if (cached) return cached
  const payload = await payloadClient()
  const res = await payload.find({
    collection: 'trip-categories',
    sort: 'sortOrder',
    limit,
    depth: 1,
  })
  const docs = res.docs as TripCategory[]
  setCached(cacheKey, docs, 300_000)
  return docs
})

async function withRetry<T>(fn: () => Promise<T>, retries = 3): Promise<T> {
  let lastErr: unknown
  for (let i = 0; i < retries; i++) {
    try {
      return await fn()
    } catch (err) {
      lastErr = err
      const msg = String(err) + String((err as { cause?: unknown })?.cause ?? '')
      const isSocket = /fetch failed|UND_ERR_SOCKET|other side closed|ECONNRESET/i.test(msg)
      if (!isSocket || i === retries - 1) throw err
      await new Promise((r) => setTimeout(r, 250 * (i + 1)))
    }
  }
  throw lastErr
}

export const getCategoryBySlug = cache(async (slug: string) => {
  const cacheKey = `category:${slug}`
  const cached = getCached<TripCategory | null>(cacheKey)
  if (cached !== undefined) return cached
  const payload = await payloadClient()
  const res = await withRetry(() =>
    payload.find({
      collection: 'trip-categories',
      where: { slug: { equals: slug } },
      limit: 1,
      depth: 2,
    }),
  )
  const doc = (res.docs[0] as TripCategory) ?? null
  if (doc) setCached(cacheKey, doc, 300_000)
  return doc
})

export const getCategorySlugs = cache(async (): Promise<string[]> => {
  const cached = getCached<string[]>('category-slugs')
  if (cached) return cached
  const payload = await payloadClient()
  const res = await payload.find({
    collection: 'trip-categories',
    limit: 500,
    depth: 0,
    select: { slug: true, sortOrder: true },
  })
  const slugs = res.docs.map((d) => (d as { slug: string }).slug)
  setCached('category-slugs', slugs, 300_000)
  return slugs
})

export const getFaqs = cache(async (limit = 20): Promise<Faq[]> => {
  const cacheKey = `faqs:${limit}`
  const cached = getCached<Faq[]>(cacheKey)
  if (cached) return cached
  const payload = await payloadClient()
  const res = await payload.find({ collection: 'faqs', sort: 'order', limit })
  const docs = res.docs as Faq[]
  setCached(cacheKey, docs, 300_000)
  return docs
})

export const getApprovedReviews = cache(async (limit = 6): Promise<Review[]> => {
  const cacheKey = `approved_reviews:${limit}`
  const cached = getCached<Review[]>(cacheKey)
  if (cached) return cached
  const payload = await payloadClient()
  const res = await payload.find({
    collection: 'reviews',
    where: { and: [{ approved: { equals: true } }, { genuineConfirmed: { equals: true } }] },
    limit,
    sort: '-travelDate',
  })
  const docs = res.docs as Review[]
  setCached(cacheKey, docs, 300_000)
  return docs
})

/** Approved reviews mentioning a trip, matched on the free-text trip name. */
export const getTripReviews = cache(async (tripName: string, limit = 4): Promise<Review[]> => {
  const cacheKey = `reviews:${tripName}:${limit}`
  const cached = getCached<Review[]>(cacheKey)
  if (cached) return cached
  const payload = await payloadClient()
  const res = await payload.find({
    collection: 'reviews',
    where: {
      and: [
        { approved: { equals: true } },
        { genuineConfirmed: { equals: true } },
        { tripName: { equals: tripName } },
      ],
    },
    limit,
    sort: '-travelDate',
  })
  const docs = res.docs as Review[]
  setCached(cacheKey, docs, 300_000)
  return docs
})

/** Lightweight trip summaries for the trip finder and inquiry form. */
export type TripSummary = {
  id: string
  kind: TripCollection
  title: string
  href: string
  slug: string
  summary: string
  destination: string
  destinationName: string
  country: string
  style: string
  durationDays: number
  difficulty?: string | null
  maxAltitude?: number | null
  bestSeasons?: string[] | null
  region?: string | null
  priceFrom?: number | null
  currency?: string | null
  image?: Media | null
  placeholder: boolean
  categories: string[]
  categoryNames: string[]
  badges: string[]
  featured: boolean
  location: string
}

const BASE: Record<TripCollection, string> = {
  treks: '/nepal-treks',
  tours: '/tours',
  'helicopter-tours': '/helicopter-tours',
}

export const toSummary = (kind: TripCollection, t: AnyTrip): TripSummary => {
  const categoryObjects = ((t.categories ?? []) as unknown[])
    .filter((c): c is TripCategory => typeof c === 'object' && c !== null)
    .filter((c) => Boolean(c.slug))
  return {
    id: `${kind}-${t.id}`,
    kind,
    title: t.title,
    href: `${BASE[kind]}/${t.slug}`,
    slug: t.slug,
    summary: t.summary,
    destination: typeof t.destination === 'object' ? t.destination.slug : String(t.destination),
    destinationName: typeof t.destination === 'object' ? t.destination.name : '',
    country: typeof t.destination === 'object' ? t.destination.country : '',
    style:
      kind === 'treks'
        ? 'trekking'
        : kind === 'helicopter-tours'
          ? 'helicopter'
          : (t as Tour).travelStyle,
    durationDays: t.durationDays,
    difficulty: 'difficulty' in t ? t.difficulty : null,
    maxAltitude: 'maxAltitude' in t ? t.maxAltitude : null,
    bestSeasons: 'bestSeasons' in t ? t.bestSeasons : null,
    region: 'region' in t ? (t.region ?? null) : null,
    priceFrom:
      t.pricing?.priceFrom == null
        ? null
        : t.pricing.priceFrom * (1 - (t.pricing.discountPercent || 0) / 100),
    currency: t.pricing?.currency || 'USD',
    image: typeof t.heroImage === 'object' ? t.heroImage : null,
    placeholder: t.contentStatus === 'placeholder',
    categories: categoryObjects.map((c) => c.slug),
    categoryNames: categoryObjects.map((c) => c.name),
    badges: (t.badges ?? []).filter(Boolean).map(String),
    featured: Boolean(t.featured),
    location:
      typeof t.destination === 'object' && t.destination?.name
        ? [t.destination.name, t.destination.country].filter(Boolean).join(', ')
        : 'Nepal',
  }
}

export const getAllTripSummaries = cache(async (): Promise<TripSummary[]> => {
  const draft = await isPreview()
  const cacheKey = 'all_trip_summaries'
  if (!draft) {
    const cached = getCached<TripSummary[]>(cacheKey)
    if (cached) return cached
  }
  const payload = await payloadClient()
  const [treksRes, toursRes, heliRes] = await Promise.all([
    payload.find({
      collection: 'treks',
      where: await publishedOnly(),
      sort: 'sortOrder',
      limit: 100,
      depth: 1,
      draft,
    }),
    payload.find({
      collection: 'tours',
      where: await publishedOnly(),
      sort: 'sortOrder',
      limit: 100,
      depth: 1,
      draft,
    }),
    payload.find({
      collection: 'helicopter-tours',
      where: await publishedOnly(),
      sort: 'sortOrder',
      limit: 100,
      depth: 1,
      draft,
    }),
  ])
  const summaries: TripSummary[] = [
    ...treksRes.docs.map((t) => toSummary('treks', t as Trek)),
    ...toursRes.docs.map((t) => toSummary('tours', t as Tour)),
    ...heliRes.docs.map((t) => toSummary('helicopter-tours', t as HelicopterTour)),
  ]
  if (!draft) {
    setCached(cacheKey, summaries, 300_000)
  }
  return summaries
})

/** Trips in a category. Explicit category links win; a few sensible fallbacks keep older content visible. */
export function tripsInCategory(all: TripSummary[], category: TripCategory): TripSummary[] {
  const explicit = all.filter((t) => t.categories.includes(category.slug))
  if (explicit.length) return explicit
  const slug = category.slug
  return all.filter((t) => {
    if (slug.includes('everest')) return t.destination === 'everest'
    if (slug.includes('annapurna')) return t.destination === 'annapurna'
    if (slug.includes('langtang')) return t.destination === 'langtang'
    if (slug.includes('manaslu')) return t.destination === 'manaslu'
    if (slug.includes('helicopter')) return t.kind === 'helicopter-tours'
    if (slug.includes('day-tour') || slug.includes('short-hike')) return t.durationDays <= 4
    if (slug.includes('wildlife')) return t.style === 'wildlife'
    if (slug.includes('family')) return t.style === 'family'
    if (slug.includes('luxury')) return t.style === 'luxury' || t.badges.includes('luxury')
    if (slug.includes('peak')) return t.style === 'peak-climbing'
    if (slug.includes('adventure')) return t.style === 'adventure'
    if (slug.includes('trek')) return t.kind === 'treks'
    if (slug.includes('cultural')) return t.style === 'cultural'
    return false
  })
}

export const getCategoryTrips = async (category: TripCategory, limit = 12) => {
  const all = await getAllTripSummaries()
  return tripsInCategory(all, category).slice(0, limit)
}

export const getRelatedTrips = async (trip: TripSummary, limit = 3) => {
  const all = await getAllTripSummaries()
  const sameCategory = all.filter(
    (t) =>
      t.id !== trip.id &&
      (t.categories.some((c) => trip.categories.includes(c)) || t.destination === trip.destination),
  )
  const rest = all.filter((t) => t.id !== trip.id && !sameCategory.includes(t))
  return [...sameCategory, ...rest].slice(0, limit)
}

export const getTripsByBadge = async (badge: string, limit = 6) => {
  const all = await getAllTripSummaries()
  const tagged = all.filter((t) => t.badges.includes(badge))
  return (tagged.length ? tagged : all.filter((t) => t.featured)).slice(0, limit)
}

const paths = {
  treks: '/nepal-treks',
  tours: '/tours',
  'helicopter-tours': '/helicopter-tours',
  posts: '/travel-guide',
  pages: '/policies',
}
async function followRedirect(collection: keyof typeof paths, slug: string) {
  const payload = await payloadClient()
  const result = await payload.find({
    collection: 'redirects',
    where: { from: { equals: `${paths[collection]}/${slug}` } },
    limit: 1,
  })
  const redirect = result.docs[0]
  if (!redirect) return
  const target = await payload.findByID({
    collection,
    id: Number(redirect.documentId),
    disableErrors: true,
    depth: 0,
  })
  if (
    target &&
    target._status === 'published' &&
    !target.archived &&
    !target.deletedAt &&
    target.slug !== slug
  ) {
    permanentRedirect(`${paths[collection]}/${target.slug}`)
  }
}

export async function getTripDurationsByHref(): Promise<Record<string, number>> {
  const key = 'trip-durations-by-href'
  const cached = getCached<Record<string, number>>(key)
  if (cached) return cached

  const payload = await payloadClient()
  const where: Where = { and: [{ _status: { equals: 'published' } }, { archived: { not_equals: true } }] }
  const [treks, tours, helis] = await Promise.all([
    payload.find({ collection: 'treks', where, limit: 100, depth: 0, select: { slug: true, durationDays: true } }),
    payload.find({ collection: 'tours', where, limit: 100, depth: 0, select: { slug: true, durationDays: true } }),
    payload.find({ collection: 'helicopter-tours', where, limit: 100, depth: 0, select: { slug: true, durationDays: true } }),
  ])

  const map: Record<string, number> = {}
  for (const doc of treks.docs) {
    if (doc.slug && typeof doc.durationDays === 'number') map[`/nepal-treks/${doc.slug}`] = doc.durationDays
  }
  for (const doc of tours.docs) {
    if (doc.slug && typeof doc.durationDays === 'number') map[`/tours/${doc.slug}`] = doc.durationDays
  }
  for (const doc of helis.docs) {
    if (doc.slug && typeof doc.durationDays === 'number') map[`/helicopter-tours/${doc.slug}`] = doc.durationDays
  }

  return setCached(key, map)
}
