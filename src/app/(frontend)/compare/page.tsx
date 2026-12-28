import type { Metadata } from 'next'
import { CompareBoard } from '@/components/CompareBoard'
import { PageHero } from '@/components/PageHero'
import { getAllTripSummaries } from '@/lib/data'
import { buildMetadata } from '@/lib/seo'

export const revalidate = 3600

export async function generateMetadata(): Promise<Metadata> {
  return {
    ...(await buildMetadata({
      title: 'Compare journeys',
      description:
        'Compare selected Nepal treks, tours and helicopter journeys by price, duration, difficulty, altitude and style.',
      path: '/compare',
    })),
    robots: { index: false, follow: true },
  }
}

export default async function ComparePage() {
  const trips = await getAllTripSummaries()
  return (
    <>
      <PageHero
        title="Compare journeys"
        eyebrow="Side by side"
        intro="A clear view of the differences that matter: price, days, difficulty, altitude and the style of the trip."
        crumbs={[{ label: 'Compare journeys', href: '/compare' }]}
      />
      <section className="wrap section">
        <CompareBoard trips={trips} />
      </section>
    </>
  )
}
