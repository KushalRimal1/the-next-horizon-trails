'use client'

import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

function resolveAnimKind(pathname: string): 'home' | 'detail' | 'listing' | 'editorial' | 'contact' {
  if (pathname === '/') return 'home'
  if (/^\/(nepal-treks|tours|helicopter-tours)\/[^/]+$/.test(pathname)) return 'detail'
  if (/^\/(nepal-treks|tours|helicopter-tours|journeys|find-a-trip)/.test(pathname)) return 'listing'
  if (/^\/(contact|compare|saved)/.test(pathname)) return 'contact'
  return 'editorial'
}

export function PageMotion({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || '/'
  const kind = resolveAnimKind(pathname)

  useEffect(() => {
    const main = document.getElementById('main')
    if (!main) return

    const targets = main.querySelectorAll<HTMLElement>(
      '.section, .trip-card, .cat-card, .trip-facts-card, .book-box, .form-card, .review-card',
    )
    if (typeof IntersectionObserver === 'undefined') {
      targets.forEach((el) => el.classList.add('is-in-view'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in-view')
            observer.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' },
    )

    targets.forEach((el) => {
      el.classList.remove('is-in-view')
      observer.observe(el)
    })

    return () => observer.disconnect()
  }, [pathname, kind])

  return (
    <main id="main" data-page-anim={kind}>
      {children}
    </main>
  )
}
