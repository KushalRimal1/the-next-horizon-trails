import Link from 'next/link'
import type { Faq, Media, Review, TripCategory } from '@/payload-types'
import { CategoryIcon } from './CategoryIcon'
import { HomeFaqAccordion } from './HomeFaqAccordion'
import { Img } from './Img'
import { NewsletterForm } from './NewsletterForm'
import { formatDays, formatPrice } from '@/lib/format'
import type { TripSummary } from '@/lib/data'
import type { Homepage } from '@/payload-types'

type Copy = {
  kicker?: string | null
  heading?: string | null
  intro?: string | null
}

const SectionHead = ({
  copy,
  href,
  linkLabel,
  id,
}: {
  copy?: Copy | null
  href?: string
  linkLabel?: string
  id?: string
}) => (
  <div className="section-head">
    <div className="section-head-copy">
      {copy?.kicker ? <span className="section-kicker">{copy.kicker}</span> : null}
      <h2 id={id}>{copy?.heading}</h2>
    </div>
    <div className="section-head-aside">
      {copy?.intro ? <p className="section-intro">{copy.intro}</p> : null}
      {href ? (
        <Link className="text-link" href={href}>
          {linkLabel || 'View all'} <span aria-hidden="true">→</span>
        </Link>
      ) : null}
    </div>
  </div>
)

/** Image tiles for the ways a visitor can explore the catalogue. */
export function CategoryShowcase({
  copy,
  categories,
  counts,
}: {
  copy?: Copy | null
  categories: TripCategory[]
  counts: Record<string, number>
}) {
  if (!categories.length) return null
  const shown = categories.slice(0, 9)
  const fallbackPhoto = (categories[0]?.cardImage as Media | undefined) ?? null
  return (
    <section className="wrap section" id="ways-to-explore" aria-labelledby="categories-heading">
      <SectionHead copy={copy} href="/journeys" linkLabel="All journeys" id="categories-heading" />
      <div className="cat-grid">
        {shown.map((category, index) => (
          <Link
            className={`cat-card${index === 0 ? ' cat-card--lead' : ''}`}
            key={category.id}
            href={`/journeys/${category.slug}`}
          >
            <div className="cat-media">
              <Img
                media={category.cardImage as Media}
                sizes={
                  index === 0
                    ? '(max-width: 900px) 100vw, 560px'
                    : '(max-width: 640px) 100vw, 280px'
                }
              />
            </div>
            <div className="cat-overlay" />
            <div className="cat-body">
              <div>
                <h3>{category.name}</h3>
                {category.tagline ? <p>{category.tagline}</p> : null}
                <span className="cat-count">
                  {counts[category.slug] ?? 0}{' '}
                  {(counts[category.slug] ?? 0) === 1 ? 'journey' : 'journeys'}
                </span>
              </div>
            </div>
          </Link>
        ))}
        {shown.length < 9 && (
          <Link className="cat-card" href="/journeys">
            <div className="cat-media">
              <Img media={fallbackPhoto} sizes="(max-width: 640px) 100vw, 280px" />
            </div>
            <div className="cat-overlay" />
            <div className="cat-body">
              <div>
                <h3>All journeys</h3>
                <p>Every region, style and speciality in one place.</p>
                <span className="cat-count">Browse the collection</span>
              </div>
            </div>
          </Link>
        )}
      </div>
    </section>
  )
}

