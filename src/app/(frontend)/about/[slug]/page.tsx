import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ContactBand } from '@/components/Bands'
import { InternalSeoLinks } from '@/components/InternalSeoLinks'
import { FormattedText } from '@/components/FormattedText'
import { PageHero } from '@/components/PageHero'
import { ReviewForm } from '@/components/ReviewForm'
import { ABOUT_SUBPAGES, ABOUT_SUBPAGE_SLUGS, type AboutSubpage } from '@/lib/about-pages'
import { getAbout, getApprovedReviews } from '@/lib/data'
import { mediaSrc } from '@/lib/format'
import { buildMetadata } from '@/lib/seo'
import type { AboutPage as AboutPageDoc, Media } from '@/payload-types'

export const revalidate = 3600
export const dynamicParams = true

type Params = { params: Promise<{ slug: string }> }

const slugifyName = (name: string) =>
  name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

const isFounderRole = (role?: string | null) => {
  const r = (role || '').toLowerCase()
  return r.includes('founder') && !r.includes('co-founder') && !r.includes('cofounder')
}

const isCoFounderRole = (role?: string | null) => {
  const r = (role || '').toLowerCase()
  return r.includes('co-founder') || r.includes('cofounder')
}

function resolveAboutSubpage(slug: string, about: AboutPageDoc): AboutSubpage | null {
  if (slug === 'our-team') {
    const fallback = ABOUT_SUBPAGES['our-team']
    const founderFallback = fallback.sections.find((s) => s.heading === 'Founder')
    const coFoundersFallback = fallback.sections.find((s) => s.heading === 'Co-Founders')
    const advisorsFallback = fallback.sections.find((s) => s.heading === 'Senior Advisors')
    const guidesFallback = fallback.sections.find((s) => s.heading === 'Our Guides')
    const plannersFallback = fallback.sections.find((s) => s.heading === 'Kathmandu Trip Planners')

    const cmsLeaders = about.coFounders?.length
      ? about.coFounders.map((c) => {
          const media = typeof c.photo === 'object' && c.photo ? (c.photo as Media) : null
          return {
            slug: slugifyName(c.name),
            title: c.name,
            subtitle: c.role || 'Co-Founder',
            text: c.bio,
            image: media?.url ? mediaSrc(media.url) : c.photoUrl || undefined,
          }
        })
      : []

    const founderCards = cmsLeaders.length
      ? cmsLeaders.filter((m) => isFounderRole(m.subtitle))
      : (founderFallback?.cards ?? [])
    const coFounderCards = cmsLeaders.length
      ? cmsLeaders.filter((m) => isCoFounderRole(m.subtitle))
      : (coFoundersFallback?.cards ?? [])
    const advisorCards = cmsLeaders.length
      ? cmsLeaders.filter((m) => !isFounderRole(m.subtitle) && !isCoFounderRole(m.subtitle))
      : (advisorsFallback?.cards ?? [])

    const cmsGuides = about.guides?.length
      ? about.guides.map((g, i) => {
          const media = typeof g.photo === 'object' && g.photo ? (g.photo as Media) : null
          const fallbackImg = guidesFallback?.cards?.[i]?.image
          return {
            title: g.title,
            subtitle: g.subtitle || undefined,
            text: g.text,
            image: media?.url ? mediaSrc(media.url) : fallbackImg,
          }
        })
      : []
    const plannersBody = about.plannersNote
      ? [about.plannersNote]
      : plannersFallback?.body

    return {
      ...fallback,
      sections: [
        ...(founderCards.length ? [{ heading: 'Founder', cards: founderCards }] : []),
        ...(coFounderCards.length ? [{ heading: 'Co-Founders', cards: coFounderCards }] : []),
        ...(advisorCards.length ? [{ heading: 'Senior Advisors', cards: advisorCards }] : []),
        ...(cmsGuides.length && guidesFallback ? [{ ...guidesFallback, cards: cmsGuides }] : []),
        ...(plannersFallback ? [{ ...plannersFallback, body: plannersBody }] : []),
      ],
    }
  }

  const cmsSubpage = about.subpages?.find((s) => s.slug === slug)
  if (cmsSubpage) {
    return {
      slug: cmsSubpage.slug,
      title: cmsSubpage.title,
      eyebrow: cmsSubpage.eyebrow || 'About Us',
      intro: cmsSubpage.intro || '',
      sections: (cmsSubpage.sections ?? []).map((sec) => ({
        heading: sec.heading,
        body: sec.body?.map((b) => b.paragraph).filter(Boolean),
        bullets: sec.bullets?.map((b) => b.text).filter(Boolean),
        cards: sec.cards?.map((c) => ({
          title: c.title,
          subtitle: c.subtitle || undefined,
          text: c.text,
        })),
      })),
    }
  }

  return ABOUT_SUBPAGES[slug] ?? null
}

