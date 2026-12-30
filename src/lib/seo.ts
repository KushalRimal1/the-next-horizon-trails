import type { Metadata } from 'next'
import type { Media } from '@/payload-types'
import { absoluteUrl } from './format'
import { isPreview } from './data'
import { stripBoldMarkers } from '@/components/FormattedText'

type Seo = {
  metaTitle?: string | null
  metaDescription?: string | null
  ogImage?: Media | number | null
  noIndex?: boolean | null
} | null | undefined

export async function buildMetadata({
  title,
  description,
  path,
  seo,
  image,
}: {
  title: string
  description?: string | null
  path: string
  seo?: Seo
  image?: Media | number | null
}): Promise<Metadata> {
  const preview = await isPreview()
  const t = seo?.metaTitle || title
  const rawD = stripBoldMarkers(seo?.metaDescription || description || undefined)
  const d =
    rawD && rawD.length > 160
      ? `${rawD.slice(0, 157).replace(/\s+\S*$/, '').trim()}...`
      : rawD
  const img = (typeof seo?.ogImage === 'object' && seo?.ogImage) || (typeof image === 'object' && image) || null
  const ogUrl = img ? (img.sizes?.og?.url || img.url) : '/contact-himalaya.webp'
  return {
    title: t,
    description: d,
    alternates: { canonical: path },
    robots: preview
      ? { index: false, follow: false }
      : seo?.noIndex
        ? { index: false, follow: true }
        : {
            index: true,
            follow: true,
            googleBot: {
              index: true,
              follow: true,
              'max-image-preview': 'large',
              'max-snippet': -1,
            },
          },
    openGraph: {
      title: t,
      description: d,
      url: absoluteUrl(path),
      siteName: 'The Next Horizon',
      locale: 'en_US',
      type: 'website',
      images: ogUrl ? [{ url: absoluteUrl(ogUrl), alt: img?.alt ?? '' }] : undefined,
    },
    twitter: {
      card: ogUrl ? 'summary_large_image' : 'summary',
      title: t,
      description: d,
      images: ogUrl ? [absoluteUrl(ogUrl)] : undefined,
    },
  }
}