/** Dark, icon-led band for the less obvious ways to travel. */
export function ExperienceShowcase({
  copy,
  categories,
  counts,
}: {
  copy?: Copy | null
  categories: TripCategory[]
  counts: Record<string, number>
}) {
  if (!categories.length) return null
  return (
    <section className="experience-band" aria-labelledby="experiences-heading">
      <div className="wrap section">
        <div className="section-head">
          <div className="section-head-copy">
            {copy?.kicker ? <span className="section-kicker">{copy.kicker}</span> : null}
            <h2 id="experiences-heading">{copy?.heading}</h2>
          </div>
          <div className="section-head-aside">
            {copy?.intro ? <p className="section-intro">{copy.intro}</p> : null}
            <Link className="text-link" href="/journeys">
              Explore every style <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
        <div className="experience-grid">
          {categories.map((category) => (
            <Link className="experience-card" key={category.id} href={`/journeys/${category.slug}`}>
              <div className="experience-media">
                <Img
                  media={category.cardImage as Media}
                  sizes="(max-width: 640px) 100vw, (max-width: 900px) 50vw, 400px"
                />
              </div>
              <div className="experience-overlay" />
              <span className="experience-pill">
                {counts[category.slug] ?? 0} {(counts[category.slug] ?? 0) === 1 ? 'trip' : 'trips'}
              </span>
              <div className="experience-body">
                <h3>{category.name}</h3>
                {category.tagline ? <p>{category.tagline}</p> : null}
                <span className="experience-meta">
                  Explore journeys <em aria-hidden="true">→</em>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

/** Editorial split band for the comfort-led side of the catalogue. */
export function LuxuryBand({
  copy,
  image,
  trips,
}: {
  copy?: Homepage['luxury'] | null
  image?: Media | number | null
  trips: TripSummary[]
}) {
  if (!copy?.heading) return null
  return (
    <section className="luxury-band" aria-labelledby="luxury-heading">
      <div className="wrap luxury-inner">
        <div className="luxury-photo">
          <Img media={(image || copy.image) as Media} sizes="(max-width: 900px) 100vw, 620px" />
          {copy.noteTitle ? (
            <div className="photo-note">
              <strong>{copy.noteTitle}</strong>
              {copy.noteText ? <span>{copy.noteText}</span> : null}
            </div>
          ) : null}
        </div>
        <div className="luxury-copy">
          <span className="section-kicker">{copy.kicker}</span>
          <h2 id="luxury-heading">{copy.heading}</h2>
          {copy.intro ? <p>{copy.intro}</p> : null}
          {trips.length ? (
            <ul className="luxury-list">
              {trips.slice(0, 3).map((trip) => (
                <li key={trip.id}>
                  <Link href={trip.href}>
                    <span>
                      <strong>{trip.title}</strong>
                      <em>
                        {formatDays(trip.durationDays)}
                        {trip.priceFrom != null
                          ? ` · from ${formatPrice(trip.priceFrom, trip.currency || 'USD')}`
                          : ' · price on request'}
                      </em>
                    </span>
                    <span aria-hidden="true">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : null}
          <Link className="btn btn-light" href="/journeys/luxury-travel-packages">
            Explore luxury journeys <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  )
}

/** A promise quote until genuine reviews are approved, then the latest review. */
export function TestimonialsBand({
  copy,
  review,
  promise,
}: {
  copy?: Copy | null
  review?: Review | null
  promise?: Homepage['promise'] | null
}) {
  const quote = review?.text || promise?.quote
  if (!quote) return null
  return (
    <section className="wrap section testimonials" aria-labelledby="stories-heading">
      <div className="testimonial-quote">
        <span className="section-kicker">{copy?.kicker || promise?.kicker}</span>
        <h2 id="stories-heading">{copy?.heading || 'What people remember.'}</h2>
        {copy?.intro ? <p className="testimonial-intro">{copy.intro}</p> : null}
        {review?.rating ? (
          <p className="stars" aria-label={`${review.rating} out of 5`}>
            {'★'.repeat(review.rating)}
          </p>
        ) : null}
        <blockquote>“{quote}”</blockquote>
        <cite>
          {review ? (
            <>
              - {review.travelerName}
              {review.country ? `, ${review.country}` : ''}
              {review.tripName ? ` · ${review.tripName}` : ''}
            </>
          ) : (
            <>— {promise?.cite || 'The Next Horizon'}</>
          )}
        </cite>
      </div>
      <div className="testimonial-notes">
        <article>
          <span>01</span>
          <h3>Real words only</h3>
          <p>
            Reviews appear here after travellers share them and agree to publication. We never write
            them for you.
          </p>
        </article>
        <article>
          <span>02</span>
          <h3>Ask us anything</h3>
          <p>
            Dates, fitness, altitude, food, transport - honest answers before you commit to a trip.
          </p>
        </article>
        <Link className="text-link" href="/contact#inquiry-form">
          Talk to a trip planner <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  )
}

/** Quiet newsletter band; the form posts through the validated server action. */
export function NewsletterBand({ copy }: { copy?: Homepage['newsletter'] | null }) {
  return (
    <section className="newsletter-band" aria-labelledby="newsletter-heading">
      <div className="wrap newsletter-inner">
        <div>
          <span className="section-kicker">Travel notes</span>
          <h2 id="newsletter-heading">{copy?.heading || 'A quieter kind of travel email.'}</h2>
          {copy?.text ? <p>{copy.text}</p> : null}
        </div>
        <div>
          <NewsletterForm
            buttonLabel={copy?.buttonLabel}
            note={copy?.note}
            source="Homepage newsletter"
          />
        </div>
      </div>
    </section>
  )
}

/** Only rendered when real partners have been added in the CMS. */
export function PartnersBand({ copy }: { copy?: Homepage['partners'] | null }) {
  const items = (copy?.items ?? []).filter((item) => item.name)
  if (!items.length) return null
  return (
    <section className="wrap section partners" aria-labelledby="partners-heading">
      <div className="partners-head">
        <span className="section-kicker">{copy?.kicker}</span>
        <h2 id="partners-heading">{copy?.heading}</h2>
        {copy?.intro ? <p>{copy.intro}</p> : null}
      </div>
      <div className="partners-grid">
        {items.map((partner) => {
          const logo = typeof partner.image === 'object' ? partner.image : null
          const content = logo?.url ? (
            <Img media={logo} sizes="180px" showPlaceholderBadge={false} />
          ) : (
            <span>{partner.name}</span>
          )
          return partner.url ? (
            <a key={partner.id} href={partner.url} target="_blank" rel="noopener noreferrer">
              {content}
            </a>
          ) : (
            <div key={partner.id}>{content}</div>
          )
        })}
      </div>
    </section>
  )
}

/** Deep-forest topographic split band combining About Us + FAQs (original copy). */
export function HomeAboutFaqBand({
  heading,
  paragraphs,
  faqs,
}: {
  heading?: string | null
  paragraphs?: string[]
  faqs: Faq[]
}) {
  return (
    <section className="about-faq-band" aria-labelledby="about-faq-heading">
      <div className="wrap about-faq-grid">
        <div className="about-faq-copy">
          <h2 id="about-faq-heading">
            {heading || 'Adventure & Trekking Tours in Nepal - The Next Horizon Trails'}
          </h2>
          {(paragraphs?.length
            ? paragraphs
            : [
                'The Next Horizon Trails is a locally operated trekking and travel company based in Kathmandu, Nepal. We craft high-mountain treks, cultural journeys, and scenic helicopter flights across Everest, Annapurna, Manaslu, and Langtang.',
                'Led by experienced mountain guides and operations staff, we handle every logistical detail - permits, domestic flights, accommodation, ground transport, and pacing - so you can focus fully on the trail ahead.',
              ]
          ).map((text, idx) => (
            <p key={idx}>{text}</p>
          ))}
          <div className="about-faq-pillars">
            <div className="about-faq-pillar">
              <div className="about-faq-icon" aria-hidden="true">
                <svg
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  <path d="M9 12h6" />
                  <path d="M12 9v6" />
                </svg>
              </div>
              <div>
                <h3>Safety first always</h3>
                <p>
                  Every itinerary is paced for proper acclimatization with licensed local guides,
                  first-aid readiness, and clear mountain support.
                </p>
              </div>
            </div>
            <div className="about-faq-pillar">
              <div className="about-faq-icon" aria-hidden="true">
                <svg
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
                  <line x1="7" y1="7" x2="7.01" y2="7" />
                </svg>
              </div>
              <div>
                <h3>Fair &amp; transparent pricing</h3>
                <p>
                  Straightforward trip costs with no hidden fees, honest advice before you book, and
                  direct support for local Himalayan crews.
                </p>
              </div>
            </div>
          </div>
        </div>
        {faqs.length ? <HomeFaqAccordion faqs={faqs} /> : null}
      </div>
      <svg
        className="about-faq-edge"
        viewBox="0 0 1440 36"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0,18 L360,34 L760,12 L1140,32 L1440,14 L1440,36 L0,36 Z" />
      </svg>
    </section>
  )
}

/** Company introduction with a human, grounded tone. */
export function AboutBand({
  copy,
  image,
}: {
  copy?: Homepage['about'] | null
  image?: Media | number | null
}) {
  if (!copy?.heading) return null
  return (
    <section className="wrap section about-band" aria-labelledby="about-heading">
      <div className="about-photo">
        <Img media={(image || copy.image) as Media} sizes="(max-width: 900px) 100vw, 560px" />
      </div>
      <div className="about-copy">
        <span className="section-kicker">{copy.kicker}</span>
        <h2 id="about-heading">{copy.heading}</h2>
        {copy.intro ? <p className="about-intro">{copy.intro}</p> : null}
        {copy.points?.length ? (
          <dl className="about-points">
            {copy.points.map((point, index) => (
              <div key={point.id}>
                <dt>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  {point.title}
                </dt>
                {point.text ? <dd>{point.text}</dd> : null}
              </div>
            ))}
          </dl>
        ) : null}
        <Link className="btn btn-outline" href={copy.buttonHref || '/about'}>
          {copy.buttonLabel || 'Meet The Next Horizon'} <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  )
}
