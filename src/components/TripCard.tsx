'use client'

import Link from 'next/link'
import { useCurrency } from './CurrencyContext'
import { Img } from './Img'
import { useSavedTrips } from './SavedTripsContext'
import { DIFFICULTY, TRAVEL_STYLES, labelFor } from '@/lib/constants'
import { formatAltitude, formatDays, formatPrice } from '@/lib/format'
import type { TripSummary } from '@/lib/data'

const KIND_LABEL: Record<TripSummary['kind'], string> = {
  treks: 'Himalayan Trek',
  tours: 'Cultural Tour',
  'helicopter-tours': 'Helicopter Flight',
}

type TripCardProps = {
  trip: TripSummary
  headingLevel?: 2 | 3
  layout?: 'standard' | 'horizontal' | 'featured'
  variant?: 'default' | 'feature' | 'compact' | string
  badge?: string
}

export function TripCard({
  trip,
  headingLevel = 3,
  layout = 'standard',
  variant,
  badge,
}: TripCardProps) {
  const H = headingLevel === 2 ? 'h2' : 'h3'
  const { isSaved, toggleSave } = useSavedTrips()
  const { formatMoney } = useCurrency()
  const saved = isSaved(trip.id)

  const label = trip.kind === 'tours' ? labelFor(TRAVEL_STYLES, trip.style) : KIND_LABEL[trip.kind]
  const difficultyObj = DIFFICULTY.find((d) => d.value === trip.difficulty)
  const difficulty = difficultyObj?.label
  const cardBadge =
    badge ||
    (trip.priceFrom && trip.priceFrom > 2000
      ? 'Luxury'
      : trip.durationDays > 14
        ? 'Epic Journey'
        : undefined)

  const inquireHref = `/contact?trip=${encodeURIComponent(trip.title)}#inquiry-form`

  if (layout === 'horizontal') {
    return (
      <article className="trip-card trip-card--horizontal">
        <div className="trip-photo">
          <Img media={trip.image} sizes="(max-width: 768px) 100vw, 360px" />
          <span className="trip-label">{label}</span>
          <button
            type="button"
            className={`trip-save-btn${saved ? ' active' : ''}`}
            onClick={(e) => {
              e.preventDefault()
              toggleSave(trip)
            }}
            aria-label={saved ? `Remove ${trip.title} from saved` : `Save ${trip.title}`}
            title={saved ? 'Remove from saved trips' : 'Save this trip'}
          >
            {saved ? '♥' : '♡'}
          </button>
        </div>
        <div className="trip-content">
          <div className="trip-meta">
            <span className="trip-dest-badge">{trip.destinationName || trip.country}</span>
            <span className="trip-duration-badge">⏱ {formatDays(trip.durationDays)}</span>
          </div>
          <H className="trip-title">
            <Link href={trip.href}>{trip.title}</Link>
          </H>
          <p className="trip-desc">{trip.summary}</p>
          <ul className="trip-stats">
            {trip.maxAltitude ? (
              <li>
                <span className="stat-label">Altitude:</span>{' '}
                <b>{formatAltitude(trip.maxAltitude)}</b>
              </li>
            ) : null}
            {difficulty ? (
              <li>
                <span className="stat-label">Grade:</span>{' '}
                <b className={`grade-tag grade-${trip.difficulty}`}>{difficulty}</b>
              </li>
            ) : null}
          </ul>
          <div className="trip-foot">
            <div className="trip-price-box">
              <span className="trip-price-label">Starting from</span>
              <strong className="trip-price-val">
                {trip.priceFrom != null ? formatMoney(trip.priceFrom) : 'On Request'}
              </strong>
            </div>
            <div className="trip-card-actions">
              <Link className="btn btn-sm btn-outline" href={trip.href}>
                View Details
              </Link>
              <Link className="btn btn-sm btn-orange" href={inquireHref}>
                Inquire Now
              </Link>
            </div>
          </div>
        </div>
      </article>
    )
  }

  return (
    <article className={`trip-card trip-card--${layout}`}>
      <div className="trip-photo">
        <Img media={trip.image} sizes="(max-width: 640px) 100vw, (max-width: 960px) 50vw, 400px" />
        <span className="trip-label">{label}</span>
        {cardBadge ? <span className="trip-ribbon">{cardBadge}</span> : null}
        <button
          type="button"
          className={`trip-save-btn${saved ? ' active' : ''}`}
          onClick={(e) => {
            e.preventDefault()
            toggleSave(trip)
          }}
          aria-label={saved ? `Remove ${trip.title} from saved` : `Save ${trip.title}`}
          title={saved ? 'Remove from saved trips' : 'Save this trip'}
        >
          {saved ? '♥' : '♡'}
        </button>
      </div>

      <div className="trip-content">
        <div className="trip-meta">
          <span className="trip-dest-badge">{trip.destinationName || trip.country}</span>
          <span className="trip-duration-badge">⏱ {formatDays(trip.durationDays)}</span>
        </div>

        <H className="trip-title">
          <Link href={trip.href}>{trip.title}</Link>
        </H>

        <p className="trip-desc">{trip.summary}</p>

        {trip.kind !== 'helicopter-tours' && (trip.maxAltitude || difficulty) ? (
          <ul className="trip-stats">
            {trip.maxAltitude ? (
              <li>
                <span className="stat-label">Max Alt:</span>{' '}
                <b>{formatAltitude(trip.maxAltitude)}</b>
              </li>
            ) : null}
            {difficulty ? (
              <li>
                <span className="stat-label">Grade:</span>{' '}
                <b className={`grade-tag grade-${trip.difficulty}`}>{difficulty}</b>
              </li>
            ) : null}
          </ul>
        ) : null}

        <div className="trip-foot">
          <div className="trip-price-box">
            <span className="trip-price-label">Starting from</span>
            <strong className="trip-price-val">
              {trip.priceFrom != null ? formatMoney(trip.priceFrom) : 'Price on request'}
            </strong>
          </div>
          <div className="trip-card-actions">
            <Link className="btn btn-sm btn-outline" href={trip.href}>
              Details
            </Link>
            <Link className="btn btn-sm btn-orange" href={inquireHref}>
              Inquire
            </Link>
          </div>
        </div>
      </div>
    </article>
  )
}
