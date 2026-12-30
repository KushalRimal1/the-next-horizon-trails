'use client'

import { useEffect, useState } from 'react'
import { FormattedText } from './FormattedText'
import { Img } from './Img'
import { formatAltitude } from '@/lib/format'
import type { Media } from '@/payload-types'

export type ItineraryDayItem = {
  id?: string | null
  day: string | number
  title: string
  description?: string | null
  activity?: string | null
  scenery?: string | null
  walkingTime?: string | null
  distance?: string | null
  overnightAltitude?: number | null
  highestPointToday?: number | null
  accommodation?: string | null
  meals?: string[] | null
  image?: Media | number | null
}

const MEALS: Record<string, string> = { breakfast: 'Breakfast', lunch: 'Lunch', dinner: 'Dinner' }

export function ItineraryView({
  days,
  kind,
  defaultMode = 'detailed',
  defaultExpanded = 'first-two',
  photoRule = 'complete-only',
}: {
  days: ItineraryDayItem[]
  kind: 'treks' | 'tours' | 'helicopter-tours'
  defaultMode?: 'detailed' | 'brief'
  defaultExpanded?: 'first-two' | 'all'
  photoRule?: 'complete-only' | 'all-available' | 'text-only'
}) {
  const [mode, setMode] = useState<'detailed' | 'brief'>(defaultMode)
  const [openDays, setOpenDays] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {}
    const subset = defaultExpanded === 'all' ? days : days.slice(0, 2)
    subset.forEach((d) => {
      initial[String(d.day)] = true
    })
    return initial
  })

  const allExpanded = days.every((d) => openDays[String(d.day)])

  const toggleAll = () => {
    if (allExpanded) {
      setOpenDays({})
    } else {
      const next: Record<string, boolean> = {}
      days.forEach((d) => {
        next[String(d.day)] = true
      })
      setOpenDays(next)
    }
  }

  const toggleDay = (dayNum: string | number) => {
    const key = String(dayNum)
    setOpenDays((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  useEffect(() => {
    const expandAll = () => {
      setMode('detailed')
      const next: Record<string, boolean> = {}
      days.forEach((d) => {
        next[String(d.day)] = true
      })
      setOpenDays(next)
    }
    window.addEventListener('tnh:expand-for-print', expandAll)
    window.addEventListener('beforeprint', expandAll)
    return () => {
      window.removeEventListener('tnh:expand-for-print', expandAll)
      window.removeEventListener('beforeprint', expandAll)
    }
  }, [days])

  const photoCount = days.filter((d) => typeof d.image === 'object' && d.image !== null).length
  const showDayPhotos = photoRule === 'text-only' ? false : photoCount > 0

  return (
    <div className="itinerary-wrapper">
      <div className="itinerary-controls">
        <div className="itinerary-mode-tabs" role="tablist" aria-label="Itinerary view mode">
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'detailed'}
            className={`itinerary-mode-btn${mode === 'detailed' ? ' is-active' : ''}`}
            onClick={() => setMode('detailed')}
          >
            Detailed Itinerary
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'brief'}
            className={`itinerary-mode-btn${mode === 'brief' ? ' is-active' : ''}`}
            onClick={() => setMode('brief')}
          >
            Brief Itinerary ({days.length} Days)
          </button>
        </div>

        {mode === 'detailed' && (
          <button type="button" className="itinerary-expand-btn" onClick={toggleAll}>
            {allExpanded ? 'Collapse All Days −' : 'Expand All Days +'}
          </button>
        )}
      </div>

      {mode === 'brief' ? (
        <ol className="itinerary-brief-list">
          {days.map((day) => (
            <li key={day.id ?? day.day} className="itinerary-brief-row">
              <span className="itinerary-brief-day">Day {day.day}</span>
              <strong className="itinerary-brief-title">{day.title}</strong>
              <span className="itinerary-brief-meta">
                {[
                  day.walkingTime,
                  day.overnightAltitude ? `Alt: ${formatAltitude(day.overnightAltitude)}` : null,
                ]
                  .filter(Boolean)
                  .join(' · ')}
              </span>
            </li>
          ))}
        </ol>
      ) : (
        <ol className="itinerary itinerary--accordion">
          {days.map((day) => {
            const isOpen = Boolean(openDays[String(day.day)])
            const img =
              showDayPhotos && typeof day.image === 'object' && day.image ? day.image : null
            const facts: { k: string; v: string }[] = []
            if (day.activity) facts.push({ k: 'Activity', v: day.activity })
            else if (day.walkingTime)
              facts.push({ k: kind === 'treks' ? 'Walk' : 'Time', v: day.walkingTime })
            if (day.scenery) facts.push({ k: 'Scenery', v: day.scenery })
            if (day.distance) facts.push({ k: 'Distance', v: day.distance })
            if (day.overnightAltitude)
              facts.push({ k: 'Elevation', v: formatAltitude(day.overnightAltitude) })
            if (day.highestPointToday)
              facts.push({ k: 'Highest point', v: formatAltitude(day.highestPointToday) })
            if (day.accommodation) facts.push({ k: 'Stay', v: day.accommodation })
            if (day.meals?.length)
              facts.push({ k: 'Meals', v: day.meals.map((m) => MEALS[m] ?? m).join(', ') })

            return (
              <li key={day.id ?? day.day} className={`day-accordion${isOpen ? ' is-open' : ''}`}>
                <button
                  type="button"
                  className="day-accordion-trigger"
                  aria-expanded={isOpen}
                  onClick={() => toggleDay(day.day)}
                >
                  <span className="day-num">
                    Day {String(day.day).padStart(2, '0')}:
                  </span>
                  <span className="day-accordion-title">{day.title}</span>
                  <span className="day-accordion-icon day-accordion-chevron" aria-hidden="true">
                    {isOpen ? '⌃' : '⌄'}
                  </span>
                </button>

                <div className={`day day-accordion-panel day-accordion-panel--stacked${isOpen ? '' : ' is-collapsed'}`}>
                  <div className="day-body">
                    {day.description ? (
                      <p style={{ whiteSpace: 'pre-line' }}>
                        <FormattedText text={day.description} />
                      </p>
                    ) : null}
                    {facts.length ? (
                      <ul className="day-facts day-facts--bar">
                        {facts.map((f) => (
                          <li key={f.k}>
                            <span>{f.k}:</span> <strong>{f.v}</strong>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                  {img ? (
                    <figure className="day-photo day-photo--wide" style={{ margin: 0 }}>
                      <Img media={img} sizes="(max-width: 720px) 100vw, 720px" />
                    </figure>
                  ) : null}
                </div>
              </li>
            )
          })}
        </ol>
      )}
    </div>
  )
}
