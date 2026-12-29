import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ContactBand } from '@/components/Bands'
import { SimplePageHeader } from '@/components/SimplePageHeader'
import { ABOUT_SUBPAGES } from '@/lib/about-pages'
import { getAbout } from '@/lib/data'
import { buildMetadata } from '@/lib/seo'

export const revalidate = 3600

function getAllTeamMembers() {
  const sections = ABOUT_SUBPAGES['our-team'].sections
  return sections.flatMap((s) => s.cards ?? []).filter((c) => Boolean(c.slug))
}

type Params = { params: Promise<{ member: string }> }

export async function generateStaticParams() {
  return getAllTeamMembers().map((m) => ({ member: m.slug! }))
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { member } = await params
  const person = getAllTeamMembers().find((m) => m.slug === member)
  if (!person) return {}
  return buildMetadata({
    title: `${person.title} - ${person.subtitle ?? 'Our Team'}`,
    description: person.text,
    path: `/about/our-team/${person.slug}`,
  })
}

export default async function TeamMemberProfilePage({ params }: Params) {
  const { member } = await params
  const [about] = await Promise.all([getAbout()])
  const person = getAllTeamMembers().find((m) => m.slug === member)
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
            <p>{person.text}</p>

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

      <ContactBand image={about.image} />
    </>
  )
}
