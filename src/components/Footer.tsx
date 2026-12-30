import Link from 'next/link'
import { TextLogo } from './TextLogo'
import { FooterNewsletterForm } from './FooterNewsletterForm'
import { categoryHref, type NavCategory } from './nav'
import type { Page, SiteSetting } from '@/payload-types'

export function Footer({
  settings,
  categories = [],
}: {
  settings: SiteSetting
  categories?: NavCategory[]
}) {
  const c = settings.contact
  const policies = (settings.policyLinks ?? []).filter(
    (p): p is Page =>
      typeof p === 'object' &&
      p !== null &&
      p._status === 'published' &&
      !p.archived &&
      !p.deletedAt,
  )
  const name = settings.companyName || 'The Next Horizon Trails'
  return (
    <footer className="site-footer">
      <div className="footer-news-band">
        <div className="wrap footer-news-grid">
          <div className="footer-news-brand">
            <Link className="brand" href="/" aria-label={`${name} – home`}>
              <TextLogo name={name} sub={settings.logoSubline} logo={settings.logo} />
            </Link>
            <div className="footer-news-contact">
              <p>
                {name} is a local trekking &amp; travel company in Kathmandu dedicated to safe,
                memorable Himalayan journeys.
              </p>
              <div className="footer-news-links">
                {c?.whatsapp ? (
                  <a
                    href={`https://wa.me/${c.whatsapp.replace(/\D/g, '')}`}
                    rel="noopener"
                    target="_blank"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.59 5.95L0 24l6.33-1.66a11.88 11.88 0 0 0 5.73 1.46h.01c6.55 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42Z" />
                    </svg>
                    <span>+{c.whatsapp.replace(/\D/g, '')}</span>
                  </a>
                ) : null}
                {c?.email ? (
                  <a href={`mailto:${c.email}`}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
                      <rect x="2" y="4" width="20" height="16" rx="2" />
                      <path d="m22 7-10 6L2 7" />
                    </svg>
                    <span>{c.email}</span>
                  </a>
                ) : null}
              </div>
            </div>
          </div>
          <div className="footer-news-cta">
            <h2>Subscribe to our newsletter</h2>
            <p>Sign up to receive our seasonal trek ideas, route updates, and travel tips.</p>
            <FooterNewsletterForm />
          </div>
        </div>
        <svg
          className="footer-news-edge"
          viewBox="0 0 1440 28"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M0,16 L380,26 L760,8 L1120,24 L1440,12 L1440,28 L0,28 Z" />
        </svg>
      </div>

      <div className="wrap">
        <div className="footer-top">
          <div className="footer-brand">
            {settings.tagline ? <p>{settings.tagline}</p> : null}
            {settings.footerText ? <p>{settings.footerText}</p> : null}
            {settings.registration?.length ? (
              <div className="footer-registrations" aria-label="Licences and memberships">
                {settings.registration.map((r, i) => (
                  <span key={r.id || i} className="footer-reg-pill">
                    <strong>{r.label}</strong>
                    {r.detail ? ` · ${r.detail}` : ''}
                  </span>
                ))}
              </div>
            ) : null}
          </div>
          <div className="footer-columns">
            <div className="footer-col">
              <strong>Journeys</strong>
              {settings.footerJourneyNavigation?.length ? (
                settings.footerJourneyNavigation.map((link) => (
                  <Link href={link.href} key={link.id}>
                    {link.label}
                  </Link>
                ))
              ) : (
                <>
                  <Link href="/journeys">All journeys</Link>
                  <Link href="/nepal-treks">Nepal treks</Link>
                  <Link href="/tours">Tours</Link>
                  <Link href="/helicopter-tours">Helicopter tours</Link>
                  <Link href="/find-a-trip">Find a trip</Link>
                </>
              )}
            </div>
            {categories.length ? (
              <div className="footer-col">
                <strong>Travel styles</strong>
                {categories
                  .filter((category) => category.navGroup !== 'trekking')
                  .slice(0, 5)
                  .map((category) => (
                    <Link href={categoryHref(category.slug)} key={category.slug}>
                      {category.name}
                    </Link>
                  ))}
                <Link href="/journeys">Every way to travel</Link>
              </div>
            ) : null}
            <div className="footer-col">
              <strong>Explore</strong>
              {settings.footerNavigation?.length ? (
                settings.footerNavigation.map((link) => (
                  <Link href={link.href} key={link.id}>
                    {link.label}
                  </Link>
                ))
              ) : (
                <>
                  <Link href="/about">About us</Link>
                  <Link href="/travel-guide">Travel guide</Link>
                  <Link href="/saved">Saved trips</Link>
                  <Link href="/compare">Compare trips</Link>
                  <Link href="/contact">Contact</Link>
                  <Link href="/photo-credits">Photo credits</Link>
                </>
              )}
            </div>
            <div className="footer-col">
              <strong>Get in touch</strong>
              {c?.email ? <a href={`mailto:${c.email}`}>{c.email}</a> : null}
              {c?.phone ? <a href={`tel:${c.phone.replace(/[^+\d]/g, '')}`}>{c.phone}</a> : null}
              <div className="footer-social-row" aria-label="Connect with us on social media">
                {c?.whatsapp ? (
                  <a
                    href={`https://wa.me/${c.whatsapp.replace(/\D/g, '')}`}
                    rel="noopener"
                    target="_blank"
                    aria-label="WhatsApp"
                    title="WhatsApp"
                    className="footer-social-icon"
                    style={{ background: '#25D366', color: '#fff' }}
                  >
                    <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.59 5.95L0 24l6.33-1.66a11.88 11.88 0 0 0 5.73 1.46h.01c6.55 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42Zm-8.46 18.3a9.9 9.9 0 0 1-5.04-1.38l-.36-.22-3.75.98 1-3.65-.24-.38A9.86 9.86 0 0 1 2.15 11.9C2.15 6.44 6.6 2 12.06 2c2.64 0 5.13 1.03 7 2.9a9.82 9.82 0 0 1 2.9 7c0 5.46-4.44 9.88-9.9 9.88Zm5.43-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.48-1.77-1.66-2.07-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z" />
                    </svg>
                  </a>
                ) : null}
                {(settings.social?.length
                  ? settings.social
                  : [
                      {
                        id: 'fb',
                        platform: 'facebook',
                        url: 'https://www.facebook.com/profile.php?id=61598474211256',
                      },
                      {
                        id: 'ig',
                        platform: 'instagram',
                        url: 'https://www.instagram.com/thenexthorizontrails/',
                      },
                      {
                        id: 'tt',
                        platform: 'tiktok',
                        url: 'https://www.tiktok.com/@thenexthorizontrails',
                      },
                    ]
                ).map((s) => {
                  const bg =
                    s.platform === 'facebook'
                      ? '#1877F2'
                      : s.platform === 'instagram'
                        ? 'linear-gradient(45deg, #F58529 0%, #DD2A7B 50%, #8134AF 100%)'
                        : s.platform === 'tiktok'
                          ? '#010101'
                          : '#134e5e'
                  const label = s.platform.charAt(0).toUpperCase() + s.platform.slice(1)
                  return (
                    <a
                      key={s.id}
                      href={s.url}
                      rel="noopener me"
                      target="_blank"
                      aria-label={label}
                      title={label}
                      className="footer-social-icon"
                      style={{ background: bg, color: '#fff' }}
                    >
                      {s.platform === 'facebook' ? (
                        <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                          <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12Z" />
                        </svg>
                      ) : s.platform === 'instagram' ? (
                        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" aria-hidden="true">
                          <rect x="3" y="3" width="18" height="18" rx="5" />
                          <circle cx="12" cy="12" r="4" />
                          <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none" />
                        </svg>
                      ) : s.platform === 'tiktok' ? (
                        <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                          <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.298-.002.595.042.88.13V9.4a6.33 6.33 0 0 0-1-.08A6.34 6.34 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1Z" fill="#25F4EE" transform="translate(-0.7,-0.5)" />
                          <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.298-.002.595.042.88.13V9.4a6.33 6.33 0 0 0-1-.08A6.34 6.34 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1Z" fill="#FE2C55" transform="translate(0.7,0.5)" />
                          <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.298-.002.595.042.88.13V9.4a6.33 6.33 0 0 0-1-.08A6.34 6.34 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1Z" fill="#FFFFFF" />
                        </svg>
                      ) : (
                        <span style={{ fontSize: 12, fontWeight: 700 }}>{label.slice(0, 2)}</span>
                      )}
                    </a>
                  )
                })}
              </div>
              {c?.isPlaceholder ? (
                <span className="placeholder-tag">Sample contact details</span>
              ) : null}
            </div>
          </div>
        </div>
        <div className="footer-accept-bar">
          <span className="footer-accept-label">We accept</span>
          <div className="footer-accept-pills" aria-label="Accepted payment methods">
            <span className="pay-badge" aria-label="Visa">
              <svg viewBox="0 0 64 22" width="46" height="16" role="img" aria-label="Visa">
                <text
                  x="32"
                  y="16.5"
                  textAnchor="middle"
                  fill="#1A1F71"
                  fontFamily="Inter, Arial, sans-serif"
                  fontWeight="900"
                  fontStyle="italic"
                  fontSize="17"
                  letterSpacing="-0.5"
                >
                  VISA
                </text>
              </svg>
            </span>
            <span className="pay-badge" aria-label="Mastercard">
              <svg viewBox="0 0 46 28" width="38" height="22" role="img" aria-label="Mastercard">
                <circle cx="17" cy="14" r="10.5" fill="#EB001B" />
                <circle cx="29" cy="14" r="10.5" fill="#F79E1B" />
                <path
                  d="M23 5.7a10.5 10.5 0 0 1 0 16.6 10.5 10.5 0 0 1 0-16.6Z"
                  fill="#FF5F00"
                />
              </svg>
            </span>
            <span className="pay-badge pay-badge--bank" aria-label="Bank Transfer">
              <svg
                viewBox="0 0 24 24"
                width="16"
                height="16"
                fill="none"
                stroke="#0c3540"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polygon points="12 2 2 7 22 7 12 2" />
                <line x1="6" y1="10" x2="6" y2="17" />
                <line x1="12" y1="10" x2="12" y2="17" />
                <line x1="18" y1="10" x2="18" y2="17" />
                <line x1="2" y1="20" x2="22" y2="20" />
              </svg>
              <span>Bank Transfer</span>
            </span>
            <span className="pay-badge pay-badge--wise" aria-label="Wise">
              <svg viewBox="0 0 68 22" width="52" height="16" role="img" aria-label="Wise">
                <path d="M5 17 9.5 10.5 6.8 6h7.8l-1.5 2.3H10l1.6 2.2L8.4 15.2H14l-.9 1.8H5Z" fill="#163300" />
                <text
                  x="40"
                  y="16.2"
                  textAnchor="middle"
                  fill="#163300"
                  fontFamily="Inter, Arial, sans-serif"
                  fontWeight="800"
                  fontSize="14.5"
                  letterSpacing="-0.3"
                >
                  wise
                </text>
              </svg>
            </span>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {name}. All rights reserved.
          </span>
          <nav aria-label="Policies">
            {policies.map((p) => (
              <Link key={p.id} href={`/policies/${p.slug}`}>
                {p.title}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  )
}
