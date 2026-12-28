'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useId, useState, useRef } from 'react'
import { MAIN_NAV, INQUIRY_HREF, WHATSAPP_URL, WHATSAPP_DISPLAY, type NavItem } from './nav'
import { useSavedTrips } from './SavedTripsContext'

function Caret() {
  return (
    <svg viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path
        d="M2.5 4.5 6 8l3.5-3.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function DesktopNav({ items = MAIN_NAV }: { items?: NavItem[] }) {
  const pathname = usePathname()
  const [openMenu, setOpenMenu] = useState<string | null>(null)
  const [activeTabIndex, setActiveTabIndex] = useState(0)
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const navRef = useRef<HTMLElement | null>(null)
  const baseId = useId()

  const clearTimer = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current)
      closeTimer.current = null
    }
  }

  const open = (label: string) => {
    clearTimer()
    setOpenMenu((prev) => {
      if (prev !== label) setActiveTabIndex(0)
      return label
    })
  }

  const scheduleClose = () => {
    clearTimer()
    closeTimer.current = setTimeout(() => setOpenMenu(null), 280)
  }

  const close = () => {
    clearTimer()
    setOpenMenu(null)
  }

  useEffect(() => {
    close()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        const active = navRef.current?.querySelector<HTMLButtonElement>(
          '.nav-trigger[aria-expanded="true"]',
        )
        active?.focus()
        close()
      }
    }
    const onPointer = (event: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) close()
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onPointer)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onPointer)
      clearTimer()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <nav className="nav desktop-nav" aria-label="Main navigation" ref={navRef}>
      <ul className="nav-list">
        {items.map((item) => {
          const hasDropdown = Boolean(item.dropdown)
          const isOpen = openMenu === item.label
          const isCurrent =
            pathname === item.href ||
            (item.href !== '/' && pathname.startsWith(`${item.href}/`))
          const panelId = `${baseId}-${item.label.replace(/\s+/g, '-').toLowerCase()}`

          return (
            <li
              key={item.href}
              className={`nav-item${hasDropdown ? ' has-mega' : ''}${item.dropdown?.tabs?.length ? ' nav-item--tabbed' : ''}`}
              onMouseEnter={hasDropdown ? () => open(item.label) : undefined}
              onMouseLeave={hasDropdown ? scheduleClose : undefined}
            >
              {hasDropdown ? (
                <div
                  className={`nav-trigger-pill${isOpen ? ' is-open' : ''}${isCurrent ? ' is-current' : ''}`}
                >
                  <Link
                    href={item.href}
                    className={`nav-pill-link${isCurrent ? ' active' : ''}`}
                  >
                    {item.label}
                  </Link>
                  <button
                    type="button"
                    className={`nav-pill-caret${isOpen ? ' is-open' : ''}`}
                    aria-expanded={isOpen}
                    aria-haspopup="true"
                    aria-controls={isOpen ? panelId : undefined}
                    aria-label={`Toggle ${item.label} menu`}
                    onClick={(e) => {
                      e.stopPropagation()
                      isOpen ? close() : open(item.label)
                    }}
                  >
                    <Caret />
                  </button>
                </div>
              ) : (
                <Link
                  href={item.href}
                  className={`nav-link${isCurrent ? ' active' : ''}`}
                  aria-current={isCurrent ? 'page' : undefined}
                >
                  {item.label}
                </Link>
              )}

              {hasDropdown && isOpen && item.dropdown && item.dropdown.tabs?.length ? (
                <div
                  className="mega-panel mega-panel--tabbed"
                  id={panelId}
                  role="region"
                  aria-label={`${item.label} menu`}
                  onMouseEnter={() => open(item.label)}
                >
                  <div className="mega-tabs-sidebar" role="tablist" aria-label={`${item.label} regions`}>
                    {item.dropdown.tabs.map((tab, idx) => (
                      <Link
                        key={tab.label}
                        href={tab.href}
                        role="tab"
                        aria-selected={activeTabIndex === idx}
                        className={`mega-tab-btn${activeTabIndex === idx ? ' is-active' : ''}`}
                        onMouseEnter={() => setActiveTabIndex(idx)}
                        onFocus={() => setActiveTabIndex(idx)}
                      >
                        {tab.label}
                      </Link>
                    ))}
                  </div>
                  <div className="mega-tabs-content">
                    <ul className="mega-tabs-links">
                      {(item.dropdown.tabs[activeTabIndex] ?? item.dropdown.tabs[0]).items.map((sub) => (
                        <li key={`${sub.href}-${sub.label}`}>
                          <Link href={sub.href}>
                            {sub.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                    <div className="mega-tabs-foot">
                      <Link
                        href={
                          (item.dropdown.tabs[activeTabIndex] ?? item.dropdown.tabs[0]).href ||
                          item.href
                        }
                        className="mega-tabs-cta"
                      >
                        {item.dropdown.ctaLabel || 'Explore All Trips'}
                      </Link>
                    </div>
                  </div>
                </div>
              ) : hasDropdown && isOpen && item.dropdown ? (
                <div
                  className="mega-panel mega-panel--dropdown"
                  id={panelId}
                  role="region"
                  aria-label={`${item.label} menu`}
                  onMouseEnter={() => open(item.label)}
                >
                  <ul className="nav-dropdown-list">
                    {item.dropdown.sections.flatMap((section) =>
                      section.items.map((sub) => (
                        <li key={`${section.title}-${sub.href}-${sub.label}`}>
                          <Link href={sub.href}>
                            {sub.label}
                          </Link>
                        </li>
                      )),
                    )}
                  </ul>
                </div>
              ) : null}
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

export function MobileNav({
  items = MAIN_NAV,
  whatsappUrl = WHATSAPP_URL,
  whatsappDisplay = WHATSAPP_DISPLAY,
}: {
  items?: NavItem[]
  whatsappUrl?: string
  whatsappDisplay?: string
}) {
  const [open, setOpen] = useState(false)
  const [expandedSection, setExpandedSection] = useState<string | null>(null)
  const pathname = usePathname()
  const id = useId()
  const { count, openDrawer } = useSavedTrips()

  useEffect(() => {
    setOpen(false)
    setExpandedSection(null)
  }, [pathname])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const toggleSection = (label: string) => {
    setExpandedSection((prev) => (prev === label ? null : label))
  }

  return (
    <>
      <div className="mobile-actions">
        <button
          type="button"
          className="header-saved-btn"
          onClick={openDrawer}
          aria-label={`View saved trips (${count})`}
          title="Saved trips"
        >
          <span className="saved-icon">♥</span>
          {count > 0 && <span className="saved-badge">{count}</span>}
        </button>

        <button
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? 'Close menu' : 'Open navigation menu'}
        >
          {open ? '✕ Close' : '☰ Menu'}
        </button>
      </div>

      <div className="mobile-nav" id={id} data-open={open} hidden={!open}>
        <div className="mobile-nav-inner">
          <nav aria-label="Mobile navigation">
            <ul className="mobile-nav-list">
              <li>
                <Link href="/" className="mobile-nav-root">
                  Home
                </Link>
              </li>

              {items.map((item) => {
                const hasDropdown = Boolean(item.dropdown)
                const isExpanded = expandedSection === item.label

                if (!hasDropdown) {
                  return (
                    <li key={item.href}>
                      <Link href={item.href} className="mobile-nav-root">
                        {item.label}
                      </Link>
                    </li>
                  )
                }

                return (
                  <li key={item.href} className="mobile-accordion-item">
                    <button
                      type="button"
                      className={`mobile-accordion-header-btn${isExpanded ? ' is-expanded' : ''}`}
                      onClick={() => toggleSection(item.label)}
                      aria-expanded={isExpanded}
                      aria-label={`Toggle ${item.label} sub-items`}
                    >
                      <span className="mobile-accordion-title">{item.label}</span>
                      <span className="mobile-accordion-icon" aria-hidden="true">
                        {isExpanded ? '−' : '+'}
                      </span>
                    </button>

                    {isExpanded && item.dropdown && (
                      <div className="mobile-accordion-content">
                        <div className="mobile-subgroup mobile-subgroup--lead">
                          <Link
                            href={item.href}
                            className="mobile-sublink mobile-sublink--all"
                          >
                            <strong>Explore all {item.label}</strong>
                            <span aria-hidden="true">→</span>
                          </Link>
                        </div>
                        {(item.dropdown.tabs ?? item.dropdown.sections).map((sec) => {
                          const title = 'label' in sec ? sec.label : sec.title
                          return (
                            <div key={title} className="mobile-subgroup">
                              <span className="mobile-subgroup-title">{title}</span>
                              <ul>
                                {sec.items.map((sub) => (
                                  <li key={`${sub.href}-${sub.label}`}>
                                    <Link
                                      href={sub.href}
                                      className="mobile-sublink"
                                    >
                                      {sub.label}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )
                        })}
                      </div>
                    )}
                  </li>
                )
              })}
            </ul>

            <div className="mobile-nav-extras">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mobile-whatsapp-link"
              >
                <span>💬 WhatsApp support:</span>
                <strong>{whatsappDisplay}</strong>
              </a>

              <Link className="btn btn-orange mobile-cta-btn" href={INQUIRY_HREF}>
                Plan your tailor-made trip&nbsp; ↗
              </Link>
            </div>
          </nav>
        </div>
      </div>
    </>
  )
}
