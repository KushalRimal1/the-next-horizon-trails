import type { Metadata } from 'next'
import Link from 'next/link'
import { ContactBand } from '@/components/Bands'
import { Img, PhotoCredit } from '@/components/Img'
import { JsonLd } from '@/components/JsonLd'
import { JournalCard } from '@/components/JournalCard'
import { TripCard } from '@/components/TripCard'
import { TripFinder } from '@/components/TripFinder'
import { HomepageSections, SectionSlot } from '@/components/HomepageSections'
import { TrustBadges } from '@/components/TrustBadges'
import {
  CategoryShowcase,
  ExperienceShowcase,
  HomeAboutFaqBand,
  PartnersBand,
} from '@/components/HomeSections'
import { ReviewsCarousel } from '@/components/ReviewsCarousel'
import { INQUIRY_HREF } from '@/components/nav'
import {
  getAllTripSummaries,
  getApprovedReviews,
  getCategories,
  getDestinations,
  getFaqs,
  getHomepage,
  getPosts,
  getSettings,
  tripsInCategory,
  type TripSummary,
} from '@/lib/data'
import { absoluteUrl } from '@/lib/format'
import { buildMetadata } from '@/lib/seo'
import type { Faq, Media, TripCategory } from '@/payload-types'

export const revalidate = 3600

export async function generateMetadata(): Promise<Metadata> {
  const home = await getHomepage()
  const title = home.seo?.metaTitle || 'The Next Horizon | Nepal Treks, Tours & Helicopter Journeys'
  return {
    ...(await buildMetadata({
      title,
      description: home.hero?.intro,
      path: '/',
      seo: home.seo,
      image: home.hero?.image,
    })),
    title: { absolute: title },
  }
}

const objs = <T,>(list?: (number | T)[] | null) =>
  (list ?? []).filter((x): x is T => typeof x === 'object' && x !== null)

