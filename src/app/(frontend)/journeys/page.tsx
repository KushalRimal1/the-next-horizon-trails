import type { Metadata } from 'next'
import Link from 'next/link'
import { ContactBand } from '@/components/Bands'
import { CategoryExplorer } from '@/components/CategoryExplorer'
import { Img } from '@/components/Img'
import { JsonLd } from '@/components/JsonLd'
import { PageHero } from '@/components/PageHero'
import {
  getAllTripSummaries,
  getCategories,
  tripsInCategory,
} from '@/lib/data'
import { absoluteUrl } from '@/lib/format'
import { buildMetadata } from '@/lib/seo'
import type { Media } from '@/payload-types'

export const revalidate = 3600

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata({
    title: 'Journeys in Nepal | Treks, Tours & Experiences',
    description:
      'Explore every way to travel in Nepal: Himalayan treks, cultural tours, peak climbing, helicopter flights, luxury escapes, family journeys and wildlife safaris.',
    path: '/journeys',
  })
}

const GROUPS = [
  { key: 'trekking', label: 'Trekking regions', intro: 'Long trails, high passes and village life.' },
  { key: 'experiences', label: 'Ways to travel', intro: 'Culture, comfort, wildlife and time above the clouds.' },
  { key: 'explore', label: 'More ideas', intro: 'Start with a conversation and shape the trip around you.' },
] as const

export default async function JourneysPage() {
  const [categories, trips] = await Promise.all([getCategories(), getAllTripSummaries()])
  const hero = categories.find((c) => c.featured && c.heroImage) ?? categories[0]
  const counts = Object.fromEntries(
    categories.map((category) => [category.slug, tripsInCategory(trips, category).length]),
  )

  return (
    <>
      <PageHero
        title="Every way to travel in Nepal"
        eyebrow="Journeys"
        intro="Choose a region, a style of travel or a single idea. Every journey can be shaped around your dates, pace and interests."
        image={hero?.heroImage as Media}
        crumbs={[{ label: 'Journeys', href: '/journeys' }]}
      >
        <div className="hero-quick-links">
          <Link className="btn btn-light" href="/find-a-trip">
            Use the trip finder <span aria-hidden="true">→</span>
          </Link>
          <Link className="btn btn-ghost" href="/contact#inquiry-form">
            Plan a private trip
          </Link>
        </div>
      </PageHero>

      <section className="wrap section journey-intro">
        <div>
          <span className="section-kicker">Start with a feeling</span>
          <h2>Not sure where to begin?</h2>
        </div>
        <p>
          Most travellers start with one of three questions: how many days you have, how high you
          want to sleep, and whether you want a well-known trail or a quieter one. Tell us those
          three things and we will shortlist the right journeys.
        </p>
      </section>

      <section className="wrap section pt-0" aria-label="Browse exploration categories">
        <CategoryExplorer />
      </section>

      {GROUPS.map((group) => {
        const items = categories.filter((category) => category.navGroup === group.key)
        if (!items.length) return null
        return (
          <section
            className={`journey-group${group.key === 'experiences' ? ' journey-group--sage' : ''}`}
            key={group.key}
            aria-labelledby={`group-${group.key}`}
          >
            <div className="wrap section">
              <div className="section-head">
                <div className="section-head-copy">
                  <span className="section-kicker">{group.label}</span>
                  <h2 id={`group-${group.key}`}>{group.intro}</h2>
                </div>
                <Link className="text-link" href="/find-a-trip">
                  Find a trip <span aria-hidden="true">→</span>
                </Link>
              </div>
              <div className="journey-category-grid">
                {items.map((category) => (
                  <article className="journey-category" key={category.id}>
                    <Link href={`/journeys/${category.slug}`} className="journey-category-media">
                      <Img
                        media={category.cardImage as Media}
                        sizes="(max-width: 640px) 100vw, (max-width: 1040px) 50vw, 380px"
                      />
                    </Link>
                    <div className="journey-category-body">
                      <div>
                        <h3>
                          <Link href={`/journeys/${category.slug}`}>{category.name}</Link>
                        </h3>
                        {category.tagline ? <p>{category.tagline}</p> : null}
                        <span className="cat-count">
                          {counts[category.slug] ?? 0}{' '}
                          {(counts[category.slug] ?? 0) === 1 ? 'journey' : 'journeys'}
                        </span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )
      })}

      <ContactBand
        heading="Still deciding?"
        text="Tell us what you want the trip to feel like. We will suggest two or three options and explain the trade-offs honestly."
        buttonLabel="Talk to a trip planner"
        image={hero?.heroImage as Media}
      />

      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'Journeys in Nepal',
          url: absoluteUrl('/journeys'),
          hasPart: categories.map((category) => ({
            '@type': 'TouristDestination',
            name: category.name,
            url: absoluteUrl(`/journeys/${category.slug}`),
            description: category.intro || category.tagline,
          })),
        }}
      />
    </>
  )
}
