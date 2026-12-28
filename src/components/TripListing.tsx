import { ContactBand } from './Bands'
import { SimplePageHeader } from './SimplePageHeader'
import { TripCard } from './TripCard'
import { getTrips, toSummary, type TripCollection } from '@/lib/data'
import type { Media } from '@/payload-types'

export async function TripListing({
  kind,
  path,
  title,
  intro,
  paragraphs,
  kicker,
  heading,
}: {
  kind: TripCollection
  path: string
  title: string
  intro: string
  paragraphs?: string[]
  eyebrow?: string
  kicker: string
  heading: string
}) {
  const trips = await getTrips(kind)
  return (
    <>
      <SimplePageHeader
        title={title}
        intro={intro}
        paragraphs={paragraphs}
        crumbs={[
          { label: 'Nepal', href: '/journeys' },
          { label: title, href: path },
        ]}
      />
      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <span className="section-kicker">{kicker}</span>
              <h2>{heading}</h2>
            </div>
            <p className="section-intro">{trips.length} {trips.length === 1 ? 'trip' : 'trips'}. Every trip can run as a private journey on your dates.</p>
          </div>
          {trips.length ? (
            <div className="trip-grid" data-count={trips.length}>{trips.map((t) => <TripCard key={t.id} trip={toSummary(kind, t)} headingLevel={3} />)}</div>
          ) : (
            <p className="empty-state">New trips are being added. Please contact us for current options.</p>
          )}
        </div>
      </section>
      <ContactBand image={trips[1]?.heroImage as Media} />
    </>
  )
}
