'use client'

import Link from 'next/link'
import { useEffect } from 'react'
import { Img } from './Img'
import { useSavedTrips } from './SavedTripsContext'
import { formatAltitude, formatDays, formatPrice } from '@/lib/format'

export function SavedTripsDrawer() {
  const { savedTrips, isOpen, closeDrawer, removeTrip, clearAll } = useSavedTrips()

  useEffect(() => {
    if (!isOpen) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && closeDrawer()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen, closeDrawer])

  if (!isOpen) return null

  const tripTitles = savedTrips.map((t) => t.title).join(', ')
  const inquiryLink = `/contact?trip=${encodeURIComponent(tripTitles)}#inquiry-form`

  return (
    <div className="saved-drawer-overlay" onClick={closeDrawer} role="dialog" aria-modal="true" aria-label="Saved Trips">
      <div className="saved-drawer" onClick={(e) => e.stopPropagation()}>
        <div className="saved-drawer-header">
          <div>
            <h3>Your Saved Journeys ({savedTrips.length})</h3>
            <p className="saved-drawer-sub">Compare trips or submit an inquiry for custom quotes.</p>
          </div>
          <button type="button" className="saved-drawer-close" onClick={closeDrawer} aria-label="Close saved trips">
            ✕
          </button>
        </div>

        <div className="saved-drawer-body">
          {savedTrips.length === 0 ? (
            <div className="saved-empty">
              <div className="saved-empty-icon">♡</div>
              <h4>No trips saved yet</h4>
              <p>Click the heart icon on any trip card to save it for quick reference and comparison.</p>
              <Link className="btn btn-outline" href="/find-a-trip" onClick={closeDrawer}>
                Explore Journeys
              </Link>
            </div>
          ) : (
            <div className="saved-list">
              {savedTrips.map((trip) => (
                <div key={trip.id} className="saved-item">
                  <div className="saved-item-img">
                    <Img media={trip.image} sizes="80px" />
                  </div>
                  <div className="saved-item-info">
                    <h4>
                      <Link href={trip.href} onClick={closeDrawer}>
                        {trip.title}
                      </Link>
                    </h4>
                    <div className="saved-item-meta">
                      <span>{formatDays(trip.durationDays)}</span>
                      {trip.maxAltitude ? <span>• Max {formatAltitude(trip.maxAltitude)}</span> : null}
                      <span>
                        •{' '}
                        {trip.priceFrom != null
                          ? `From ${formatPrice(trip.priceFrom, trip.currency || 'USD')}`
                          : 'On request'}
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="saved-item-remove"
                    onClick={() => removeTrip(trip.id)}
                    aria-label={`Remove ${trip.title}`}
                    title="Remove from saved trips"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {savedTrips.length > 0 ? (
          <div className="saved-drawer-footer">
            <Link className="btn btn-orange" href={inquiryLink} onClick={closeDrawer}>
              Inquire About These {savedTrips.length} {savedTrips.length === 1 ? 'Trip' : 'Trips'}&nbsp; →
            </Link>
            <button type="button" className="saved-clear-btn" onClick={clearAll}>
              Clear all saved trips
            </button>
          </div>
        ) : null}
      </div>
    </div>
  )
}

