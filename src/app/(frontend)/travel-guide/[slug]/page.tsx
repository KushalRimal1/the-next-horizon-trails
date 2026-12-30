import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ContactBand } from '@/components/Bands'
import { InternalSeoLinks } from '@/components/InternalSeoLinks'
import { JsonLd } from '@/components/JsonLd'
import { PageHero } from '@/components/PageHero'
import { RichText, lexicalToPlainText } from '@/components/RichText'
import { getPostBySlug, getSlugs } from '@/lib/data'
import { absoluteUrl, formatDate } from '@/lib/format'
import { buildMetadata } from '@/lib/seo'
import { isPreview } from '@/lib/data'

export const revalidate = 3600
export const dynamicParams = true

type Params = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return (await getSlugs('posts')).map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const post = await getPostBySlug((await params).slug)
  if (!post) return {}
  const meta = await buildMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/travel-guide/${post.slug}`,
    seo: post.seo,
    image: post.coverImage,
  })
  return {
    ...meta,
    openGraph: { ...meta.openGraph, type: 'article', publishedTime: post.publishedAt ?? undefined },
  }
}

export default async function PostPage({ params }: Params) {
  const post = await getPostBySlug((await params).slug)
  if (!post) notFound()
  const words = lexicalToPlainText(post.content).split(' ').length
  const minutes = Math.max(1, Math.round(words / 220))
  const cover = typeof post.coverImage === 'object' ? post.coverImage : null
  const preview = await isPreview()
  const visible = (doc: {
    _status?: string | null
    archived?: boolean | null
    deletedAt?: string | null
  }) => preview || (doc._status === 'published' && !doc.archived && !doc.deletedAt)
  const bases = { treks: '/nepal-treks', tours: '/tours', 'helicopter-tours': '/helicopter-tours' }
  return (
    <>
      <PageHero
        title={post.title}
        intro={post.excerpt}
        image={post.coverImage}
        crumbs={[
          { label: 'Travel Guide', href: '/travel-guide' },
          { label: post.title, href: `/travel-guide/${post.slug}` },
        ]}
      >
        <p style={{ color: '#dce8df', fontSize: 13, marginTop: 6 }}>
          {post.publishedAt ? `${formatDate(post.publishedAt)} · ` : ''}
          {minutes} min read{post.authorName ? ` · ${post.authorName}` : ''}
        </p>
      </PageHero>
      <article className="section">
        <div className="wrap narrow prose">
          <RichText data={post.content} currentPath={`/travel-guide/${post.slug}`} />
          {post.tags?.length ? (
            <p className="muted">Tags: {post.tags.map((t) => t.tag).join(', ')}</p>
          ) : null}
          {post.relatedTrips?.length || post.relatedArticles?.length ? (
            <aside aria-label="Related reading">
              <h2>Continue exploring</h2>
              <ul>
                {post.relatedTrips?.map((item) =>
                  typeof item.value === 'object' && item.value && visible(item.value) ? (
                    <li key={`${item.relationTo}-${item.value.id}`}>
                      <Link href={`${bases[item.relationTo]}/${item.value.slug}`}>
                        {item.value.title}
                      </Link>
                    </li>
                  ) : null,
                )}
                {post.relatedArticles?.map((article) =>
                  typeof article === 'object' && article && visible(article) ? (
                    <li key={article.id}>
                      <Link href={`/travel-guide/${article.slug}`}>{article.title}</Link>
                    </li>
                  ) : null,
                )}
              </ul>
            </aside>
          ) : null}
          <p style={{ marginTop: 32 }}>
            <Link className="text-link" href="/travel-guide">
              ← Back to the travel guide
            </Link>
          </p>
        </div>
      </article>
      <InternalSeoLinks
        kicker="Plan your trek"
        heading="Popular treks & tours featured by our guides"
      />
      <ContactBand image={post.coverImage} />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: post.title,
          description: post.excerpt,
          datePublished: post.publishedAt ?? undefined,
          dateModified: post.updatedAt,
          image: cover?.url ? absoluteUrl(cover.url) : undefined,
          author: post.authorName
            ? { '@type': 'Person', name: post.authorName }
            : { '@type': 'Organization', name: 'The Next Horizon' },
          mainEntityOfPage: absoluteUrl(`/travel-guide/${post.slug}`),
        }}
      />
    </>
  )
}
