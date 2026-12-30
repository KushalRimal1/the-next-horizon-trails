import Link from 'next/link'
import { CurrencySelector } from './CurrencyContext'
import { DesktopNav, MobileNav } from './HeaderNav'
import { HeaderSavedButton } from './HeaderSavedButton'
import { HeaderSearch } from './HeaderSearch'
import { TextLogo } from './TextLogo'
import { INQUIRY_HREF, MAIN_NAV, WHATSAPP_URL, WHATSAPP_DISPLAY, type NavItem } from './nav'
import { getTripDurationsByHref } from '@/lib/data'
import type { Homepage, SiteSetting } from '@/payload-types'

function syncNavLabel(label: string, href: string, durations: Record<string, number>): string {
  const days = durations[href]
  if (!days || !/[—-]\s*\d+\s*Days?$/i.test(label)) return label
  return label.replace(/[—-]\s*\d+\s*Days?$/i, `- ${days} ${days === 1 ? 'Day' : 'Days'}`)
}

function resolveNavItems(settings: SiteSetting, durations: Record<string, number>): NavItem[] {
  const base = settings.headerNavigation?.length
    ? settings.headerNavigation.map((item) => {
        const sections = (item.sections ?? [])
          .filter((s) => s.title && s.items?.length)
          .map((s) => ({
            title: s.title,
            items: (s.items ?? []).map((sub) => ({
              label: sub.label,
              href: sub.href,
              description: sub.description || undefined,
            })),
          }))
        const tabs = (item.tabs ?? [])
          .filter((t) => t.label && t.items?.length)
          .map((t) => ({
            label: t.label,
            href: t.href,
            items: (t.items ?? []).map((sub) => ({
              label: sub.label,
              href: sub.href,
            })),
          }))
        return {
          label: item.label,
          href: item.href,
          dropdown:
            sections.length > 0 || tabs.length > 0
              ? {
                  tagline: item.tagline || undefined,
                  ctaLabel: item.ctaLabel || undefined,
                  sections,
                  tabs: tabs.length > 0 ? tabs : undefined,
                }
              : undefined,
        }
      })
    : MAIN_NAV

  const trekkingFallback = MAIN_NAV.find((n) => n.href === '/nepal-treks' || n.label === 'Trekking')

  return base.map((item) => {
    const isTrekking = item.href === '/nepal-treks' || item.label.toLowerCase() === 'trekking'
    if (isTrekking && trekkingFallback?.dropdown?.tabs?.length) {
      return {
        ...item,
        dropdown: {
          ...trekkingFallback.dropdown,
          sections: trekkingFallback.dropdown.sections.map((s) => ({
            ...s,
            items: s.items.map((sub) => ({
              ...sub,
              label: syncNavLabel(sub.label, sub.href, durations),
            })),
          })),
          tabs: trekkingFallback.dropdown.tabs.map((t) => ({
            ...t,
            items: t.items.map((sub) => ({
              ...sub,
              label: syncNavLabel(sub.label, sub.href, durations),
            })),
          })),
        },
      }
    }
    if (!item.dropdown) return item
    return {
      ...item,
      dropdown: {
        ...item.dropdown,
        sections: item.dropdown.sections.map((s) => ({
          ...s,
          items: s.items.map((sub) => ({
            ...sub,
            label: syncNavLabel(sub.label, sub.href, durations),
          })),
        })),
        tabs: item.dropdown.tabs?.map((t) => ({
          ...t,
          items: t.items.map((sub) => ({
            ...sub,
            label: syncNavLabel(sub.label, sub.href, durations),
          })),
        })),
      },
    }
  })
}

export async function Header({
  settings,
  topline,
}: {
  settings: SiteSetting
  topline?: Homepage['topline']
}) {
  const tripDurations = await getTripDurationsByHref()
  const name = settings.companyName || 'The Next Horizon Trails'
  const phone = settings.contact?.phone || '+977 1 4700000'
  const waDigits = settings.contact?.whatsapp?.replace(/\D/g, '')
  const waHref = waDigits
    ? `https://wa.me/${waDigits}?text=${encodeURIComponent('Hello The Next Horizon Trails team, I would like to inquire about trekking in Nepal.')}`
    : WHATSAPP_URL
  const waDisplay = waDigits ? `+${waDigits}` : WHATSAPP_DISPLAY
  const navItems = resolveNavItems(settings, tripDurations)

  const showNotice = topline?.enabled !== false
  const noticeText = topline?.text || 'Check Our Risk-Free Booking Policy'
  const noticeBtn = topline?.linkLabel || 'View Details »'
  const noticeHref = topline?.linkHref || '/about/risk-free-booking'

  return (
    <header className="header header--two-row">
      {showNotice && (
        <div className="header-notice">
          <div className="wrap header-notice-inner">
            <span className="header-notice-bell" aria-hidden="true">
              🔔
            </span>
            <span className="header-notice-text">{noticeText}</span>
            <Link href={noticeHref} className="header-notice-btn">
              {noticeBtn}
            </Link>
          </div>
        </div>
      )}

      <div className="header-top">
        <div className="wrap header-top-inner">
          <Link className="brand" href="/" aria-label={`${name} – home`}>
            <TextLogo
              name={name}
              sub={settings.logoSubline || 'Nepal Treks, Tours & Expeditions'}
              logo={settings.logo}
            />
          </Link>

          <div className="header-top-right">
            <div className="header-top-tools">
              <CurrencySelector />
              <HeaderSavedButton />
              <div className="header-mobile-controls">
                <HeaderSearch />
                <MobileNav items={navItems} whatsappUrl={waHref} whatsappDisplay={waDisplay} />
              </div>
            </div>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="header-contact-callout"
            >
              <span className="header-contact-icon" aria-hidden="true">
                ✆
              </span>
              <span className="header-contact-text">
                <small className="header-contact-country">Nepal · 24/7 Support</small>
                <strong>{waDisplay}</strong>
                <small>Direct Call or WhatsApp 24/7</small>
              </span>
            </a>
          </div>
        </div>
      </div>

      <div className="header-nav-bar">
        <div className="wrap headrow">
          <DesktopNav items={navItems} />

          <div className="headrow-actions headrow-actions--search">
            <HeaderSearch />
          </div>
        </div>
      </div>
    </header>
  )
}
