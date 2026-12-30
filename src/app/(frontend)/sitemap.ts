import type { MetadataRoute } from 'next'
import { payloadClient, getSettings, getHomepage, getAbout, getCategories } from '@/lib/data'
import { siteUrl } from '@/lib/format'

export const revalidate = 3600

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteUrl()
  const payload = await payloadClient()
  const [settings, home, about, categories] = await Promise.all([
    getSettings(),
    getHomepage(),
    getAbout(),
    getCategories(),
  ])
  const hidden = new Set(
    (settings.pageSeo || []).filter((p) => p.seo?.noIndex).map((p) => p.path as string),
  )
  if (home.seo?.noIndex) hidden.add('/')
  if (about.seo?.noIndex) hidden.add('/about')
  const published = {
    and: [{ _status: { equals: 'published' } }, { archived: { not_equals: true } }],
  } as import('payload').Where
  const sources = [
    ['treks', '/nepal-treks'],
    ['tours', '/tours'],
    ['helicopter-tours', '/helicopter-tours'],
    ['posts', '/travel-guide'],
    ['pages', '/policies'],
  ] as const

  const entries: MetadataRoute.Sitemap = [
    '/',
    '/journeys',
    '/nepal-treks',
    '/tours',
    '/helicopter-tours',
    '/travel-guide',
    '/about',
    '/about/our-team',
    '/about/alerts',
    '/about/how-to-book',
    '/about/sustainable-tourism',
    '/about/legal-documents',
    '/about/risk-free-booking',
    '/about/reviews',
    '/about/why-nht',
    '/contact',
    '/book',
    '/find-a-trip',
  ]
    .filter((p) => !hidden.has(p))
    .map((p) => ({ url: `${base}${p}`, changeFrequency: 'weekly', priority: p === '/' ? 1 : 0.8 }))

  // Individual team member profile pages (/about/our-team/<slug>)
  const slugifyName = (name: string) =>
    name
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
  for (const leader of about.coFounders ?? []) {
    if (!leader?.name) continue
    const path = `/about/our-team/${slugifyName(leader.name)}`
    if (hidden.has(path)) continue
    entries.push({
      url: `${base}${path}`,
      lastModified: about.updatedAt || undefined,
      changeFrequency: 'monthly',
      priority: 0.65,
    })
  }

  for (const category of categories) {
    if (category.seo?.noIndex) continue
    entries.push({
      url: `${base}/journeys/${category.slug}`,
      lastModified: category.updatedAt || undefined,
      changeFrequency: 'monthly',
      priority: 0.75,
    })
  }

  for (const [collection, path] of sources) {
    const res = await payload.find({
      collection,
      where: published,
      pagination: false,
      depth: 0,
      select: { slug: true, updatedAt: true, seo: true },
    })
    for (const d of res.docs as {
      slug: string
      updatedAt: string
      seo?: { noIndex?: boolean | null }
    }[]) {
      if (d.seo?.noIndex) continue
      entries.push({
        url: `${base}${path}/${d.slug}`,
        lastModified: d.updatedAt,
        changeFrequency: 'monthly',
        priority: collection === 'pages' ? 0.3 : 0.7,
      })
    }
  }
  return entries
}
