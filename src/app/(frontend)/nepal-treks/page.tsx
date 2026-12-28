import type { Metadata } from 'next'
import { TripListing } from '@/components/TripListing'
import { pageMetadata } from '@/lib/page-metadata'

export const revalidate = 3600

const defaults: Metadata = {
  title: 'Nepal Treks',
  description:
    'Guided treks in Nepal: Everest Base Camp, Annapurna Base Camp, Manaslu Circuit, Annapurna Circuit and Langtang Valley. Day-by-day itineraries, altitude and seasons.',
  alternates: { canonical: '/nepal-treks' },
}
export const generateMetadata = () => pageMetadata('/nepal-treks', defaults)

export default function Page() {
  return (
    <TripListing
      kind="treks"
      path="/nepal-treks"
      title="Nepal Trekking"
      intro="Guided multi-day treks across Nepal’s iconic Himalayan regions."
      paragraphs={[
        'Looking to hike in the foothills of the world’s highest mountains and experience Nepal’s rich mountain cultures? With dramatic peaks rising above 8,000 meters, Nepal is an extraordinary destination for trekkers seeking breathtaking scenery, quiet alpine trails, and warm local hospitality.',
        'Nepal is home to eight of the world’s fourteen highest peaks - including Everest, Kanchenjunga, Lhotse, Makalu, Cho Oyu, Dhaulagiri I, Manaslu, and Annapurna I. Whether you are planning a gentle scenic hike or a high-altitude expedition pass, there is a trail suited to every pace and experience level.',
        'Trekking in Nepal is about far more than mountain views. Each region carries its own distinct rhythm and culture - from the iconic Sherpa villages of the Everest region to the lush foothills and diverse communities of the Annapurna range.',
        'Closer to Kathmandu, the Langtang region offers a rewarding mountain escape for shorter holidays, while Manaslu, Mustang, and Kanchenjunga reveal quieter, remote Himalayan landscapes and timeless traditions.',
        'Explore the treks below and choose the journey that fits your time and goals. From tailoring your itinerary and pacing to finalizing packing lists and trip support, The Next Horizon is here to assist you from your very first inquiry until your return home.',
      ]}
      kicker="Choose your trail"
      heading="Nepal treks"
    />
  )
}
