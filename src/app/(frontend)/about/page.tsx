import type { Metadata } from 'next'
import Image from 'next/image'
import { ContactBand } from '@/components/Bands'
import { FormattedText } from '@/components/FormattedText'
import { PageHero } from '@/components/PageHero'
import { RichText } from '@/components/RichText'
import { getAbout, getHomepage } from '@/lib/data'
import { mediaSrc } from '@/lib/format'
import { buildMetadata } from '@/lib/seo'

export const revalidate = 3600

export async function generateMetadata(): Promise<Metadata> {
  const a = await getAbout()
  return buildMetadata({
    title: 'About Us',
    description: a.intro,
    path: '/about',
    seo: a.seo,
    image: a.image,
  })
}

export default async function AboutPage() {
  const [a, home] = await Promise.all([getAbout(), getHomepage()])
  return (
    <>
      <PageHero
        title={a.heading}
        intro={a.intro}
        eyebrow="About us"
        image={a.image}
        crumbs={[{ label: 'About Us', href: '/about' }]}
      />
      <section className="wrap section narrow">
        <RichText data={a.story} />
      </section>
      {a.mission ? (
        <section className="wrap section narrow">
          <h2>Our mission</h2>
          <p style={{ whiteSpace: 'pre-line' }}>
            <FormattedText text={a.mission} />
          </p>
        </section>
      ) : null}
      {a.values?.length ? (
        <section className="bg-sage">
          <div className="wrap section">
            <div className="section-head">
              <div>
                <span className="section-kicker">How we work</span>
                <h2>What we care about</h2>
              </div>
            </div>
            <div className="trip-grid">
              {a.values.map((v) => (
                <div className="info-box" key={v.id}>
                  <h3>{v.title}</h3>
                  <p style={{ whiteSpace: 'pre-line' }}>
                    <FormattedText text={v.text} />
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}
      {a.team?.length ? (
        <section className="wrap section">
          <div className="section-head">
            <div>
              <span className="section-kicker">Our people</span>
              <h2>Meet the team</h2>
            </div>
          </div>
          <div className="trip-grid">
            {a.team.map((m) => (
              <div className="info-box" key={m.id}>
                {typeof m.photo === 'object' && m.photo?.url ? (
                  <div style={{ position: 'relative', aspectRatio: '1', marginBottom: 14 }}>
                    <Image
                      src={mediaSrc(m.photo.url)}
                      alt={m.photo.alt || m.name}
                      fill
                      sizes="320px"
                      style={{ objectFit: 'cover' }}
                    />
                  </div>
                ) : null}
                <h3>{m.role}</h3>
                <p style={{ fontWeight: 700 }}>{m.name}</p>
                {m.bio ? (
                  <p className="sub" style={{ whiteSpace: 'pre-line' }}>
                    <FormattedText text={m.bio} />
                  </p>
                ) : null}
              </div>
            ))}
          </div>
        </section>
      ) : null}
      <ContactBand {...(home.contact ?? {})} image={home.hero?.image} />
    </>
  )
}
