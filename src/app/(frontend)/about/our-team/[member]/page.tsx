import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ContactBand } from '@/components/Bands'
import { InternalSeoLinks } from '@/components/InternalSeoLinks'
import { FormattedText } from '@/components/FormattedText'
import { SimplePageHeader } from '@/components/SimplePageHeader'
import { ABOUT_SUBPAGES } from '@/lib/about-pages'
import { getAbout } from '@/lib/data'
import { mediaSrc } from '@/lib/format'
import { buildMetadata } from '@/lib/seo'
import type { AboutPage as AboutPageDoc, Media } from '@/payload-types'

export const revalidate = 3600
export const dynamicParams = true

type TeamMemberCard = {
  slug: string
  title: string
  subtitle?: string
  text: string
  image?: string
}

const slugifyName = (name: string) =>
  name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

function getAllTeamMembers(about: AboutPageDoc): TeamMemberCard[] {
  if (about.coFounders?.length) {
    return about.coFounders.map((c) => {
      const media = typeof c.photo === 'object' && c.photo ? (c.photo as Media) : null
      return {
        slug: slugifyName(c.name),
        title: c.name,
        subtitle: c.role || 'Co-Founder',
        text: c.bio,
        image: media?.url ? mediaSrc(media.url) : c.photoUrl || undefined,
      }
    })
  }
  return ABOUT_SUBPAGES['our-team'].sections
    .flatMap((s) => s.cards ?? [])
    .filter((c): c is TeamMemberCard => Boolean(c.slug))
}

type Params = { params: Promise<{ member: string }> }

export async function generateStaticParams() {
  return ABOUT_SUBPAGES['our-team'].sections
    .flatMap((s) => s.cards ?? [])
    .filter((c) => Boolean(c.slug))
    .map((m) => ({ member: m.slug! }))
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { member } = await params
  const about = await getAbout()
  const person = getAllTeamMembers(about).find((m) => m.slug === member)
  if (!person) return {}
  const cleanBio = person.text.replace(/\s+/g, ' ').trim()
  const shortDesc =
    cleanBio.length > 158 ? `${cleanBio.slice(0, 155).replace(/\s+\S*$/, '')}...` : cleanBio
  const meta = await buildMetadata({
    title: `${person.title} - ${person.subtitle ?? 'Our Team'}`,
    description: shortDesc,
    path: `/about/our-team/${person.slug}`,
  })
  if (person.image) {
    const absImg = person.image.startsWith('http')
      ? person.image
      : `https://www.thenexthorizontrails.com${person.image.split('?')[0]}`
    return {
      ...meta,
      openGraph: {
        ...meta.openGraph,
        images: [{ url: absImg, alt: person.title }],
      },
      twitter: {
        ...meta.twitter,
        card: 'summary_large_image',
        images: [absImg],
      },
    }
  }
  return meta
}

export default async function TeamMemberProfilePage({ params }: Params) {
  const { member } = await params
  const about = await getAbout()
  const person = getAllTeamMembers(about).find((m) => m.slug === member)
  if (!person) notFound()

  return (
    <>
      <SimplePageHeader
        title={person.title}
        intro={person.subtitle || 'The Next Horizon Trails'}
        crumbs={[
          { label: 'About Us', href: '/about' },
          { label: 'Our Team', href: '/about/our-team' },
          { label: person.title, href: `/about/our-team/${person.slug}` },
        ]}
      />

      <section className="wrap section">
        <div className="member-detail-grid">
          {person.image ? (
            <div className="member-detail-photo">
              <img src={person.image} alt={person.title} />
            </div>
          ) : null}

          <div className="member-detail-body">
            {person.subtitle ? (
              <span className="team-role-pill">{person.subtitle}</span>
            ) : null}
            <h2>{person.title}</h2>
            <p style={{ whiteSpace: 'pre-line' }}>
              <FormattedText text={person.text} />
            </p>

            <div className="member-detail-actions">
              <Link href="/about/our-team" className="text-link">
                <span aria-hidden="true">←</span> Back to Our Team
              </Link>
              <Link href="/contact#inquiry-form" className="btn-primary">
                Plan a Trip with Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      <InternalSeoLinks
        kicker="Popular journeys"
        heading="Explore our flagship Nepal treks & tours"
      />

      <ContactBand image={about.image} />
    </>
  )
}