export async function generateStaticParams() {
  return ABOUT_SUBPAGE_SLUGS.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params
  const about = await getAbout()
  const page = resolveAboutSubpage(slug, about)
  if (!page) return {}
  return buildMetadata({
    title: page.title,
    description: page.intro,
    path: `/about/${page.slug}`,
  })
}

export default async function AboutSubpageRoute({ params }: Params) {
  const { slug } = await params
  const [about, reviews] = await Promise.all([
    getAbout(),
    slug === 'reviews' ? getApprovedReviews(20) : Promise.resolve([]),
  ])
  const page = resolveAboutSubpage(slug, about)
  if (!page) notFound()

  return (
    <>
      <PageHero
        title={page.title}
        intro={page.intro}
        eyebrow={page.eyebrow}
        image={about.image}
        crumbs={[
          { label: 'About Us', href: '/about' },
          { label: page.title, href: `/about/${page.slug}` },
        ]}
      />

      {page.sections.map((section, idx) => (
        <section
          key={section.heading}
          className={idx % 2 === 1 ? 'bg-sage' : undefined}
        >
          <div className="wrap section">
            <div className="section-head">
              <div>
                <span className="section-kicker">{page.eyebrow}</span>
                <h2>{section.heading}</h2>
              </div>
            </div>

            {section.body?.length ? (
              <div className="narrow" style={{ marginBottom: section.cards || section.bullets ? 28 : 0 }}>
                {section.body.map((paragraph, i) => (
                  <p key={i} style={{ marginBottom: 14, lineHeight: 1.75 }}>
                    <FormattedText text={paragraph} />
                  </p>
                ))}
              </div>
            ) : null}

            {section.bullets?.length ? (
              <ul className="ticks narrow" style={{ display: 'grid', gap: 12 }}>
                {section.bullets.map((bullet) => (
                  <li key={bullet} style={{ fontSize: 15.5, lineHeight: 1.65 }}>
                    <FormattedText text={bullet} />
                  </li>
                ))}
              </ul>
            ) : null}

            {section.cards?.length ? (
              <div className="trip-grid" data-count={section.cards.length}>
                {section.cards.map((card) =>
                  card.slug ? (
                    <Link
                      href={`/about/our-team/${card.slug}`}
                      className="info-box team-member-card team-member-card--link"
                      key={card.title}
                    >
                      {card.image ? (
                        <div className="team-member-photo">
                          <img
                            src={card.image}
                            alt={card.title}
                            loading="lazy"
                          />
                        </div>
                      ) : null}
                      <div className="team-member-body">
                        {card.subtitle ? (
                          <span className="team-role-pill">{card.subtitle}</span>
                        ) : null}
                        <h3>{card.title}</h3>
                        <span className="team-profile-cta">
                          View profile <span aria-hidden="true">→</span>
                        </span>
                      </div>
                    </Link>
                  ) : (
                    <div
                      className={`info-box${card.image ? ' team-member-card' : ''}`}
                      key={card.title}
                    >
                      {card.image ? (
                        <div className="team-member-photo">
                          <img
                            src={card.image}
                            alt={card.title}
                            loading="lazy"
                          />
                        </div>
                      ) : null}
                      <div className={card.image ? 'team-member-body' : undefined}>
                        {card.subtitle ? (
                          <span className={card.image ? 'team-role-pill' : 'section-kicker'}>
                            {card.subtitle}
                          </span>
                        ) : null}
                        <h3>{card.title}</h3>
                        <p>
                          <FormattedText text={card.text} />
                        </p>
                      </div>
                    </div>
                  ),
                )}
              </div>
            ) : null}
          </div>
        </section>
      ))}

      {slug === 'reviews' ? (
        <section className="wrap section">
          <div className="section-head">
            <div>
              <span className="section-kicker">Guest stories</span>
              <h2>What our travellers say</h2>
            </div>
            <Link className="text-link" href="/contact#inquiry-form">
              Plan your trip <span aria-hidden="true">→</span>
            </Link>
          </div>
          {reviews.length ? (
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
                    {review.tripName ? ` · ${review.tripName}` : ''}
                  </cite>
                </article>
              ))}
            </div>
          ) : (
            <p className="muted">No reviews published yet — be the first to share your journey below.</p>
          )}

          <div id="leave-a-review" style={{ marginTop: 56 }}>
            <ReviewForm />
          </div>
        </section>
      ) : null}

      <InternalSeoLinks
        kicker="Popular journeys"
        heading="Explore our flagship Nepal treks & tours"
      />

      <ContactBand image={about.image} />
    </>
  )
}
