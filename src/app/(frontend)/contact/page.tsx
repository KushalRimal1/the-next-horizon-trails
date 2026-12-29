import type { Metadata } from 'next'
import Image from 'next/image'
import { InquiryForm } from '@/components/InquiryForm'
import { SimplePageHeader } from '@/components/SimplePageHeader'
import { getAllTripSummaries, getSettings } from '@/lib/data'
import type { Page } from '@/payload-types'
import { pageMetadata } from '@/lib/page-metadata'

export const revalidate = 3600

const defaults: Metadata = {
  title: 'Contact Us',
  description:
    'Send The Next Horizon an inquiry about a trek, tour or helicopter flight in Nepal. Tell us your dates and group size and we will reply with a plan and a price.',
  alternates: { canonical: '/contact' },
}
export const generateMetadata = () => pageMetadata('/contact', defaults)

export default async function ContactPage() {
  const [settings, trips] = await Promise.all([
    getSettings(),
    getAllTripSummaries(),
  ])
  const c = settings.contact
  const companyName = settings.companyName || 'The Next Horizon Trails'
  const privacy = (settings.policyLinks ?? []).find(
    (p): p is Page => typeof p === 'object' && p !== null && p.slug.includes('privacy'),
  )

  return (
    <>
      <SimplePageHeader
        title="Contact Us"
        intro="Tell us where you would like to go and when. Our Kathmandu team will reply with ideas, dates, and a clear USD quote."
        crumbs={[{ label: 'Contact Us', href: '/contact' }]}
      />

      <section className="wrap contact-split-section">
        <div className="contact-split-grid">
          <div className="contact-split-left">
            <div className="contact-mountain-card">
              <Image
                src="/contact-himalaya.webp"
                alt="Sunrise over the World Peace Pagoda, Phewa Lake, Machapuchare and the Annapurna range in Pokhara, Nepal"
                width={1280}
                height={853}
                priority
                className="contact-mountain-img"
              />
              <div className="contact-mountain-overlay">
                <span className="contact-mountain-kicker">Pokhara · Annapurna Range</span>
                <p>Plan directly with local Himalayan experts who know every trail firsthand.</p>
              </div>
            </div>

            <div className="contact-simple-details contact-split-info" aria-label="Contact details">
              <h2>{companyName}</h2>
              <ul className="contact-simple-list">
                {c?.address ? (
                  <li>
                    <span className="contact-simple-icon" aria-hidden="true">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                    </span>
                    <div>
                      <strong style={{ whiteSpace: 'pre-line' }}>{c.address}</strong>
                    </div>
                  </li>
                ) : null}

                {c?.email ? (
                  <li>
                    <span className="contact-simple-icon" aria-hidden="true">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="2" y="4" width="20" height="16" rx="2" />
                        <path d="m22 7-10 6L2 7" />
                      </svg>
                    </span>
                    <div>
                      <a href={`mailto:${c.email}`}>{c.email}</a>
                      <span>Mail Us</span>
                    </div>
                  </li>
                ) : null}

                {c?.phone ? (
                  <li>
                    <span className="contact-simple-icon" aria-hidden="true">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0 1 22 16.92z" />
                      </svg>
                    </span>
                    <div>
                      <a href={`tel:${c.phone.replace(/[^+\d]/g, '')}`}>{c.phone}</a>
                      <span>Call Us</span>
                    </div>
                  </li>
                ) : null}

                {c?.whatsapp ? (
                  <li>
                    <span className="contact-simple-icon" aria-hidden="true">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                      </svg>
                    </span>
                    <div>
                      <a href={`https://wa.me/${c.whatsapp.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer">
                        +{c.whatsapp.replace(/\D/g, '')}
                      </a>
                      <span>WhatsApp</span>
                    </div>
                  </li>
                ) : null}
              </ul>
            </div>
          </div>

          <div className="contact-split-right" id="inquiry-form" style={{ scrollMarginTop: 110 }}>
            <div className="form-card contact-compact-form">
              <InquiryForm
                trips={trips.map((t) => t.title)}
                contactEmail={c?.email}
                privacyHref={privacy ? `/policies/${privacy.slug}` : undefined}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
