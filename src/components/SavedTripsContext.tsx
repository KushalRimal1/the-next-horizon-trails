'use client'

import React, { createContext, useContext, useEffect, useState } from 'react'
import type { TripSummary } from '@/lib/data'

type SavedTripsContextType = {
  savedTrips: TripSummary[]
  isSaved: (id: string) => boolean
  toggleSave: (trip: TripSummary) => void
  removeTrip: (id: string) => void
  clearAll: () => void
  isOpen: boolean
  openDrawer: () => void
  closeDrawer: () => void
  count: number
}

const SavedTripsContext = createContext<SavedTripsContextType | null>(null)

const STORAGE_KEY = 'tnh_saved_trips'

export function SavedTripsProvider({ children }: { children: React.ReactNode }) {
  const [savedTrips, setSavedTrips] = useState<TripSummary[]>([])
  const [isOpen, setIsOpen] = useState(false)
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        setSavedTrips(JSON.parse(stored))
      }
    } catch {
      // ignore
    }
    setHydrated(true)
  }, [])

  useEffect(() => {
    if (!hydrated) return
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedTrips))
    } catch {
      // ignore
    }
  }, [savedTrips, hydrated])

  const isSaved = (id: string) => savedTrips.some((t) => t.id === id)

  const toggleSave = (trip: TripSummary) => {
    setSavedTrips((prev) => {
      if (prev.some((t) => t.id === trip.id)) {
        return prev.filter((t) => t.id !== trip.id)
      } else {
        return [...prev, trip]
      }
    })
  }

  const removeTrip = (id: string) => {
    setSavedTrips((prev) => prev.filter((t) => t.id !== id))
  }

  const clearAll = () => {
    setSavedTrips([])
  }

  return (
    <SavedTripsContext.Provider
      value={{
        savedTrips,
        isSaved,
        toggleSave,
        removeTrip,
        clearAll,
        isOpen,
        openDrawer: () => setIsOpen(true),
        closeDrawer: () => setIsOpen(false),
        count: savedTrips.length,
      }}
    >
      {children}
    </SavedTripsContext.Provider>
  )
}

export function useSavedTrips() {
  const ctx = useContext(SavedTripsContext)
  if (!ctx) {
    return {
      savedTrips: [],
      isSaved: () => false,
      toggleSave: () => {},
      removeTrip: () => {},
      clearAll: () => {},
      isOpen: false,
      openDrawer: () => {},
      closeDrawer: () => {},
      count: 0,
    }
  }
  return ctx
}

