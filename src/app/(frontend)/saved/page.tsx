import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHero } from '@/components/PageHero'
import { SavedTrips } from '@/components/SavedTrips'
import { getAllTripSummaries } from '@/lib/data'
import { buildMetadata } from '@/lib/seo'

export const revalidate = 3600

export async function generateMetadata(): Promise<Metadata> {
  return {
    ...(await buildMetadata({
      title: 'Saved journeys',
      description: 'Your shortlist of Nepal treks, tours and helicopter journeys, saved on this device.',
      path: '/saved',
    })),
    robots: { index: false, follow: true },
  }
}

export default async function SavedPage() {
  const trips = await getAllTripSummaries()
  return (
    <>
      <PageHero
        title="Your shortlist"
        eyebrow="Saved journeys"
        intro="The trips you have saved while exploring. They stay on this device until you remove them, so you can compare and come back later."
        crumbs={[{ label: 'Saved journeys', href: '/saved' }]}
      />
      <section className="wrap section">
        <SavedTrips trips={trips} />
      </section>
      <section className="wrap section saved-more">
        <div>
          <span className="section-kicker">More ways to plan</span>
          <h2>Keep the shortlist moving.</h2>
        </div>
        <div className="saved-more-links">
          <Link className="text-link" href="/journeys">
            Browse all journeys <span aria-hidden="true">→</span>
          </Link>
          <Link className="text-link" href="/find-a-trip">
            Filter the catalogue <span aria-hidden="true">→</span>
          </Link>
          <Link className="text-link" href="/compare">
            Compare saved trips <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </>
  )
}
