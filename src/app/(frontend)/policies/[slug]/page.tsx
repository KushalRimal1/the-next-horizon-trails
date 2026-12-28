import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { PageHero } from '@/components/PageHero'
import { RichText } from '@/components/RichText'
import { getPageBySlug, getSlugs } from '@/lib/data'
import { formatDate } from '@/lib/format'
import { buildMetadata } from '@/lib/seo'

export const revalidate = 3600
export const dynamicParams = true

type Params = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return (await getSlugs('pages')).map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const page = await getPageBySlug((await params).slug)
  if (!page) return {}
  return buildMetadata({ title: page.title, path: `/policies/${page.slug}`, seo: page.seo })
}

export default async function PolicyPage({ params }: Params) {
  const page = await getPageBySlug((await params).slug)
  if (!page) notFound()
  return (
    <>
      <PageHero title={page.title} crumbs={[{ label: page.title, href: `/policies/${page.slug}` }]}>
        <p style={{ color: '#dce8df', fontSize: 13 }}>Last updated {formatDate(page.updatedAt)}</p>
      </PageHero>
      <section className="section"><div className="wrap narrow prose"><RichText data={page.content} /></div></section>
    </>
  )
}
