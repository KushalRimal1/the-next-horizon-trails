'use client'

import { useActionState, useState } from 'react'
import { submitReview, type ReviewState } from '@/actions/review'

const initialState: ReviewState = { status: 'idle' }

const RATING_LABELS: Record<number, string> = {
  1: 'Needs work',
  2: 'Fair',
  3: 'Good',
  4: 'Great experience',
  5: 'Unforgettable!',
}

export function ReviewForm() {
  const [state, action, pending] = useActionState(submitReview, initialState)
  const [rating, setRating] = useState<number>(5)
  const [hoverRating, setHoverRating] = useState<number>(0)
  const [name, setName] = useState<string>(state.values?.travelerName ?? '')
  const [country, setCountry] = useState<string>(state.values?.country ?? '')
  const [trip, setTrip] = useState<string>(state.values?.tripName ?? '')
  const [text, setText] = useState<string>(state.values?.text ?? '')
  const [startedAt] = useState(() => Date.now())

  const activeRating = hoverRating || rating
  const err = state.fieldErrors ?? {}

  if (state.status === 'success') {
    return (
      <div className="review-showcase review-showcase--success" role="status">
        <div className="review-success-card">
          <div className="review-success-badge" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
          <h3>Thank you for sharing your story!</h3>
          <p>{state.message}</p>
          <p className="review-success-sub">
            Your feedback means the world to our guides, porters, and local team in Nepal.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="review-showcase">
      {/* Left Interactive Visual & Live Preview Panel */}
      <aside className="review-visual">
        <img
          src="/contact-himalaya.webp"
          alt="Sunrise over the Himalayan peaks in Nepal"
          className="review-visual-bg"
          loading="lazy"
        />
        <div className="review-visual-overlay" />

        <div className="review-visual-content">
          <div>
            <span className="review-eyebrow">Traveller Stories</span>
            <h3 className="review-visual-title">Share your Himalayan journey</h3>
            <p className="review-visual-copy">
              Every genuine story helps fellow adventurers plan safely and gives our local mountain
              guides the recognition they deserve.
            </p>

            <ul className="review-trust-list">
              <li>
                <span className="review-trust-dot" aria-hidden="true">✓</span>
                Reviewed by our Kathmandu team before publishing
              </li>
              <li>
                <span className="review-trust-dot" aria-hidden="true">✓</span>
                100% genuine guest experiences only
              </li>
              <li>
                <span className="review-trust-dot" aria-hidden="true">✓</span>
                Takes less than 60 seconds
              </li>
            </ul>
          </div>

          {/* Live Preview Card */}
          <div className="review-live-preview" aria-live="polite">
            <span className="review-live-badge">Live preview</span>
            <div className="review-live-stars" aria-label={`${activeRating} out of 5 stars`}>
              {'★'.repeat(activeRating)}
              <span className="review-live-stars-dim">{'★'.repeat(5 - activeRating)}</span>
            </div>
            <blockquote className="review-live-quote">
              “{text.trim() || 'Your review will appear right here as you type…'}”
            </blockquote>
            <div className="review-live-author">
              <strong>{name.trim() || 'Your Name'}</strong>
              <span>
                {[country.trim(), trip.trim()].filter(Boolean).join(' · ') || 'Nepal Trekker'}
              </span>
            </div>
          </div>
        </div>
      </aside>

      {/* Right Interactive Form Panel */}
      <form action={action} className="review-form-panel" noValidate>
        <input type="hidden" name="startedAt" value={startedAt} />
        <input type="hidden" name="rating" value={rating} />
        {/* Honeypot anti-spam field */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            left: '-9999px',
            width: 1,
            height: 1,
            overflow: 'hidden',
          }}
        >
          <label>
            Website
            <input type="text" name="website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>

        <div className="review-form-head">
          <h3>Leave a review</h3>
          <p>Tell future travellers about your experience with The Next Horizon Trails.</p>
        </div>

        {state.status === 'error' && state.message ? (
          <div className="review-alert" role="alert">
            {state.message}
          </div>
        ) : null}

        {/* Interactive Star Picker */}
        <div className="review-field">
          <div className="review-label-row">
            <span className="review-label">Overall rating *</span>
            <span className="review-rating-pill">{RATING_LABELS[activeRating]}</span>
          </div>
          <div
            className="review-star-picker"
            role="radiogroup"
            aria-label="Star rating"
            onMouseLeave={() => setHoverRating(0)}
          >
            {[1, 2, 3, 4, 5].map((star) => {
              const filled = star <= activeRating
              return (
                <button
                  key={star}
                  type="button"
                  role="radio"
                  aria-checked={rating === star}
                  aria-label={`${star} star${star === 1 ? '' : 's'}`}
                  className={`review-star-btn${filled ? ' is-filled' : ''}`}
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHoverRating(star)}
                >
                  ★
                </button>
              )
            })}
            <span className="review-star-score">{activeRating}.0 / 5</span>
          </div>
          {err.rating ? <p className="review-err">{err.rating}</p> : null}
        </div>

        <div className="review-row-2">
          <label className="review-field">
            <span className="review-label">Your name *</span>
            <input
              className="review-input"
              type="text"
              name="travelerName"
              required
              placeholder="e.g. Sarah Jenkins"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            {err.travelerName ? <span className="review-err">{err.travelerName}</span> : null}
          </label>

          <label className="review-field">
            <span className="review-label">Country</span>
            <input
              className="review-input"
              type="text"
              name="country"
              placeholder="e.g. United Kingdom"
              value={country}
              onChange={(e) => setCountry(e.target.value)}
            />
          </label>
        </div>

        <label className="review-field">
          <span className="review-label">Trip you travelled on</span>
          <input
            className="review-input"
            type="text"
            name="tripName"
            placeholder="e.g. Everest Base Camp Trek"
            value={trip}
            onChange={(e) => setTrip(e.target.value)}
          />
        </label>

        <label className="review-field">
          <div className="review-label-row">
            <span className="review-label">Your review *</span>
            <span className={`review-char-count${text.trim().length >= 15 ? ' is-ok' : ''}`}>
              {text.trim().length} chars {text.trim().length < 15 ? '(min 15)' : '✓'}
            </span>
          </div>
          <textarea
            className="review-textarea"
            name="text"
            required
            rows={5}
            placeholder="How were your guide, itinerary, teahouses, and overall trip?"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          {err.text ? <span className="review-err">{err.text}</span> : null}
        </label>

        <label className="review-consent-box">
          <input
            type="checkbox"
            name="consent"
            defaultChecked={state.values?.consent === 'on'}
          />
          <span>
            I confirm this is my genuine review based on my own experience and agree to it being
            published on The Next Horizon Trails website.
          </span>
        </label>
        {err.consent ? <p className="review-err" style={{ marginTop: -8 }}>{err.consent}</p> : null}

        <button type="submit" className="review-submit-btn" disabled={pending}>
          {pending ? 'Submitting your review…' : 'Submit Review'}
          {!pending ? <span aria-hidden="true">→</span> : null}
        </button>
      </form>
    </div>
  )
}
