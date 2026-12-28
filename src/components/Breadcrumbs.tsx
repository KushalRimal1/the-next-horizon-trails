import { JsonLd } from './JsonLd'
import { absoluteUrl } from '@/lib/format'

export type Crumb = { label: string; href: string }

/** Preserves BreadcrumbList structured data for SEO without rendering visible breadcrumb trails. */
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const all = [{ label: 'Home', href: '/' }, ...items]
  return (
    <JsonLd
      data={{
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: all.map((c, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: c.label,
          item: absoluteUrl(c.href),
        })),
      }}
    />
  )
}
