import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound, permanentRedirect } from 'next/navigation'
import { ContactBand } from '@/components/Bands'
import { Img } from '@/components/Img'
import { JsonLd } from '@/components/JsonLd'
import { SimplePageHeader } from '@/components/SimplePageHeader'
import { TripCard } from '@/components/TripCard'
import {
  getCategories,
  getCategoryBySlug,
  getCategorySlugs,
  getCategoryTrips,
} from '@/lib/data'
import { absoluteUrl } from '@/lib/format'
import { buildMetadata } from '@/lib/seo'
import type { Media } from '@/payload-types'

export const revalidate = 3600
export const dynamicParams = true

const SLUG_ALIASES: Record<string, string> = {
  'cultural-and-historical-tours': 'cultural-historical-tours',
  'day-tours-and-short-hikes': 'day-tours-short-hikes',
  'family-and-group-tours': 'family-group-tours',
  'wildlife-and-nature-tours': 'wildlife-nature-tours',
}

type Params = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return (await getCategorySlugs()).map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params
  const resolvedSlug = SLUG_ALIASES[slug] || slug
  const category = await getCategoryBySlug(resolvedSlug)
  if (!category) return {}
  return buildMetadata({
    title: category.seo?.metaTitle || category.name,
    description: category.seo?.metaDescription || category.intro || category.tagline,
    path: `/journeys/${category.slug}`,
    seo: category.seo,
    image: category.heroImage || category.cardImage,
  })
}

export default async function CategoryPage({ params }: Params) {
  const { slug } = await params
  if (SLUG_ALIASES[slug]) {
    permanentRedirect(`/journeys/${SLUG_ALIASES[slug]}`)
  }
  const category = await getCategoryBySlug(slug)
  if (!category) notFound()

  const [trips, allCategories] = await Promise.all([
    getCategoryTrips(category, 50),
    getCategories(),
  ])
  const related = allCategories
    .filter((item) => item.slug !== category.slug && item.navGroup === category.navGroup)
    .slice(0, 4)
  const heroImage = (category.heroImage || category.cardImage) as Media

  return (
    <>
      <SimplePageHeader
        title={category.name}
        richText={category.description ?? null}
        intro={category.intro}
        crumbs={[
          { label: 'Nepal', href: '/journeys' },
          { label: category.name, href: `/journeys/${category.slug}` },
        ]}
      />

      <section className="bg-sage category-trips" aria-labelledby="category-trips-heading">
        <div className="wrap section">
          <div className="section-head">
            <div className="section-head-copy">
              <span className="section-kicker">Journeys</span>
              <h2 id="category-trips-heading">
                {trips.length ? `Ways to explore ${category.name.toLowerCase()}` : 'Journeys coming soon'}
              </h2>
            </div>
            <div className="section-head-aside">
              <p className="section-intro">
                Every trip can run privately on your dates. Use the filters to narrow by difficulty,
                price and length.
              </p>
              <Link className="text-link" href={`/find-a-trip?category=${category.slug}`}>
                Filter these journeys <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
          {trips.length ? (
            <div className="trip-grid" data-count={trips.length}>
              {trips.map((trip) => (
                <TripCard key={trip.id} trip={trip} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <h2>New journeys are being added.</h2>
              <p>Tell us what you have in mind and we will suggest the closest options.</p>
              <Link className="btn" href="/contact#inquiry-form">
                Talk to a trip planner
              </Link>
            </div>
          )}
        </div>
      </section>

      {related.length ? (
        <section className="wrap section related-categories" aria-labelledby="related-categories-heading">
          <div className="section-head">
            <div className="section-head-copy">
              <span className="section-kicker">Keep exploring</span>
              <h2 id="related-categories-heading">Other ways to travel</h2>
            </div>
            <Link className="text-link" href="/journeys">
              All journeys <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="journey-category-grid journey-category-grid--compact">
            {related.map((item) => (
              <article className="journey-category" key={item.id}>
                <Link href={`/journeys/${item.slug}`} className="journey-category-media">
                  <Img media={item.cardImage as Media} sizes="(max-width: 640px) 100vw, 280px" />
                </Link>
                <div className="journey-category-body">
                  <div>
                    <h3>
                      <Link href={`/journeys/${item.slug}`}>{item.name}</Link>
                    </h3>
                    {item.tagline ? <p>{item.tagline}</p> : null}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      ) : null}

      <ContactBand
        heading={`Planning ${category.name.toLowerCase()}?`}
        text="Tell us your dates, group size and what you would like to see. We will reply with a realistic plan and a clear price."
        buttonLabel="Start planning"
        image={(trips[1]?.image as Media) ?? heroImage}
      />

      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: category.name,
          url: absoluteUrl(`/journeys/${category.slug}`),
          description: category.intro || category.tagline,
          mainEntity: trips.length
            ? {
                '@type': 'ItemList',
                numberOfItems: trips.length,
                itemListElement: trips.map((trip, index) => ({
                  '@type': 'ListItem',
                  position: index + 1,
                  name: trip.title,
                  url: absoluteUrl(trip.href),
                })),
              }
            : undefined,
        }}
      />
    </>
  )
}
