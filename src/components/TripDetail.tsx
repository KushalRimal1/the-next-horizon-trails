import Link from 'next/link'
import { ContactBand } from './Bands'
import { DepartureDates } from './DepartureDates'
import { ElevationProfile } from './ElevationProfile'
import { FormattedText } from './FormattedText'
import { StickyMobileBar } from './StickyMobileBar'
import { Img, PhotoCredit } from './Img'
import { InquiryForm } from './InquiryForm'
import { ItineraryView } from './ItineraryView'
import { JsonLd } from './JsonLd'
import { KnowBeforeYouGo } from './KnowBeforeYouGo'
import { PackageFaqs } from './PackageFaqs'
import { LightboxGallery, type GalleryImage } from './LightboxGallery'
import { PrintButton } from './PrintButton'
import { StandardPackagePricing } from './StandardPackagePricing'
import { TripSectionTabs } from './TripSectionTabs'
import { RichText, lexicalToPlainText } from './RichText'
import { CompareButton, WishlistButton } from './SaveButtons'
import { TripCard } from './TripCard'
import { DIFFICULTY, SEASONS, TRIP_BADGES, labelFor } from '@/lib/constants'
import { getGroupPriceTiers } from '@/lib/group-pricing'
import { absoluteUrl, formatAltitude, formatDays, formatPrice, mediaSrc } from '@/lib/format'
import {
  getRelatedTrips,
  getSettings,
  getTripReviews,
  toSummary,
  type TripCollection,
} from '@/lib/data'
import type { HelicopterTour, Media, Page, Tour, Trek } from '@/payload-types'

const BASE: Record<TripCollection, { href: string; label: string }> = {
  treks: { href: '/nepal-treks', label: 'Nepal Treks' },
  tours: { href: '/tours', label: 'Tours' },
  'helicopter-tours': { href: '/helicopter-tours', label: 'Helicopter Tours' },
}
const MEALS: Record<string, string> = { breakfast: 'Breakfast', lunch: 'Lunch', dinner: 'Dinner' }
const SHORT_SEASONS: Record<string, string> = {
  spring: 'March - May',
  autumn: 'Sept - Dec',
  winter: 'Dec - Feb',
  monsoon: 'June - Aug',
}

function shortAccommodation(val?: string | null, kind?: string) {
  if (!val) return kind === 'treks' ? 'Hotel/Lodges' : 'Hotels'
  if (val.length <= 20) return val
  const lower = val.toLowerCase()
  if (lower.includes('camp')) return 'Hotel/Camping'
  if (lower.includes('lodge') || lower.includes('teahouse')) return 'Hotel/Lodges'
  if (lower.includes('resort')) return 'Hotel/Resorts'
  return 'Hotels'
}

function shortSeasons(seasons?: string[] | null) {
  if (!seasons?.length) return null
  return seasons.map((s) => SHORT_SEASONS[s] ?? labelFor(SEASONS, s)).join(' & ')
}

function FactIcon({
  name,
}: {
  name: 'dest' | 'dur' | 'diff' | 'act' | 'stay' | 'meals' | 'elev' | 'group' | 'time'
}) {
  const props = {
    width: 32,
    height: 32,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.4,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true as const,
    className: 'trip-fact-icon',
  }
  switch (name) {
    case 'dest':
      return (
        <svg {...props}>
          <path d="M12 20.5s5.5-5.2 5.5-9.8a5.5 5.5 0 1 0-11 0c0 4.6 5.5 9.8 5.5 9.8Z" />
          <circle cx="12" cy="10.7" r="2.1" />
        </svg>
      )
    case 'dur':
      return (
        <svg {...props}>
          <rect x="3" y="4" width="15" height="14" rx="2" />
          <path d="M7 2.5v3M14 2.5v3M3 8.5h15" />
          <circle cx="17" cy="17" r="4" fill="#fff" />
          <path d="M17 15.2V17l1.2.8" />
        </svg>
      )
    case 'diff':
      return (
        <svg {...props}>
          <path d="m2.5 18.5 6.2-10 3.8 5.8 2.8-4 6.2 8.2H2.5Z" />
          <path d="m7 11.5 1.8 1.5 2-1.5" />
        </svg>
      )
    case 'act':
      return (
        <svg {...props}>
          <rect x="6" y="3.5" width="12" height="16" rx="1.5" />
          <path d="M9.5 3.5h5v2h-5zM9 9.5h6M9 13h6M9 16.5h4" />
        </svg>
      )
    case 'stay':
      return (
        <svg {...props}>
          <path d="M3 18.5V7.5M3 14.5h18v4M21 18.5v-4a2.5 2.5 0 0 0-2.5-2.5H10v2.5" />
          <circle cx="7" cy="10.5" r="1.5" />
        </svg>
      )
    case 'meals':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="8.5" />
          <path d="M9 8.5v7M7.8 8.5v3a1.2 1.2 0 0 0 2.4 0v-3M15 8.5v7M15 8.5c1.2 1 1.5 2.2 1.5 3.5H15" />
        </svg>
      )
    case 'elev':
      return (
        <svg {...props}>
          <circle cx="7" cy="7" r="1.8" />
          <path d="m3 19.5 6.5-11 4 6.5 2.5-3.5 5 8H3Z" />
          <path d="m8 11 1.5 1.2 1.8-1.2" />
        </svg>
      )
    case 'group':
      return (
        <svg {...props}>
          <circle cx="8.5" cy="7" r="2.2" />
          <path d="M5 19.5v-4.5a2.5 2.5 0 0 1 2.5-2.5h2a2.5 2.5 0 0 1 2.5 2.5v4.5M3.5 12v7.5" />
          <circle cx="15.5" cy="7.5" r="2" />
          <path d="M12.5 19.5v-4a2.3 2.3 0 0 1 2.3-2.3h1.4a2.3 2.3 0 0 1 2.3 2.3v4M20.5 12.5v7" />
        </svg>
      )
    case 'time':
      return (
        <svg {...props}>
          <path d="M7 15.5a3.5 3.5 0 0 1-.4-7A4.5 4.5 0 0 1 15 7.5a3 3 0 0 1 .5 5.9" />
          <circle cx="13" cy="14" r="3" />
          <path d="m15.2 16.2 2.3 2.3" />
        </svg>
      )
  }
}

