'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { Img } from './Img'
import { DIFFICULTY, TRAVEL_STYLES, labelFor } from '@/lib/constants'
import { formatAltitude, formatDays, formatPrice } from '@/lib/format'
import {
  COMPARE_LIMIT,
  clearCompare,
  readCompare,
  subscribe,
  toggleCompare,
} from '@/lib/trips-store'
import type { TripSummary } from '@/lib/data'

export function CompareBoard({ trips }: { trips: TripSummary[] }) {
  const [ids, setIds] = useState<string[]>([])
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const sync = () => {
      setIds(readCompare())
      setReady(true)
    }
    sync()
    return subscribe('compare', sync)
  }, [])

  const selected = ids
    .map((id) => trips.find((trip) => trip.id === id))
    .filter((trip): trip is TripSummary => Boolean(trip))

  if (!ready) return <p className="muted">Loading your comparison…</p>

  if (!selected.length) {
    return (
      <div className="empty-state">
        <h2>Nothing to compare yet.</h2>
        <p>
          Use the “Compare” button on any trip card. You can compare up to {COMPARE_LIMIT} journeys
          side by side.
        </p>
        <div className="empty-actions">
          <Link className="btn" href="/find-a-trip">
            Find journeys
          </Link>
          <Link className="btn btn-outline" href="/journeys">
            Browse by style
          </Link>
        </div>
      </div>
    )
  }

  const row = (label: string, render: (trip: TripSummary) => React.ReactNode) => (
    <tr>
      <th scope="row">{label}</th>
      {selected.map((trip) => (
        <td key={trip.id}>{render(trip)}</td>
      ))}
    </tr>
  )

  return (
    <div className="compare-board">
      <div className="compare-toolbar">
        <p>
          Comparing <strong>{selected.length}</strong> of {COMPARE_LIMIT} journeys.
        </p>
        <div>
          <Link className="text-link" href="/find-a-trip">
            Add another <span aria-hidden="true">→</span>
          </Link>
          <button type="button" className="text-link" onClick={() => clearCompare()}>
            Clear comparison
          </button>
        </div>
      </div>

      <div className="compare-scroll">
        <table className="compare-table">
          <caption className="sr-only">Side-by-side comparison of selected journeys</caption>
          <thead>
            <tr>
              <th scope="col">Journey</th>
              {selected.map((trip) => (
                <th scope="col" key={trip.id}>
                  <article className="compare-card">
                    <div className="compare-photo">
                      <Img media={trip.image} sizes="260px" showPlaceholderBadge={false} />
                    </div>
                    <span>{trip.destinationName || trip.location}</span>
                    <h2>
                      <Link href={trip.href}>{trip.title}</Link>
                    </h2>
                    <button
                      type="button"
                      className="compare-remove"
                      onClick={() => toggleCompare(trip.id)}
                    >
                      Remove
                    </button>
                  </article>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {row('Price from', (trip) =>
              trip.priceFrom != null ? (
                <strong>{formatPrice(trip.priceFrom, trip.currency || 'USD')}</strong>
              ) : (
                <span className="muted">On request</span>
              ),
            )}
            {row('Duration', (trip) => formatDays(trip.durationDays))}
            {row('Difficulty', (trip) =>
              trip.difficulty ? (
                labelFor(DIFFICULTY, trip.difficulty)
              ) : (
                <span className="muted">Not graded</span>
              ),
            )}
            {row('Maximum altitude', (trip) =>
              trip.maxAltitude ? formatAltitude(trip.maxAltitude) : <span className="muted">—</span>,
            )}
            {row('Region', (trip) => trip.region || trip.destinationName || 'Nepal')}
            {row('Style', (trip) => labelFor(TRAVEL_STYLES, trip.style) || trip.style)}
            {row('Categories', (trip) =>
              trip.categoryNames.length ? trip.categoryNames.join(', ') : '—',
            )}
            {row('Summary', (trip) => <p className="compare-summary">{trip.summary}</p>)}
            {row('', (trip) => (
              <div className="compare-actions">
                <Link className="btn" href={trip.href}>
                  View details
                </Link>
                <Link
                  className="btn btn-outline"
                  href={`/contact?trip=${encodeURIComponent(trip.title)}#inquiry-form`}
                >
                  Enquire
                </Link>
              </div>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
