import type { Metadata } from 'next'
import { BookingForm } from '@/components/BookingForm'
import { SimplePageHeader } from '@/components/SimplePageHeader'
import { getAllTripSummaries, getSettings } from '@/lib/data'
import { buildMetadata } from '@/lib/seo'

export const dynamic = 'force-dynamic'

export const generateMetadata = async (): Promise<Metadata> =>
  buildMetadata({
    title: 'Book & Reserve (20% Deposit)',
    description:
      'Reserve your Nepal trek, tour, or helicopter adventure with a flexible 20% deposit via Wise or SWIFT bank transfer. Pay the remaining 80% on arrival in Kathmandu.',
    path: '/book',
  })

type SearchParams = Promise<{
  trip?: string
  tier?: string
  date?: string
  pax?: string
}>

export default async function BookPage({ searchParams }: { searchParams: SearchParams }) {
  const [params, trips, settings] = await Promise.all([
    searchParams,
    getAllTripSummaries(),
    getSettings(),
  ])

  const options = trips
    .map((t) => ({
      title: t.title,
      slug: t.slug,
      price: typeof t.priceFrom === 'number' ? t.priceFrom : null,
    }))
    .sort((a, b) => a.title.localeCompare(b.title))

  const notifyEmail =
    settings.contact?.email || process.env.INQUIRY_NOTIFY_EMAIL || 'info@thenexthorizontrails.com'

  return (
    <>
      <SimplePageHeader
        title="Book & Reserve Your Trip"
        intro="Lock in your departure dates and permits with a flexible 20% deposit via Wise or international bank transfer. No card required today — pay the remaining 80% upon arrival in Kathmandu."
        crumbs={[{ label: 'Book & Reserve', href: '/book' }]}
      />

      <section className="wrap section">
        <BookingForm
          trips={options}
          defaultTrip={params.trip}
          defaultTier={params.tier}
          defaultDate={params.date}
          defaultPax={params.pax ? Number(params.pax) : undefined}
          notifyEmail={notifyEmail}
        />
      </section>
    </>
  )
}
