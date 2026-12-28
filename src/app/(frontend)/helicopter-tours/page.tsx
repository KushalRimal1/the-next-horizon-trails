import type { Metadata } from 'next'
import { TripListing } from '@/components/TripListing'
import { pageMetadata } from '@/lib/page-metadata'

export const revalidate = 3600

const defaults: Metadata = {
  title: 'Helicopter Tours',
  description:
    'Helicopter tours in Nepal to Everest Base Camp and Annapurna Base Camp, with private or shared charter options.',
  alternates: { canonical: '/helicopter-tours' },
}
export const generateMetadata = () => pageMetadata('/helicopter-tours', defaults)

export default function Page() {
  return (
    <TripListing
      kind="helicopter-tours"
      path="/helicopter-tours"
      title="Helicopter Tours"
      eyebrow="Scenic flights"
      intro="See Everest and the Annapurna Sanctuary from the air in a single morning. We confirm route, timing and flight conditions with the licensed operator before you book."
      kicker="The Himalaya from the air"
      heading="Helicopter tours"
    />
  )
}
