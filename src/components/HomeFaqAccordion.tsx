'use client'

import { useState } from 'react'
import { FormattedText } from './FormattedText'
import type { Faq } from '@/payload-types'

export function HomeFaqAccordion({ faqs }: { faqs: Faq[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <div className="home-faq-stack">
      {faqs.slice(0, 6).map((faq, idx) => {
        const isOpen = openIndex === idx
        return (
          <div className={`home-faq-card${isOpen ? ' is-open' : ''}`} key={faq.id ?? idx}>
            <button
              type="button"
              className="home-faq-trigger"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
            >
              <span className="home-faq-toggle" aria-hidden="true">
                {isOpen ? '−' : '+'}
              </span>
              <span className="home-faq-q">{faq.question}</span>
            </button>
            {isOpen ? (
              <div className="home-faq-panel">
                <p style={{ whiteSpace: 'pre-line' }}>
                  <FormattedText text={faq.answer} />
                </p>
              </div>
            ) : null}
          </div>
        )
      })}
    </div>
  )
}