type Props =
  | { kind: 'treks'; trip: Trek }
  | { kind: 'tours'; trip: Tour }
  | { kind: 'helicopter-tours'; trip: HelicopterTour }
type Day = NonNullable<Trek['itinerary']>[number]

export async function TripDetail(props: Props) {
  const { kind, trip } = props
  const base = BASE[kind]
  const heli = kind === 'helicopter-tours' ? (trip as HelicopterTour) : null
  const land = kind !== 'helicopter-tours' ? (trip as Trek | Tour) : null
  const trek = kind === 'treks' ? (trip as Trek) : null
  const tour = kind === 'tours' ? (trip as Tour) : null
  const destination = typeof trip.destination === 'object' ? trip.destination : null
  const sample = trip.contentStatus === 'placeholder'
  const inquireHref = `/contact?trip=${encodeURIComponent(trip.title)}#inquiry-form`
  const localInquiryHref = '#trip-inquiry'
  const difficulty = land?.difficulty ? DIFFICULTY.find((d) => d.value === land.difficulty) : null
  const hero = typeof trip.heroImage === 'object' ? trip.heroImage : null
  const price =
    trip.pricing?.priceFrom == null
      ? null
      : trip.pricing.priceFrom * (1 - (trip.pricing.discountPercent || 0) / 100)
  const currency = trip.pricing?.currency || 'USD'

  const summary = toSummary(kind, trip)
  const [related, reviews, settings] = await Promise.all([
    getRelatedTrips(summary, 3),
    getTripReviews(trip.title, 4),
    getSettings(),
  ])

  const seenMediaIds = new Set<number | string>()
  const gallery: GalleryImage[] = []
  const pushGalleryMedia = (media: Media | null | undefined, caption?: string) => {
    if (!media) return
    const key = media.id ?? media.url ?? media.filename
    if (key == null || seenMediaIds.has(key)) return
    seenMediaIds.add(key)
    gallery.push({
      id: media.id,
      media,
      caption: caption || media.caption || media.alt || undefined,
    })
  }

  for (const item of trip.gallery ?? []) {
    const media = typeof item.image === 'object' && item.image ? item.image : null
    pushGalleryMedia(media, item.caption || undefined)
  }
  for (const day of land?.itinerary ?? []) {
    const media = typeof day.image === 'object' && day.image ? day.image : null
    pushGalleryMedia(media, day.title || undefined)
  }
  if (gallery.length < 3) {
    for (const rel of related) {
      if (gallery.length >= 3) break
      const relMedia = typeof rel.image === 'object' && rel.image ? rel.image : null
      if (relMedia && relMedia.id !== hero?.id) {
        pushGalleryMedia(relMedia, rel.title)
      }
    }
  }
  if (gallery.length < 3 && hero) {
    pushGalleryMedia(hero, trip.title)
  }
  const designTpl = settings.designTemplate
  const tripLayout = designTpl?.tripLayout || 'classic-sidebar'
  const formatOverride =
    trip.contentFormatOverride && trip.contentFormatOverride !== 'inherit'
      ? trip.contentFormatOverride
      : null
  const effectiveItineraryFormat =
    formatOverride && formatOverride !== 'text-only'
      ? formatOverride
      : designTpl?.itineraryFormat || 'detailed-accordion'
  const defaultMode: 'detailed' | 'brief' =
    effectiveItineraryFormat === 'brief-list' ? 'brief' : 'detailed'
  const defaultExpanded: 'first-two' | 'all' =
    effectiveItineraryFormat === 'detailed-expanded' ? 'all' : 'first-two'
  const photoRule: 'complete-only' | 'all-available' | 'text-only' =
    formatOverride === 'text-only'
      ? 'text-only'
      : (designTpl?.itineraryPhotoRule as 'complete-only' | 'all-available' | 'text-only') ||
        'complete-only'
  const privacy = (settings.policyLinks ?? []).find(
    (page): page is Page =>
      typeof page === 'object' && page !== null && Boolean(page.slug?.includes('privacy')),
  )
  const primaryCategory = summary.categories[0]
    ? { slug: summary.categories[0], name: summary.categoryNames[0] }
    : null

  const sections = [
    { id: 'overview', label: 'Overview', show: true },
    { id: 'itinerary', label: 'Itinerary', show: Boolean(land?.itinerary?.length) },
    { id: 'price-availability', label: 'Price & Availability', show: true },
    {
      id: 'route-map',
      label: 'Route Map',
      show: Boolean(
        (trip.routeMap && typeof trip.routeMap === 'object') ||
        land?.itinerary?.some((d) => (d as Day).overnightAltitude != null),
      ),
    },
    { id: 'know-before-you-go', label: 'Trip Info', show: true },
    { id: 'trip-reviews-heading', label: 'Reviews', show: reviews.length > 0 },
    { id: 'faqs', label: 'FAQs', show: true },
  ].filter((s) => s.show)

  const bentoThumbs = gallery.slice(0, 3)

  return (
    <>
      <div className="trip-top-band">
        <div className="wrap">
          <nav className="trip-crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">»</span>
            <Link href="/journeys/trekking-in-nepal">Nepal</Link>
            <span aria-hidden="true">»</span>
            <Link href={base.href}>{base.label}</Link>
            <span aria-hidden="true">»</span>
            <span className="is-current">{trip.title}</span>
          </nav>

          <div className={`trip-bento${bentoThumbs.length ? '' : ' trip-bento--single'}`}>
            <div className="trip-bento-main">
              <Img media={hero} sizes="(max-width: 900px) 100vw, 720px" priority quality={85} />
              <PhotoCredit media={hero} className="photo-credit" />
            </div>
            {bentoThumbs.length ? (
              <div className={`trip-bento-side trip-bento-side--${bentoThumbs.length}`}>
                {bentoThumbs.map((g, idx) => (
                  <a
                    key={g.id ?? idx}
                    href="#gallery"
                    className="trip-bento-tile"
                    aria-label={`View photo ${idx + 2} of ${trip.title}`}
                  >
                    <Img media={g.media} sizes="(max-width: 900px) 50vw, 320px" />
                    {idx === bentoThumbs.length - 1 && gallery.length > 0 ? (
                      <span className="trip-bento-viewall">View All ({gallery.length + 1})</span>
                    ) : null}
                  </a>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      </div>

      <TripSectionTabs sections={sections} />

      <div
        className={`wrap detail-layout${
          tripLayout !== 'classic-sidebar' ? ` detail-layout--${tripLayout}` : ''
        }`}
      >
        <div className="detail-main">
          <div className="detail-intro-head">
            <div className="detail-title-row">
              <h1>{trip.title}</h1>
              <div className="detail-save-inline">
                <WishlistButton id={summary.id} title={trip.title} />
                <CompareButton id={summary.id} title={trip.title} />
              </div>
            </div>
            {reviews.length > 0 && (
              <p className="detail-rating">
                <span className="stars" aria-hidden="true">
                  ★★★★★
                </span>{' '}
                <strong>5.0 / 5</strong> from {reviews.length} verified{' '}
                {reviews.length === 1 ? 'review' : 'reviews'}
              </p>
            )}
            {trip.summary ? <p className="detail-summary">{trip.summary}</p> : null}
          </div>

          <dl className="trip-facts-card" aria-label="Essential trip information">
            <div className="trip-fact-item">
              <FactIcon name="dest" />
              <div>
                <dt>Destination</dt>
                <dd>{destination ? destination.country || destination.name : 'Nepal'}</dd>
              </div>
            </div>
            <div className="trip-fact-item">
              <FactIcon name="dur" />
              <div>
                <dt>Duration</dt>
                <dd>{heli?.durationText || formatDays(trip.durationDays)}</dd>
              </div>
            </div>
            {land ? (
              <div className="trip-fact-item">
                <FactIcon name="diff" />
                <div>
                  <dt>Trip Difficulty</dt>
                  <dd>{difficulty?.label ?? 'Moderate'}</dd>
                </div>
              </div>
            ) : (
              <div className="trip-fact-item">
                <FactIcon name="diff" />
                <div>
                  <dt>Charter</dt>
                  <dd>
                    {heli?.charterOptions?.length
                      ? heli.charterOptions
                          .map((c) => (c === 'private' ? 'Private' : 'Shared'))
                          .join(' / ')
                      : 'On request'}
                  </dd>
                </div>
              </div>
            )}
            <div className="trip-fact-item">
              <FactIcon name="act" />
              <div>
                <dt>Activities</dt>
                <dd>
                  {trip.activityCategory ||
                    (kind === 'treks'
                      ? 'Trekking'
                      : kind === 'tours'
                        ? 'Cultural Tour'
                        : 'Helicopter')}
                </dd>
              </div>
            </div>
            {land ? (
              <div className="trip-fact-item">
                <FactIcon name="stay" />
                <div>
                  <dt>Accommodation</dt>
                  <dd>{shortAccommodation(land.accommodation, kind)}</dd>
                </div>
              </div>
            ) : null}
            {land ? (
              <div className="trip-fact-item">
                <FactIcon name="meals" />
                <div>
                  <dt>Meals</dt>
                  <dd>
                    {kind === 'treks' ? (
                      <>
                        B.L.D{' '}
                        <span className="trip-fact-info" title="Breakfast, Lunch & Dinner">
                          ⓘ
                        </span>
                      </>
                    ) : (
                      'Breakfast'
                    )}
                  </dd>
                </div>
              </div>
            ) : null}
            {land?.maxAltitude ? (
              <div className="trip-fact-item">
                <FactIcon name="elev" />
                <div>
                  <dt>Max. Elevation</dt>
                  <dd>{formatAltitude(land.maxAltitude)}</dd>
                </div>
              </div>
            ) : null}
            {land ? (
              <div className="trip-fact-item">
                <FactIcon name="group" />
                <div>
                  <dt>Group Size</dt>
                  <dd>{land.groupSize || 'Min. 1 Pax'}</dd>
                </div>
              </div>
            ) : null}
            {land?.bestSeasons?.length ? (
              <div className="trip-fact-item">
                <FactIcon name="time" />
                <div>
                  <dt>Best Time</dt>
                  <dd>{shortSeasons(land.bestSeasons)}</dd>
                </div>
              </div>
            ) : null}
          </dl>

          {trip.highlights?.length ? (
            <section id="highlights" aria-labelledby="h-highlights">
              <h2 id="h-highlights">Top Highlights on {trip.title}</h2>
              <ul className="highlights-clean">
                {trip.highlights.map((h) => (
                  <li key={h.id}>{h.text}</li>
                ))}
              </ul>
            </section>
          ) : null}

          <section id="overview" aria-labelledby="h-overview">
            <span className="section-kicker">Overview</span>
            <h2 id="h-overview">Trip Overview of {trip.title}</h2>
            <RichText data={trip.overview} currentPath={`${base.href}/${trip.slug}`} />
            {land?.routeOverview ? (
              <div className="route-overview-block">
                <h3>{trip.title} Route Overview</h3>
                <RichText data={land.routeOverview} currentPath={`${base.href}/${trip.slug}`} />
              </div>
            ) : null}
            <dl className="contact-list">
              {trip.region ? (
                <div>
                  <dt>Region</dt>
                  <dd>{trip.region}</dd>
                </div>
              ) : null}
              {trip.activityCategory ? (
                <div>
                  <dt>Activity</dt>
                  <dd>{trip.activityCategory}</dd>
                </div>
              ) : null}
              {trip.startingPoint ? (
                <div>
                  <dt>Starting point</dt>
                  <dd>{trip.startingPoint}</dd>
                </div>
              ) : null}
              {trip.endingPoint ? (
                <div>
                  <dt>Ending point</dt>
                  <dd>{trip.endingPoint}</dd>
                </div>
              ) : null}
              {trip.transportation ? (
                <div>
                  <dt>Transportation</dt>
                  <dd>{trip.transportation}</dd>
                </div>
              ) : null}
            </dl>
            {trip.routeMap && typeof trip.routeMap === 'object' ? (
              <figure>
                <Img media={trip.routeMap} sizes="(max-width: 900px) 100vw, 800px" />
                <figcaption>{trip.routeMap.caption || trip.routeMap.alt}</figcaption>
              </figure>
            ) : null}
          </section>

          {land?.majorAttractions?.length ? (
            <section id="attractions" aria-labelledby="h-attractions">
              <span className="section-kicker">Along the route</span>
              <h2 id="h-attractions">Major Attractions</h2>
              <div className="attractions-list">
                {land.majorAttractions.map((attr) => (
                  <article key={attr.id ?? attr.title} className="attraction-card">
                    <div className="attraction-head">
                      <h3>{attr.title}</h3>
                      {attr.altitude ? (
                        <span className="attraction-alt">{attr.altitude}</span>
                      ) : null}
                    </div>
                    <p>{attr.description}</p>
                  </article>
                ))}
              </div>
            </section>
          ) : null}

          {land?.itinerary?.length ? (
            <section id="itinerary" aria-labelledby="h-itinerary">
              <span className="section-kicker">Day by day</span>
              <h2 id="h-itinerary">Itinerary</h2>
              {sample ? (
                <p className="note" style={{ marginBottom: 18 }}>
                  <span>
                    <strong>Standard route.</strong> Walking times and overnight stops can change
                    with weather, season and your pace. Your final day-by-day plan is confirmed in
                    your quote.
                  </span>
                </p>
              ) : null}
              <ItineraryView
                days={land.itinerary as Day[]}
                kind={kind}
                defaultMode={defaultMode}
                defaultExpanded={defaultExpanded}
                photoRule={photoRule}
              />
            </section>
          ) : null}

          {heli && (heli.route || heli.routeStops?.length) ? (
            <section id="route" aria-labelledby="h-route">
              <span className="section-kicker">The flight</span>
              <h2 id="h-route">Route</h2>
              {heli.route ? (
                <p className="muted" style={{ whiteSpace: 'pre-line' }}>
                  {heli.route}
                </p>
              ) : null}
              {heli.routeStops?.length ? (
                <ol className="itinerary">
                  {heli.routeStops.map((s, i) => (
                    <li key={s.id} className="day no-photo">
                      <div className="day-body">
                        <span className="day-num">Stop {i + 1}</span>
                        <h3>{s.text}</h3>
                      </div>
                    </li>
                  ))}
                </ol>
              ) : null}
            </section>
          ) : null}

          {heli ? (
            <section id="flight" aria-labelledby="h-flight">
              <span className="section-kicker">Before you fly</span>
              <h2 id="h-flight">Flight details</h2>
              {heli.operatorVerified ? (
                <div className="info-boxes">
                  {heli.operatorName ? (
                    <div className="info-box">
                      <h3>Operator</h3>
                      <p>{heli.operatorName}</p>
                    </div>
                  ) : null}
                  {heli.passengerLimits ? (
                    <div className="info-box">
                      <h3>Passengers</h3>
                      <p>{heli.passengerLimits}</p>
                    </div>
                  ) : null}
                  {heli.weightLimits ? (
                    <div className="info-box">
                      <h3>Weight limits</h3>
                      <p>{heli.weightLimits}</p>
                    </div>
                  ) : null}
                  {heli.weatherPolicy ? (
                    <div className="info-box">
                      <h3>Weather</h3>
                      <p>{heli.weatherPolicy}</p>
                    </div>
                  ) : null}
                  {heli.cancellationPolicy ? (
                    <div className="info-box">
                      <h3>Cancellation</h3>
                      <p>{heli.cancellationPolicy}</p>
                    </div>
                  ) : null}
                </div>
              ) : (
                <p className="note">
                  <span>
                    Passenger numbers, weight limits, weather rules and cancellation terms are set
                    by the licensed helicopter operator. We confirm them with you in writing before
                    you book.{' '}
                    <Link className="text-link" href={inquireHref}>
                      Ask for current details →
                    </Link>
                  </span>
                </p>
              )}
            </section>
          ) : null}

          <section id="price-availability" aria-labelledby="h-price-avail" className="pa-section">
            <h2 id="h-price-avail" className="pa-heading">
              Price &amp; Availability
            </h2>
            <StandardPackagePricing
              title={trip.title}
              price={price}
              durationDays={trip.durationDays}
              customTiers={trip.pricing?.groupPrices}
              inclusions={trip.included}
            />
            {trip.excluded?.length ? (
              <div className="pa-excludes-box">
                <h3>Cost Excludes</h3>
                <ul className="cost-list cost-list--excludes">
                  {trip.excluded.map((i) => (
                    <li key={i.id}>{i.text}</li>
                  ))}
                </ul>
              </div>
            ) : null}
          </section>

          <KnowBeforeYouGo
            tripTitle={trip.title}
            slug={trip.slug}
            maxAltitude={land?.maxAltitude ?? null}
            kind={kind}
          />

          {(trip.routeMap && typeof trip.routeMap === 'object') ||
          land?.itinerary?.some((d) => (d as Day).overnightAltitude != null) ? (
            <section id="route-map" aria-labelledby="h-route-map">
              <div className="route-map-head">
                <h2 id="h-route-map">{trip.title} Route Map</h2>
                <PrintButton label="Download Map / PDF" />
              </div>
              {trip.routeMap && typeof trip.routeMap === 'object' ? (
                <figure className="route-map-figure">
                  <Img media={trip.routeMap} sizes="(max-width: 900px) 100vw, 800px" />
                  <figcaption>{trip.routeMap.caption || trip.routeMap.alt}</figcaption>
                </figure>
              ) : null}
              {land?.itinerary?.length ? (
                <ElevationProfile title={trip.title} days={land.itinerary as Day[]} />
              ) : null}
            </section>
          ) : null}

          {land?.usefulInfo?.length ? (
            <section id="useful-info" aria-labelledby="h-useful-info">
              <h2 id="h-useful-info">Know Before You Go</h2>
              <div className="kbyg-accordion">
                {land.usefulInfo.map((item) => (
                  <details key={item.id ?? item.title} className="kbyg-item">
                    <summary>
                      <span>{item.title}</span>
                      <span className="kbyg-chevron" aria-hidden="true">
                        ⌄
                      </span>
                    </summary>
                    <div className="kbyg-body">
                      <p style={{ whiteSpace: 'pre-line' }}>
                        <FormattedText text={item.description} />
                      </p>
                      {item.tip ? (
                        <p className="useful-info-tip">
                          <strong>Tip:</strong> <FormattedText text={item.tip} />
                        </p>
                      ) : null}
                    </div>
                  </details>
                ))}
              </div>
            </section>
          ) : null}

          {trek && (trek.preparation || trek.packingList?.length) ? (
            <section id="preparation" aria-labelledby="h-prep">
              <span className="section-kicker">Get ready</span>
              <h2 id="h-prep">Preparation and packing</h2>
              <RichText data={trek.preparation} currentPath={`${base.href}/${trip.slug}`} />
              {trek.packingList?.length ? (
                <div className="info-box" style={{ marginTop: 18 }}>
                  <h3>Packing list</h3>
                  <ul className="ticks">
                    {trek.packingList.map((p) => (
                      <li key={p.id}>{p.text}</li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </section>
          ) : null}

          {trek?.safety ? (
            <section id="safety" aria-labelledby="h-safety">
              <span className="section-kicker">Stay well</span>
              <h2 id="h-safety">Safety at altitude</h2>
              <RichText data={trek.safety} currentPath={`${base.href}/${trip.slug}`} />
            </section>
          ) : null}

          {tour?.practicalInfo ? (
            <section id="practical" aria-labelledby="h-practical">
              <span className="section-kicker">Good to know</span>
              <h2 id="h-practical">Practical information</h2>
              <RichText data={tour.practicalInfo} currentPath={`${base.href}/${trip.slug}`} />
            </section>
          ) : null}

          <PackageFaqs faqs={trip.faqs} tripTitle={trip.title} slug={trip.slug} />

          {gallery.length ? (
            <section id="gallery" aria-labelledby="h-gallery">
              <span className="section-kicker">Gallery</span>
              <h2 id="h-gallery">Photos from the route</h2>
              <LightboxGallery images={gallery} title={trip.title} />
            </section>
          ) : null}
        </div>

        <aside className="detail-aside" aria-label="Plan this trip">
          <div className="book-box book-box--ref">
            <span className="book-ribbon">
              <svg
                width="11"
                height="11"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
              {settings.tripDetail?.bookingRibbon || 'Featured'}
            </span>
            <div className="book-price-head">
              <span className="from">
                {price != null
                  ? settings.tripDetail?.priceSubline || 'All Inclusive Price'
                  : 'Tailor-Made Price'}
              </span>
              <span className="price">
                {formatPrice(price, currency)} <small>{currency}</small>
              </span>
              <p className="book-duration">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="9" />
                  <polyline points="12 7 12 12 15.5 14" />
                </svg>
                <span>
                  {trip.durationDays <= 1
                    ? '1 Day'
                    : `${trip.durationDays - 1} Nights ${trip.durationDays} Days`}
                </span>
              </p>
            </div>

            {getGroupPriceTiers(price, trip.pricing?.groupPrices).length ? (
              <details className="group-price-details group-price-strip">
                <summary>
                  <span>Group Size &amp; Price</span>
                  <span className="group-plus-icon" aria-hidden="true" />
                </summary>
                <ul>
                  {getGroupPriceTiers(price, trip.pricing?.groupPrices).map((tier) => (
                    <li key={tier.label}>
                      <span>{tier.label}</span>
                      <strong>
                        {tier.price <= 0
                          ? 'Custom quote'
                          : `$${tier.price.toLocaleString('en-US')} / ${trip.pricing?.basis || 'person'}`}
                      </strong>
                    </li>
                  ))}
                </ul>
              </details>
            ) : null}

            <div className="book-card-body">
              {trip.pricing?.priceNote ? (
                <p className="muted book-note">{trip.pricing.priceNote}</p>
              ) : null}
              <a className="btn book-btn-primary" href="#cost-and-date">
                {settings.tripDetail?.primaryCtaLabel || 'Check Availability'}
              </a>
              <a className="btn btn-outline book-btn-secondary" href={localInquiryHref}>
                {settings.tripDetail?.secondaryCtaLabel || 'Make An Inquiry'}
              </a>

              <ul className="book-trust-grid">
                {(settings.tripDetail?.bookingTrustPoints?.length
                  ? settings.tripDetail.bookingTrustPoints.map((p) => p.text)
                  : ['Instant Booking', 'Secure Payments', 'No Hidden Costs']
                ).map((point) => (
                  <li key={point}>
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.1"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <circle cx="12" cy="12" r="9" />
                      <path d="m8.5 12.5 2.5 2.5 4.5-5" />
                    </svg>
                    <span>{point.replace(/^✓\s*/, '')}</span>
                  </li>
                ))}
              </ul>

              {reviews.length > 0 ? (
                <div className="book-review-pill">
                  <div className="book-review-meta">
                    <div className="book-review-score">
                      <strong>
                        {(
                          reviews.reduce((sum, r) => sum + (r.rating || 5), 0) / reviews.length
                        ).toFixed(1)}
                      </strong>
                      <span className="book-review-dots" aria-hidden="true">
                        <i />
                        <i />
                        <i />
                        <i />
                        <i />
                      </span>
                    </div>
                    <span className="book-review-count">
                      {reviews.length} {reviews.length === 1 ? 'review' : 'reviews'}
                    </span>
                  </div>
                  <a href="#trip-reviews-heading" className="book-review-link">
                    Read Reviews
                  </a>
                </div>
              ) : null}

              <div className="book-bottom-links">
                <a href={localInquiryHref} className="book-action-link">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <line x1="12" y1="11" x2="12" y2="17" />
                    <line x1="9" y1="14" x2="15" y2="14" />
                  </svg>
                  <span>{settings.tripDetail?.customizeLabel || 'Customize Trip'}</span>
                </a>
                <span className="book-links-divider" aria-hidden="true" />
                <PrintButton
                  variant="link"
                  label={settings.tripDetail?.downloadLabel || 'Download PDF'}
                />
                {settings.contact?.whatsapp ? (
                  <>
                    <span className="book-links-divider" aria-hidden="true" />
                    <a
                      className="book-wa-icon-link"
                      href={`https://wa.me/${settings.contact.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(`Hello, I am interested in the ${trip.title}.`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="WhatsApp"
                      title="WhatsApp"
                    >
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.59 5.95L0 24l6.33-1.66a11.88 11.88 0 0 0 5.73 1.46h.01c6.55 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42ZM12.07 21.8h-.01a9.86 9.86 0 0 1-5.03-1.38l-.36-.21-3.76.98 1-3.66-.23-.38a9.87 9.87 0 0 1-1.51-5.25c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.89 7c0 5.45-4.44 9.89-9.89 9.89Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.09 1.76-.72 2.01-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z" />
                      </svg>
                    </a>
                  </>
                ) : null}
              </div>
              {trip.pricing?.availabilityNote ? (
                <p className="muted book-note">{trip.pricing.availabilityNote}</p>
              ) : null}
            </div>
          </div>
        </aside>
      </div>

      {reviews.length ? (
        <section className="bg-sage" aria-labelledby="trip-reviews-heading">
          <div className="wrap section">
            <div className="section-head">
              <div className="section-head-copy">
                <span className="section-kicker">Traveller stories</span>
                <h2 id="trip-reviews-heading">What travellers said</h2>
              </div>
              <div className="section-head-aside">
                <p className="section-intro">
                  Published only with the traveller’s permission. We never edit or invent reviews.
                </p>
              </div>
            </div>
            <div className="review-grid">
              {reviews.map((review) => (
                <article className="review-card" key={review.id}>
                  {review.rating ? (
                    <p className="stars" aria-label={`${review.rating} out of 5`}>
                      {'★'.repeat(review.rating)}
                    </p>
                  ) : null}
                  <blockquote>“{review.text}”</blockquote>
                  <cite>
                    {review.travelerName}
                    {review.country ? `, ${review.country}` : ''}
                  </cite>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section
        className="trip-inquiry-band"
        id="trip-inquiry"
        aria-labelledby="trip-inquiry-heading"
      >
        <div className="wrap section trip-inquiry-grid">
          <div className="trip-inquiry-copy">
            <span className="section-kicker">Ask about this trip</span>
            <h2 id="trip-inquiry-heading">Tell us your dates and we will take it from there.</h2>
            <p>
              Send a short note about your group, preferred dates and anything you would like to
              change. We will reply with availability, a clear price and a plan you can adjust.
            </p>
            <ul className="ticks">
              <li>No payment needed to ask</li>
              <li>Private departures on your dates</li>
              <li>Honest advice about fitness and altitude</li>
            </ul>
            {settings.contact?.email ? (
              <p className="trip-inquiry-contact">
                Prefer email?{' '}
                <a
                  href={`mailto:${settings.contact.email}?subject=${encodeURIComponent(`Inquiry: ${trip.title}`)}`}
                >
                  {settings.contact.email}
                </a>
              </p>
            ) : null}
          </div>
          <div className="form-card">
            <InquiryForm
              trips={[trip.title]}
              defaultTrip={trip.title}
              contactEmail={settings.contact?.email}
              privacyHref={privacy ? `/policies/${privacy.slug}` : undefined}
            />
          </div>
        </div>
      </section>

      {related.length ? (
        <section className="wrap section related-trips" aria-labelledby="related-trips-heading">
          <div className="section-head">
            <div className="section-head-copy">
              <span className="section-kicker">Keep looking</span>
              <h2 id="related-trips-heading">You might also like</h2>
            </div>
            <Link className="text-link" href="/journeys">
              All journeys <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="related-grid-nht">
            {related.map((item) => (
              <Link key={item.id} href={item.href} className="related-card-nht">
                <div className="related-card-thumb">
                  <Img media={item.image} sizes="180px" />
                </div>
                <div className="related-card-body">
                  <h3>{item.title}</h3>
                  <p className="related-card-meta">
                    {formatDays(item.durationDays)}
                    <span className="stars" aria-hidden="true">
                      {' '}
                      · ★★★★★
                    </span>
                  </p>
                  {item.priceFrom != null ? (
                    <strong className="related-card-price">
                      US {formatPrice(item.priceFrom, item.currency ?? undefined)}
                    </strong>
                  ) : null}
                </div>
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      <section className="wrap section seo-links-section" aria-label="Helpful planning guides">
        <div className="seo-links-head">
          <span className="section-kicker">Plan further</span>
          <h2>Essential Nepal guides &amp; resources</h2>
        </div>
        <div className="seo-links-grid">
          <Link href="/travel-guide/choosing-a-trek-in-nepal" className="seo-link-card">
            <strong>Choosing the Right Nepal Trek</strong>
            <span>Compare routes, seasons, difficulty &amp; crowds →</span>
          </Link>
          <Link href="/travel-guide/altitude-sickness-explained" className="seo-link-card">
            <strong>Altitude &amp; Acclimatization Guide</strong>
            <span>How we pace high-altitude climbs safely →</span>
          </Link>
          <Link href="/travel-guide/what-to-pack-for-a-teahouse-trek" className="seo-link-card">
            <strong>Teahouse Packing Checklist</strong>
            <span>Exact gear list for Himalayan trails →</span>
          </Link>
          <Link href="/about/how-to-book" className="seo-link-card">
            <strong>How to Book (20% Deposit)</strong>
            <span>Simple reservation &amp; arrival balance flow →</span>
          </Link>
          <Link href="/about/our-team" className="seo-link-card">
            <strong>Meet Our Local Team</strong>
            <span>25+ years of Khumbu &amp; Himalayan experience →</span>
          </Link>
          <Link href="/about/reviews" className="seo-link-card">
            <strong>Traveller Reviews</strong>
            <span>Read verified stories or share your journey →</span>
          </Link>
        </div>
      </section>

      <ContactBand
        heading={`Ready for the ${trip.title}?`}
        text="Send us your dates and questions. We’ll reply with availability, a full price and a day plan you can adjust."
        buttonLabel="Inquire now"
        href={localInquiryHref}
        image={gallery[1]?.media ?? hero}
      />

      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'TouristTrip',
          name: trip.title,
          description: trip.summary || lexicalToPlainText(trip.overview).slice(0, 300),
          url: absoluteUrl(`${base.href}/${trip.slug}`),
          image: hero?.url ? absoluteUrl(mediaSrc(hero.url)) : undefined,
          touristType:
            kind === 'treks' ? 'Trekking' : kind === 'tours' ? 'Cultural tourism' : 'Scenic flight',
          ...(land?.itinerary?.length
            ? {
                itinerary: {
                  '@type': 'ItemList',
                  numberOfItems: land.itinerary.length,
                  itemListElement: land.itinerary.map((d, i) => ({
                    '@type': 'ListItem',
                    position: i + 1,
                    name: `Day ${d.day}: ${d.title}`,
                  })),
                },
              }
            : {}),
          ...(price != null && !sample
            ? { offers: { '@type': 'Offer', price, priceCurrency: currency } }
            : {}),
          provider: { '@type': 'TravelAgency', name: 'The Next Horizon', url: absoluteUrl('/') },
        }}
      />
      <StickyMobileBar
        title={trip.title}
        price={price}
        currency={currency}
        inquireHref={localInquiryHref}
      />
    </>
  )
}