export default async function HomePage() {
  const [home, settings, allTrips, categories, destinations, posts, reviews, faqsAll] =
    await Promise.all([
      getHomepage(),
      getSettings(),
      getAllTripSummaries(),
      getCategories(),
      getDestinations(),
      getPosts(3),
      getApprovedReviews(12),
      getFaqs(6),
    ])

  const byId = new Map(allTrips.map((trip) => [trip.id, trip]))
  const resolveTrips = (
    items: { relationTo: string; value: number | { id: number } }[] | null | undefined,
  ): TripSummary[] =>
    (items ?? [])
      .map((item) => {
        const id = typeof item.value === 'object' ? item.value.id : item.value
        return byId.get(`${item.relationTo}-${id}`)
      })
      .filter((trip): trip is TripSummary => Boolean(trip))

  const counts = Object.fromEntries(
    categories.map((category) => [category.slug, tripsInCategory(allTrips, category).length]),
  )

  const bestsellers =
    resolveTrips(home.bestsellers?.items).length > 0
      ? resolveTrips(home.bestsellers?.items)
      : allTrips.filter((trip) => trip.badges.includes('bestseller')).slice(0, 6)
  const bestsellerList = bestsellers.length
    ? bestsellers
    : allTrips.filter((trip) => trip.featured).slice(0, 6)

  const categoryById = new Map(categories.map((category) => [category.id, category]))
  const experiences =
    (home.experiences?.items ?? [])
      .map((item) => categoryById.get(typeof item === 'object' ? item.id : item))
      .filter((category): category is TripCategory => Boolean(category))
      .slice(0, 6) || []
  const experienceList = experiences.length
    ? experiences
    : categories.filter((category) => category.navGroup === 'experiences').slice(0, 6)

  const luxuryResolved = resolveTrips(home.luxury?.items)
  const luxuryTrips = luxuryResolved.length
    ? luxuryResolved
    : allTrips
        .filter(
          (trip) =>
            trip.badges.includes('luxury') || trip.categories.includes('luxury-travel-packages'),
        )
        .slice(0, 3)

  const climbingSlugs = ['island-peak-climbing', 'mera-peak-climbing', 'lobuche-east-peak-climbing']
  const climbingTrips = climbingSlugs
    .map((slug) => allTrips.find((t) => t.slug === slug))
    .filter((trip): trip is TripSummary => Boolean(trip))

  const faqs = objs<Faq>(home.faq?.items).length ? objs<Faq>(home.faq?.items) : faqsAll
  const tiles = destinations.filter((d) => d.showOnHomepage).slice(0, 9)
  const review = reviews[0]
  const finderOptions = destinations.map((d) => ({
    value: d.slug,
    label: d.name,
    group: d.country,
  }))
  const categoryOptions = categories.map((c) => ({ value: c.slug, label: c.name }))

  return (
    <>
      <section className="hero hero--home" aria-labelledby="hero-heading">
        <div className="hero-media">
          <Img media={home.hero?.image} sizes="100vw" priority quality={85} />
        </div>
        <div className="hero-glow" aria-hidden="true" />
        <div className="wrap">
          <div className="hero-inner">
            {home.hero?.eyebrow ? <span className="eyebrow">{home.hero.eyebrow}</span> : null}
            <h1 id="hero-heading">Nepal Trekking Agency for Himalayan Adventures</h1>
            <p className="hero-lead">
              Locally operated in Nepal — Everest, Annapurna &amp; Manaslu treks with experienced
              local guides.
            </p>
            <div className="hero-actions">
              <Link className="btn btn-light" href={home.hero?.primaryHref || '/nepal-treks'}>
                {home.hero?.primaryLabel || 'Explore Nepal Treks'} <span aria-hidden="true">→</span>
              </Link>
              <Link className="btn btn-ghost" href={home.hero?.secondaryHref || INQUIRY_HREF}>
                {home.hero?.secondaryLabel || 'Customize Your Trip'}
              </Link>
            </div>
          </div>
        </div>
        <div className="hero-scroll" aria-hidden="true">
          <span />
          Scroll to explore
        </div>
        <PhotoCredit media={home.hero?.image} className="photo-credit" />
      </section>

      <div className="finder-wrap">
        <h2 className="sr-only">Find a trip</h2>
        <TripFinder destinations={finderOptions} categories={categoryOptions} />
      </div>

      <TrustBadges title={settings.trustBadgesTitle} items={settings.trustBadges} />

      <section className="home-agency-band" aria-labelledby="why-nht-heading">
        <div className="wrap">
          <div className="home-agency-grid">
            <div className="home-agency-copy">
              <span className="section-kicker">Locally operated in Nepal</span>
              <h2 id="why-nht-heading">
                Why Choose The Next Horizon Trails as Your Nepal Trekking Agency?
              </h2>
              <p>
                Based in Kathmandu with deep roots in the Khumbu region, The Next Horizon Trails
                organizes private and small-group journeys led by experienced local guides. Whether
                you are planning the classic{' '}
                <Link href="/nepal-treks/everest-base-camp-trek">Everest Base Camp Trek</Link>,
                crossing high passes on the{' '}
                <Link href="/nepal-treks/annapurna-circuit-trek">Annapurna Circuit Trek</Link>, or
                exploring remote valleys on the{' '}
                <Link href="/nepal-treks/manaslu-circuit-trek">Manaslu Circuit Trek</Link>, every
                itinerary is thoughtfully paced for safety, comfort, and authentic hospitality.
              </p>
              <p>
                Beyond teahouse trekking, we arrange guided{' '}
                <Link href="/journeys/peak-climbing">Nepal Peak Climbing</Link> expeditions,
                flexible <Link href="/tours">Nepal Tour Packages</Link>, and scenic helicopter
                flights — backed by personal support from your first inquiry until you fly home.
                Start planning with our practical{' '}
                <Link href="/travel-guide">Nepal Travel Guides</Link>.
              </p>

              <div className="home-agency-stats">
                <div>
                  <strong>25+ yrs</strong>
                  <span>Khumbu &amp; trail heritage</span>
                </div>
                <div>
                  <strong>36+</strong>
                  <span>Treks, climbs &amp; tours</span>
                </div>
                <div>
                  <strong>24/7</strong>
                  <span>Local Nepal support</span>
                </div>
              </div>
            </div>

            <div className="home-agency-points">
              <span className="home-agency-points-kicker">What sets us apart</span>
              <ul>
                <li>Locally operated trekking and adventure travel company based in Nepal</li>
                <li>Experienced trekking guides with deep Himalayan route knowledge</li>
                <li>Customized trekking packages tailored for international travellers</li>
                <li>Everest, Annapurna, Langtang, and Manaslu trekking experiences</li>
                <li>Peak climbing, cultural tours, and helicopter adventures</li>
                <li>Personalized support from first inquiry to completion of your journey</li>
              </ul>
              <div className="home-agency-links" aria-label="Popular service links">
                <Link href="/nepal-treks/everest-base-camp-trek">Everest Base Camp Trek →</Link>
                <Link href="/nepal-treks/annapurna-circuit-trek">Annapurna Circuit Trek →</Link>
                <Link href="/nepal-treks/manaslu-circuit-trek">Manaslu Circuit Trek →</Link>
                <Link href="/journeys/peak-climbing">Nepal Peak Climbing →</Link>
                <Link href="/tours">Nepal Tour Packages →</Link>
                <Link href="/travel-guide">Nepal Travel Guides →</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <HomepageSections settings={home.sectionOrder}>
        <SectionSlot name="categories" key="categories">
          <CategoryShowcase
            copy={home.categories}
            categories={categories.filter((c) => c.showOnHomepage).slice(0, 8)}
            counts={counts}
          />
        </SectionSlot>

        <SectionSlot name="bestsellers" key="bestsellers">
          <section className="wrap section bestsellers" aria-labelledby="bestsellers-heading">
            <div className="section-head">
              <div className="section-head-copy">
                <span className="section-kicker">{home.bestsellers?.kicker}</span>
                <h2 id="bestsellers-heading">{home.bestsellers?.heading}</h2>
              </div>
              <div className="section-head-aside">
                {home.bestsellers?.intro ? (
                  <p className="section-intro">{home.bestsellers.intro}</p>
                ) : null}
                <Link className="text-link" href="/journeys">
                  Browse all journeys <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
            <div className="trip-grid trip-grid--feature" data-count={bestsellerList.length}>
              {bestsellerList.map((trip, index) => (
                <TripCard
                  key={trip.id}
                  trip={trip}
                  variant={index === 0 ? 'feature' : 'default'}
                  headingLevel={3}
                />
              ))}
            </div>
          </section>
        </SectionSlot>

        <SectionSlot name="destinations" key="destinations">
          {tiles.length ? (
            <section className="bg-sage" id="destinations" aria-labelledby="dest-heading">
              <div className="wrap section">
                <div className="section-head">
                  <div className="section-head-copy">
                    <span className="section-kicker">{home.destinations?.kicker}</span>
                    <h2 id="dest-heading">{home.destinations?.heading}</h2>
                  </div>
                  <div className="section-head-aside">
                    {home.destinations?.intro ? (
                      <p className="section-intro">{home.destinations.intro}</p>
                    ) : null}
                    <Link className="text-link" href="/find-a-trip">
                      Open the trip finder <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </div>
                <div className="dest-grid">
                  {tiles.map((d, i) => (
                    <Link className="dest" key={d.id} href={`/find-a-trip?destination=${d.slug}`}>
                      <div className="dest-media">
                        <Img
                          media={d.image}
                          sizes={
                            i === 0
                              ? '(max-width: 900px) 100vw, 620px'
                              : '(max-width: 900px) 50vw, 300px'
                          }
                        />
                      </div>
                      <div className="dest-body">
                        <h3>{d.name}</h3>
                        {d.tagline ? <span>{d.tagline}</span> : null}
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </section>
          ) : null}
        </SectionSlot>

        <SectionSlot name="trust" key="trust">
          <section className="wrap section trust" id="why-us" aria-labelledby="trust-heading">
            <div className="trust-photo">
              <Img media={home.trust?.image} sizes="(max-width: 900px) 100vw, 580px" />
              {home.trust?.noteTitle ? (
                <div className="photo-note">
                  <strong>{home.trust.noteTitle}</strong>
                  <span>{home.trust.noteText}</span>
                </div>
              ) : null}
            </div>
            <div className="trust-copy">
              <span className="section-kicker">{home.trust?.kicker}</span>
              <h2 id="trust-heading">{home.trust?.heading}</h2>
              {home.trust?.intro ? <p className="section-lede">{home.trust.intro}</p> : null}
              <div className="reasons">
                {(home.trust?.reasons ?? []).map((r, i) => (
                  <div className="reason" key={r.id}>
                    <div className="reason-icon" aria-hidden="true">
                      {String(i + 1).padStart(2, '0')}
                    </div>
                    <div>
                      <h3>{r.title}</h3>
                      {r.text ? <p>{r.text}</p> : null}
                    </div>
                  </div>
                ))}
              </div>
              <Link className="text-link" href="/about">
                Meet the people behind the trips <span aria-hidden="true">→</span>
              </Link>
            </div>
          </section>
        </SectionSlot>

        <SectionSlot name="experiences" key="experiences">
          <ExperienceShowcase copy={home.experiences} categories={experienceList} counts={counts} />
        </SectionSlot>

        <SectionSlot name="luxury" key="luxury">
          <section className="climbing-band" id="climbing" aria-labelledby="climbing-heading">
            <div className="climbing-banner-wrap">
              <img
                src="/peak-climbing-banner.jpg"
                alt="Mountaineer ascending a snowy Himalayan summit ridge in Nepal"
                className="climbing-banner-img"
              />
              <div className="climbing-banner-fade" aria-hidden="true" />
            </div>
            <div className="wrap climbing-content">
              <div className="climbing-head">
                <h2 id="climbing-heading">Climbing &amp; Expeditions</h2>
                <p>
                  Guided Himalayan peak climbs designed around careful acclimatization, fixed-line
                  safety, and experienced high-altitude climbing Sherpas. Every expedition follows
                  strict Leave No Trace waste management across Nepal’s mountain regions.
                </p>
              </div>
              {climbingTrips.length ? (
                <div className="climbing-grid">
                  {climbingTrips.map((trip) => (
                    <TripCard key={trip.id} trip={trip} headingLevel={3} />
                  ))}
                </div>
              ) : null}
              <div className="climbing-foot">
                <Link
                  className="btn btn-outline climbing-cta"
                  href="/contact?trip=Peak%20Climbing#inquiry-form"
                >
                  Plan a Peak Climb <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </section>
        </SectionSlot>

        <SectionSlot name="about" key="about">
          <HomeAboutFaqBand
            heading={
              home.about?.heading || 'Adventure & Trekking Tours in Nepal - The Next Horizon Trails'
            }
            paragraphs={
              home.about?.intro
                ? [
                    home.about.intro,
                    'Based in Kathmandu, our team handles every detail - permits, transport, mountain lodges, acclimatization pacing, and local guide support - so your journey runs smoothly from arrival to departure.',
                  ]
                : undefined
            }
            faqs={faqs}
          />
        </SectionSlot>

        <SectionSlot name="faq" key="faq">
          <ReviewsCarousel reviews={reviews} />
        </SectionSlot>

        <SectionSlot name="journal" key="journal">
          {posts.length ? (
            <section
              className="wrap section journal-section"
              id="journal"
              aria-labelledby="journal-heading"
            >
              <div className="journal-head-centered">
                <h2 id="journal-heading">{home.journal?.heading || 'Travel stories & updates'}</h2>
                <p>
                  {home.journal?.intro ||
                    'Practical guides, route insights, and seasonal tips from our local trekking team in Nepal.'}{' '}
                  <Link className="journal-inline-link" href="/travel-guide">
                    View all guides
                  </Link>
                </p>
              </div>
              <div className="journal-bento">
                {posts[0] ? (
                  <article className="journal-bento-feature">
                    <Link
                      href={`/travel-guide/${posts[0].slug}`}
                      className="journal-bento-feature-link"
                    >
                      <Img media={posts[0].coverImage} sizes="(max-width: 900px) 100vw, 680px" />
                      <div className="journal-bento-overlay" />
                      <span className="journal-cat-pill">
                        {posts[0].category === 'trekking-tips' ? 'Treks' : 'Guides'}
                      </span>
                      <div className="journal-bento-feature-body">
                        <h3>{posts[0].title}</h3>
                        <p className="journal-meta">
                          The Next Horizon Trails
                          {posts[0].publishedAt
                            ? ` • ${new Date(posts[0].publishedAt).toLocaleDateString('en-US', { day: '2-digit', month: 'short', year: 'numeric' })}`
                            : ''}
                        </p>
                      </div>
                    </Link>
                  </article>
                ) : null}
                {posts.length > 1 ? (
                  <div className="journal-bento-side">
                    {posts.slice(1, 3).map((p) => (
                      <article className="journal-bento-row" key={p.id}>
                        <Link href={`/travel-guide/${p.slug}`} className="journal-bento-row-img">
                          <Img media={p.coverImage} sizes="(max-width: 900px) 100vw, 280px" />
                          <span className="journal-cat-pill">
                            {p.category === 'trekking-tips' ? 'Treks' : 'Guides'}
                          </span>
                        </Link>
                        <div className="journal-bento-row-body">
                          <h3>
                            <Link href={`/travel-guide/${p.slug}`}>{p.title}</Link>
                          </h3>
                          <p className="journal-meta">
                            The Next Horizon Trails
                            {p.publishedAt
                              ? ` • ${new Date(p.publishedAt).toLocaleDateString('en-US', { day: '2-digit', month: 'short', year: 'numeric' })}`
                              : ''}
                          </p>
                        </div>
                      </article>
                    ))}
                  </div>
                ) : null}
              </div>
            </section>
          ) : null}
        </SectionSlot>

        <SectionSlot name="newsletter" key="newsletter">
          <></>
        </SectionSlot>

        <SectionSlot name="partners" key="partners">
          <PartnersBand copy={home.partners} />
        </SectionSlot>

        <SectionSlot name="contact" key="contact">
          <ContactBand {...(home.contact ?? {})} />
        </SectionSlot>
      </HomepageSections>

      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          name: 'The Next Horizon',
          url: absoluteUrl('/'),
          potentialAction: {
            '@type': 'SearchAction',
            target: {
              '@type': 'EntryPoint',
              urlTemplate: `${absoluteUrl('/find-a-trip')}?q={search_term_string}`,
            },
            'query-input': 'required name=search_term_string',
          },
        }}
      />
    </>
  )
}
