'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { TripCard } from './TripCard'
import { clearSaved, readSaved, subscribe } from '@/lib/trips-store'
import type { TripSummary } from '@/lib/data'

export function SavedTrips({ trips }: { trips: TripSummary[] }) {
  const [ids, setIds] = useState<string[]>([])
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const sync = () => {
      setIds(readSaved())
      setReady(true)
    }
    sync()
    return subscribe('saved', sync)
  }, [])

  const saved = ids
    .map((id) => trips.find((trip) => trip.id === id))
    .filter((trip): trip is TripSummary => Boolean(trip))

  if (!ready) {
    return <p className="muted">Loading your saved journeys…</p>
  }

  if (!saved.length) {
    return (
      <div className="empty-state">
        <h2>No saved journeys yet.</h2>
        <p>
          Tap the heart on any trip to keep it here. Saved trips stay on this device until you remove
          them.
        </p>
        <div className="empty-actions">
          <Link className="btn" href="/journeys">
            Browse journeys
          </Link>
          <Link className="btn btn-outline" href="/find-a-trip">
            Use the trip finder
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="saved-layout">
      <div className="saved-toolbar">
        <p>
          <strong>{saved.length}</strong> saved {saved.length === 1 ? 'journey' : 'journeys'} on this
          device.
        </p>
        <button type="button" className="text-link" onClick={() => clearSaved()}>
          Clear saved trips
        </button>
      </div>
      <div className="trip-grid">
        {saved.map((trip) => (
          <TripCard key={trip.id} trip={trip} />
        ))}
      </div>
      <div className="saved-help">
        <p>
          Ready to talk? Send the shortlist to a trip planner and we will check dates, availability
          and the details that matter.
        </p>
        <Link className="btn" href="/contact#inquiry-form">
          Ask about these trips <span aria-hidden="true">→</span>
        </Link>
      </div>
    </div>
  )
}
