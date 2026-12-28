import type { Metadata } from 'next'
import { TripListing } from '@/components/TripListing'
import { pageMetadata } from '@/lib/page-metadata'

export const revalidate = 3600

const defaults: Metadata = {
  title: 'Tours',
  description:
    'Cultural and wildlife tours in Nepal: Kathmandu Valley, Pokhara, Chitwan, Lumbini and Mustang. Day-by-day itineraries and what is included.',
  alternates: { canonical: '/tours' },
}
export const generateMetadata = () => pageMetadata('/tours', defaults)

export default function Page() {
  return (
    <TripListing
      kind="tours"
      path="/tours"
      title="Tours"
      eyebrow="Culture, cities & wildlife"
      intro="Temples and old royal squares in Kathmandu, lakeside Pokhara, rhinos in Chitwan, the birthplace of the Buddha at Lumbini, and the high desert of Mustang."
      kicker="Explore without a long trek"
      heading="Nepal tours"
    />
  )
}
