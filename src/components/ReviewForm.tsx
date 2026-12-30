'use client'

import { useActionState, useState } from 'react'
import { submitReview, type ReviewState } from '@/actions/review'

const initialState: ReviewState = { status: 'idle' }

export function ReviewForm() {
  const [state, action, pending] = useActionState(submitReview, initialState)
  const [rating, setRating] = useState<number>(5)
  const [hoverRating, setHoverRating] = useState<number>(0)
  const [startedAt] = useState(() => Date.now())

  if (state.status === 'success') {
    return (
      <div
        className="info-box"
        role="status"
        style={{
          padding: 28,
          borderColor: 'rgba(16, 46, 40, 0.2)',
          background: '#f3f8f6',
        }}
      >
        <h3 style={{ marginBottom: 8 }}>Thank you for your review!</h3>
        <p style={{ margin: 0, lineHeight: 1.65 }}>{state.message}</p>
      </div>
    )
  }

  const activeRating = hoverRating || rating
  const err = state.fieldErrors ?? {}

  return (
    <form action={action} className="inquiry-form" noValidate style={{ display: 'grid', gap: 18 }}>
      <input type="hidden" name="startedAt" value={startedAt} />
      <input type="hidden" name="rating" value={rating} />
      {/* Honeypot anti-spam field */}
      <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, overflow: 'hidden' }}>
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {state.status === 'error' && state.message ? (
        <div
          role="alert"
          style={{
            padding: '12px 16px',
            borderRadius: 10,
            background: '#fef2f2',
            border: '1px solid #fecaca',
            color: '#991b1b',
            fontSize: 14,
          }}
        >
          {state.message}
        </div>
      ) : null}

      <div className="field">
        <span style={{ fontWeight: 600, fontSize: 14, display: 'block', marginBottom: 8 }}>
          Your rating *
        </span>
        <div
          role="radiogroup"
          aria-label="Star rating"
          style={{ display: 'flex', alignItems: 'center', gap: 6 }}
          onMouseLeave={() => setHoverRating(0)}
        >
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              role="radio"
              aria-checked={rating === star}
              aria-label={`${star} star${star === 1 ? '' : 's'}`}
              onClick={() => setRating(star)}
              onMouseEnter={() => setHoverRating(star)}
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: '2px 4px',
                fontSize: 30,
                lineHeight: 1,
                color: star <= activeRating ? '#e6a817' : '#cbd5e1',
                transition: 'transform 0.1s ease, color 0.12s ease',
              }}
            >
              ★
            </button>
          ))}
          <span style={{ marginLeft: 8, fontSize: 14, color: '#475569' }}>
            {activeRating} / 5
          </span>
        </div>
        {err.rating ? <p style={{ color: '#b91c1c', fontSize: 13, marginTop: 4 }}>{err.rating}</p> : null}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16 }}>
        <label className="field">
          <span>Your name *</span>
          <input
            type="text"
            name="travelerName"
            required
            placeholder="e.g. Sarah Jenkins"
            defaultValue={state.values?.travelerName}
          />
          {err.travelerName ? <small style={{ color: '#b91c1c' }}>{err.travelerName}</small> : null}
        </label>

        <label className="field">
          <span>Country</span>
          <input
            type="text"
            name="country"
            placeholder="e.g. United Kingdom"
            defaultValue={state.values?.country}
          />
        </label>
      </div>

      <label className="field">
        <span>Trip you travelled on</span>
        <input
          type="text"
          name="tripName"
          placeholder="e.g. Everest Base Camp Trek"
          defaultValue={state.values?.tripName}
        />
      </label>

      <label className="field">
        <span>Your review *</span>
        <textarea
          name="text"
          required
          rows={5}
          placeholder="Tell future travellers about your guide, the itinerary, accommodations, and highlights..."
          defaultValue={state.values?.text}
        />
        {err.text ? <small style={{ color: '#b91c1c' }}>{err.text}</small> : null}
      </label>

      <label style={{ display: 'flex', alignItems: 'flex-start', gap: 10, fontSize: 14, lineHeight: 1.5, cursor: 'pointer' }}>
        <input
          type="checkbox"
          name="consent"
          defaultChecked={state.values?.consent === 'on'}
          style={{ marginTop: 4 }}
        />
        <span>
          I confirm this is my genuine review based on my own experience and agree to it being
          published on The Next Horizon Trails website.
        </span>
      </label>
      {err.consent ? <small style={{ color: '#b91c1c', marginTop: -10 }}>{err.consent}</small> : null}

      <div>
        <button type="submit" className="btn-primary" disabled={pending}>
          {pending ? 'Submitting…' : 'Submit Review'}
        </button>
      </div>
    </form>
  )
}
