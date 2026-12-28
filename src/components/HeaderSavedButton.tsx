'use client'

import { useSavedTrips } from './SavedTripsContext'

export function HeaderSavedButton() {
  const { count, openDrawer } = useSavedTrips()

  return (
    <button
      type="button"
      className="header-saved-btn desktop-only"
      onClick={openDrawer}
      aria-label={`Saved Trips (${count})`}
      title="View saved journeys"
    >
      <span className="saved-icon">♥</span>
      <span className="saved-text">Saved</span>
      {count > 0 && <span className="saved-badge">{count}</span>}
    </button>
  )
}

