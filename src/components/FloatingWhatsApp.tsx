'use client'

import { useState } from 'react'
import { WHATSAPP_URL } from './nav'

export function FloatingWhatsApp({ whatsapp }: { whatsapp?: string | null }) {
  const [showTooltip, setShowTooltip] = useState(false)
  const digits = whatsapp?.replace(/\D/g, '')
  const href = digits
    ? `https://wa.me/${digits}?text=${encodeURIComponent('Hello The Next Horizon team, I would like to inquire about trekking in Nepal.')}`
    : WHATSAPP_URL

  return (
    <div
      className="floating-whatsapp"
      onMouseEnter={() => setShowTooltip(true)}
      onMouseLeave={() => setShowTooltip(false)}
    >
      {showTooltip && (
        <div className="whatsapp-tooltip" role="tooltip">
          <strong>Need instant advice?</strong>
          <span>Chat with our Himalayan Specialist on WhatsApp</span>
        </div>
      )}
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-btn"
        aria-label="Chat with us on WhatsApp"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" width="28" height="28" aria-hidden="true">
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2ZM12.05 20.15C10.57 20.15 9.12 19.75 7.85 19L7.55 18.82L4.43 19.64L5.26 16.59L5.07 16.29C4.24 14.97 3.81 13.46 3.81 11.91C3.81 7.37 7.5 3.68 12.05 3.68C14.25 3.68 16.31 4.54 17.87 6.1C19.42 7.66 20.28 9.72 20.27 11.92C20.28 16.46 16.59 20.15 12.05 20.15ZM16.56 14.39C16.31 14.27 15.09 13.67 14.86 13.58C14.64 13.5 14.47 13.46 14.31 13.71C14.14 13.96 13.66 14.52 13.51 14.69C13.37 14.85 13.22 14.87 12.97 14.75C12.72 14.63 11.92 14.37 10.97 13.52C10.23 12.86 9.73 12.05 9.58 11.8C9.44 11.55 9.57 11.42 9.69 11.3C9.8 11.19 9.94 11.01 10.06 10.87C10.18 10.73 10.22 10.63 10.3 10.47C10.38 10.3 10.34 10.16 10.28 10.04C10.22 9.92 9.73 8.72 9.53 8.22C9.33 7.74 9.13 7.81 8.98 7.8C8.84 7.79 8.67 7.79 8.51 7.79C8.34 7.79 8.07 7.85 7.84 8.1C7.62 8.35 6.98 8.95 6.98 10.17C6.98 11.39 7.87 12.56 7.99 12.73C8.11 12.89 9.74 15.4 12.24 16.48C12.83 16.74 13.29 16.89 13.65 17C14.25 17.19 14.79 17.16 15.22 17.1C15.7 17.03 16.69 16.5 16.9 15.91C17.11 15.32 17.11 14.81 17.05 14.71C16.99 14.61 16.81 14.52 16.56 14.39Z" />
        </svg>
        <span className="whatsapp-label">WhatsApp Us</span>
      </a>
    </div>
  )
}
