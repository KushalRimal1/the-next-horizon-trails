'use client'

import Link from 'next/link'
import { WHATSAPP_URL } from './nav'
import { formatPrice } from '@/lib/format'

export function StickyMobileBar({
  title,
  price,
  currency = 'USD',
  inquireHref,
}: {
  title: string
  price?: number | null
  currency?: string
  inquireHref: string
}) {
  const waUrl = `${WHATSAPP_URL}&text=${encodeURIComponent(`Hello, I'd like to ask about "${title}".`)}`

  return (
    <div className="sticky-mobile-bar" role="region" aria-label="Quick booking bar">
      <div className="sticky-bar-info">
        <span className="sticky-bar-label">Starting from</span>
        <strong className="sticky-bar-price">
          {price != null ? formatPrice(price, currency) : 'On request'}
        </strong>
      </div>
      <div className="sticky-bar-actions">
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-sm btn-outline sticky-wa-btn"
          aria-label="WhatsApp Us"
        >
          💬 WhatsApp
        </a>
        <Link href={inquireHref} className="btn btn-sm btn-orange">
          Inquire Now&nbsp; ↗
        </Link>
      </div>
    </div>
  )
}

