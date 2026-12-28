import type { Metadata } from 'next'
import { Suspense } from 'react'
import { PageHero } from '@/components/PageHero'
import { TripCard } from '@/components/TripCard'
import { TripResults } from '@/components/TripResults'
import { getAllTripSummaries, getCategories } from '@/lib/data'
import { pageMetadata } from '@/lib/page-metadata'

export const revalidate = 3600

const defaults: Metadata = {
  title: 'Find a trip',
  description:
    'Search and filter every Nepal trek, tour and helicopter journey by destination, style, difficulty, duration and price.',
  alternates: { canonical: '/find-a-trip' },
}
export const generateMetadata = () => pageMetadata('/find-a-trip', defaults)

export default async function FindATripPage() {
  const [trips, categories] = await Promise.all([getAllTripSummaries(), getCategories()])
  return (
    <>
      <PageHero
        title="Find your journey"
        eyebrow="Trip finder"
        intro="Search every journey by name, or narrow the list by destination, style, difficulty, length and price. Can't see what you want? We plan private and custom trips too."
        crumbs={[{ label: 'Find a trip', href: '/find-a-trip' }]}
      />
      <section className="section">
        <div className="wrap">
          {/* The full list is in the initial HTML; filters apply in the browser. */}
          <Suspense
            fallback={
              <div className="trip-grid">
                {trips.map((trip) => (
                  <TripCard key={trip.id} trip={trip} />
                ))}
              </div>
            }
          >
            <TripResults
              trips={trips}
              categories={categories.map((category) => ({
                value: category.slug,
                label: category.name,
              }))}
            />
          </Suspense>
        </div>
      </section>
    </>
  )
}
