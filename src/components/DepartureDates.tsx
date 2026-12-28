'use client'

import { useState } from 'react'
import Link from 'next/link'
import type { Trek } from '@/payload-types'

type Pricing = NonNullable<Trek['pricing']>
export function priceLabel(amount: number, currency = 'USD') {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(amount)
}

export function DepartureDates({ pricing, title }: { pricing?: Pricing | null; title: string }) {
  const departures = (pricing?.departures || [])
    .filter((d) => d.status !== 'cancelled')
    .sort((a, b) => a.startDate.localeCompare(b.startDate))
  const years = [...new Set(departures.map((d) => d.startDate.slice(0, 4)))]
  const [mode, setMode] = useState('group')
  const [year, setYear] = useState(years[0] || '')
  const months = [
    ...new Set(
      departures.filter((d) => d.startDate.startsWith(year)).map((d) => d.startDate.slice(5, 7)),
    ),
  ]
  const [selectedMonth, setMonth] = useState('')
  const month = months.includes(selectedMonth) ? selectedMonth : months[0]
  const shown = departures.filter((d) => d.startDate.startsWith(`${year}-${month}`))
  const currency = pricing?.currency || 'USD'
  const startingPrice =
    pricing?.priceFrom == null
      ? null
      : pricing.priceFrom * (1 - (pricing.discountPercent || 0) / 100)
  const inquiry = (date?: string) =>
    `/contact?trip=${encodeURIComponent(title)}${date ? `&start=${date.slice(0, 10)}` : ''}#inquiry-form`
  const date = (value: string) =>
    new Date(value).toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      timeZone: 'UTC',
    })
  return (
    <section id="cost-and-date" className="departure-section" aria-labelledby="departure-heading">
      <h2 id="departure-heading">Cost and Date</h2>
      <div className="departure-options" aria-label="Trip type">
        {[
          ['group', '♧ Group Joining'],
          ['private', '♙ Private Trip'],
        ].map(([value, label]) => (
          <button
            key={value}
            type="button"
            aria-pressed={mode === value}
            onClick={() => setMode(value)}
          >
            {label}
          </button>
        ))}
      </div>
      <p className="departure-note">
        {mode === 'group' ? (
          <>
            <strong>Start dates</strong> indicate your arrival, and <strong>end dates</strong>{' '}
            reflect your departure. Scheduled departures for {title} are organized for group
            joining. If the listed dates do not fit your availability, please contact us for
            alternative options.
          </>
        ) : (
          <>
            Travel on your own dates with a private trip. Tell us your preferred dates and group
            size, and our team will confirm availability and a personal quote.
          </>
        )}
      </p>
      {mode === 'private' ? (
        <Link className="btn" href={inquiry()}>
          Request a private trip →
        </Link>
      ) : departures.length ? (
        <>
          <h3>Sort By Date</h3>
          <div className="date-filter" aria-label="Departure year">
            {years.map((y) => (
              <button
                key={y}
                aria-pressed={year === y}
                onClick={() => {
                  setYear(y)
                  setMonth('')
                }}
              >
                {y}
              </button>
            ))}
          </div>
          <div className="date-filter" aria-label="Departure month">
            {months.map((m) => (
              <button key={m} aria-pressed={month === m} onClick={() => setMonth(m)}>
                {new Date(`${year}-${m}-01T12:00:00Z`)
                  .toLocaleString('en-GB', { month: 'short', timeZone: 'UTC' })
                  .toUpperCase()}
              </button>
            ))}
          </div>
          <div className="departure-list">
            {shown.map((d) => {
              const full = d.status === 'full' || d.availablePlaces === 0
              const amount = d.price ?? startingPrice
              return (
                <article key={d.id || d.startDate} className="departure-row">
                  <div>
                    <span>Start Date</span>
                    <strong>{date(d.startDate)}</strong>
                  </div>
                  <div>
                    <span>End Date</span>
                    <strong>{date(d.endDate)}</strong>
                  </div>
                  <div className={full ? 'departure-full' : 'departure-status'}>
                    {full ? 'Full' : d.status === 'guaranteed' ? '✓ Guaranteed' : '✓ Available'}
                    {d.availablePlaces != null && !full ? (
                      <small>{d.availablePlaces} places</small>
                    ) : null}
                  </div>
                  <div className="departure-price">
                    <strong>{amount == null ? 'On request' : priceLabel(amount, currency)}</strong>
                    <span>Per {pricing?.basis || 'person'}</span>
                  </div>
                  {full ? (
                    <span className="departure-full">Sold out</span>
                  ) : (
                    <Link className="departure-request" href={inquiry(d.startDate)}>
                      Request to book
                    </Link>
                  )}
                </article>
              )
            })}
          </div>
        </>
      ) : (
        <p>
          No scheduled departures are listed yet.{' '}
          <Link className="text-link" href={inquiry()}>
            Ask about your dates →
          </Link>
        </p>
      )}
      <p className="departure-disclaimer">
        Your submission is a booking request. Our team confirms availability and pricing before any
        reservation is made.
      </p>
    </section>
  )
}
