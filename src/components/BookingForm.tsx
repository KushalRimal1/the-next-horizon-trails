'use client'

import { useActionState, useMemo, useState } from 'react'
import Link from 'next/link'
import { submitBookingRequest, type BookingState } from '@/actions/booking'

type TripOption = {
  title: string
  slug: string
  price: number | null
}

const TIER_MULTIPLIER: Record<string, number> = {
  Standard: 1,
  Comfort: 1.28,
  Luxury: 1.55,
}

function rateForPax(base: number, pax: number) {
  if (pax >= 10) return Math.round(base * 0.85)
  if (pax >= 5) return Math.round(base * 0.9)
  if (pax >= 2) return Math.round(base * 0.95)
  return Math.round(base)
}

const initialState: BookingState = { status: 'idle' }

export function BookingForm({
  trips,
  defaultTrip,
  defaultTier,
  defaultDate,
  defaultPax,
  notifyEmail,
}: {
  trips: TripOption[]
  defaultTrip?: string
  defaultTier?: string
  defaultDate?: string
  defaultPax?: number
  notifyEmail: string
}) {
  const [state, action, pending] = useActionState(submitBookingRequest, initialState)

  const [tripTitle, setTripTitle] = useState(defaultTrip || trips[0]?.title || '')
  const [tier, setTier] = useState(
    defaultTier && TIER_MULTIPLIER[defaultTier] ? defaultTier : 'Standard',
  )
  const [pax, setPax] = useState(
    defaultPax && defaultPax >= 1 && defaultPax <= 25 ? defaultPax : 1,
  )
  const [paymentMethod, setPaymentMethod] = useState<'wise' | 'swift' | 'arrival'>('wise')

  const selectedTrip = useMemo(
    () => trips.find((t) => t.title === tripTitle) ?? trips.find((t) => t.slug === tripTitle),
    [trips, tripTitle],
  )

  const pricing = useMemo(() => {
    const base = selectedTrip?.price ?? 0
    if (!base) return { unit: 0, total: 0, deposit: 0, balance: 0 }
    const mult = TIER_MULTIPLIER[tier] ?? 1
    const tierBase = Math.round(base * mult)
    const unit = rateForPax(tierBase, pax)
    const total = unit * pax
    const deposit = Math.round(total * 0.2)
    return { unit, total, deposit, balance: total - deposit }
  }, [selectedTrip, tier, pax])

  if (state.status === 'success' && state.bookingRef) {
    return (
      <div className="book-confirm-card">
        <span className="book-confirm-badge">Reservation Requested</span>
        <h2>Thank you! We&apos;ve received your booking.</h2>
        <div className="book-ref-box">
          <span>Booking Reference</span>
          <strong>{state.bookingRef}</strong>
        </div>
        <p>
          A confirmation copy of your invoice and exact{' '}
          <strong>
            {state.paymentMethod === 'wise'
              ? 'Wise transfer'
              : state.paymentMethod === 'swift'
                ? 'SWIFT bank wire'
                : 'payment'}
          </strong>{' '}
          details will be sent from <strong>{notifyEmail}</strong> to{' '}
          <strong>{state.email}</strong> within 24 hours.
        </p>

        {state.totalUsd && state.totalUsd > 0 ? (
          <div className="book-confirm-totals">
            <div>
              <span>Trip</span>
              <strong>{state.tripLabel}</strong>
            </div>
            <div>
              <span>Total Price</span>
              <strong>${state.totalUsd.toLocaleString('en-US')} USD</strong>
            </div>
            <div className="is-highlight">
              <span>20% Deposit to Lock Dates</span>
              <strong>${(state.depositUsd ?? 0).toLocaleString('en-US')} USD</strong>
            </div>
            <div>
              <span>80% Balance (on arrival in Kathmandu)</span>
              <strong>${(state.balanceUsd ?? 0).toLocaleString('en-US')} USD</strong>
            </div>
          </div>
        ) : null}

        <div className="book-confirm-note">
          <strong>Important:</strong> No money has been charged yet. Your dates are held once you
          complete the 20% deposit via Wise or Bank Transfer using your reference{' '}
          <strong>{state.bookingRef}</strong>.
        </div>

        <div className="book-confirm-actions">
          <Link href="/" className="btn-primary">
            Back to Homepage
          </Link>
          <Link href="/contact" className="text-link">
            Questions? Contact us →
          </Link>
        </div>
      </div>
    )
  }

  return (
    <form action={action} className="book-grid" noValidate>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="sr-only" />
      <input type="hidden" name="totalUsd" value={pricing.total} />

      {/* Left: Form */}
      <div className="book-form-card">
        <h3>1. Trip Details</h3>
        <div className="book-field-grid">
          <label className="book-field book-field--full">
            <span>Select Trip *</span>
            <select
              name="tripTitle"
              value={tripTitle}
              onChange={(e) => setTripTitle(e.target.value)}
              required
            >
              {trips.map((t) => (
                <option key={t.slug} value={t.title}>
                  {t.title}
                  {t.price ? ` (from $${Math.round(t.price).toLocaleString('en-US')} USD)` : ''}
                </option>
              ))}
            </select>
            {state.fieldErrors?.tripTitle ? (
              <small className="book-err">{state.fieldErrors.tripTitle}</small>
            ) : null}
          </label>

          <label className="book-field">
            <span>Package Tier</span>
            <select name="tier" value={tier} onChange={(e) => setTier(e.target.value)}>
              <option value="Standard">Standard</option>
              <option value="Comfort">Comfort (+28%)</option>
              <option value="Luxury">Luxury (+55%)</option>
            </select>
          </label>

          <label className="book-field">
            <span>Number of Travellers</span>
            <input
              type="number"
              name="pax"
              min={1}
              max={25}
              value={pax}
              onChange={(e) => setPax(Math.max(1, Math.min(25, Number(e.target.value) || 1)))}
            />
          </label>

          <label className="book-field book-field--full">
            <span>Preferred Departure Date</span>
            <input type="date" name="startDate" defaultValue={defaultDate || ''} />
            {state.fieldErrors?.startDate ? (
              <small className="book-err">{state.fieldErrors.startDate}</small>
            ) : null}
          </label>
        </div>

        <h3>2. Payment Method (20% Deposit)</h3>
        <div className="pay-method-grid" role="radiogroup" aria-label="Payment method">
          <label className={`pay-method-card${paymentMethod === 'wise' ? ' is-selected' : ''}`}>
            <input
              type="radio"
              name="paymentMethod"
              value="wise"
              checked={paymentMethod === 'wise'}
              onChange={() => setPaymentMethod('wise')}
            />
            <div>
              <strong>Wise Transfer (Recommended)</strong>
              <small>Fast, lowest international transfer fees in USD, EUR, GBP, AUD.</small>
            </div>
          </label>

          <label className={`pay-method-card${paymentMethod === 'swift' ? ' is-selected' : ''}`}>
            <input
              type="radio"
              name="paymentMethod"
              value="swift"
              checked={paymentMethod === 'swift'}
              onChange={() => setPaymentMethod('swift')}
            />
            <div>
              <strong>SWIFT / International Bank Wire</strong>
              <small>Direct wire to our company bank account in Kathmandu, Nepal.</small>
            </div>
          </label>

          <label className={`pay-method-card${paymentMethod === 'arrival' ? ' is-selected' : ''}`}>
            <input
              type="radio"
              name="paymentMethod"
              value="arrival"
              checked={paymentMethod === 'arrival'}
              onChange={() => setPaymentMethod('arrival')}
            />
            <div>
              <strong>Hold Dates &amp; Send Invoice First</strong>
              <small>We&apos;ll email your invoice &amp; transfer details. Remaining 80% paid on arrival.</small>
            </div>
          </label>
        </div>

        <h3>3. Lead Traveller Information</h3>
        <div className="book-field-grid">
          <label className="book-field">
            <span>Full Name *</span>
            <input type="text" name="name" required placeholder="e.g. Sarah Mitchell" />
            {state.fieldErrors?.name ? (
              <small className="book-err">{state.fieldErrors.name}</small>
            ) : null}
          </label>

          <label className="book-field">
            <span>Email Address *</span>
            <input type="email" name="email" required placeholder="you@example.com" />
            {state.fieldErrors?.email ? (
              <small className="book-err">{state.fieldErrors.email}</small>
            ) : null}
          </label>

          <label className="book-field">
            <span>WhatsApp / Phone</span>
            <input type="tel" name="phone" placeholder="+1 / +44 / +977..." />
          </label>

          <label className="book-field">
            <span>Country</span>
            <input type="text" name="country" placeholder="e.g. United States, UK, Australia" />
          </label>

          <label className="book-field book-field--full">
            <span>Special Requests (optional)</span>
            <textarea
              name="notes"
              rows={3}
              placeholder="Dietary needs, extra Kathmandu nights, flight preferences, etc."
            />
          </label>
        </div>

        <label className="book-consent">
          <input type="checkbox" name="consent" required />
          <span>
            I understand that no payment is taken right now. Submitting requests a reservation
            invoice for a 20% deposit (with free date changes up to 30 days prior to departure).
          </span>
        </label>
        {state.fieldErrors?.consent ? (
          <small className="book-err">{state.fieldErrors.consent}</small>
        ) : null}

        {state.status === 'error' && state.message ? (
          <p className="book-form-error" role="alert">
            {state.message}
          </p>
        ) : null}

        <button type="submit" className="btn-primary book-submit-btn" disabled={pending}>
          {pending ? 'Submitting Reservation…' : 'Confirm Reservation Request →'}
        </button>
      </div>

      {/* Right: Live Price & Deposit Summary */}
      <aside className="book-summary-card" aria-label="Booking summary">
        <span className="section-kicker">Reservation Summary</span>
        <h3>{selectedTrip?.title || 'Select a Trip'}</h3>
        <div className="book-summary-rows">
          <div>
            <span>Tier</span>
            <strong>{tier}</strong>
          </div>
          <div>
            <span>Travellers</span>
            <strong>
              {pax} {pax === 1 ? 'person' : 'people'}
            </strong>
          </div>
          {pricing.unit > 0 ? (
            <>
              <div>
                <span>Rate per person</span>
                <strong>${pricing.unit.toLocaleString('en-US')} USD</strong>
              </div>
              <div className="book-summary-divider" />
              <div>
                <span>Total Trip Price</span>
                <strong>${pricing.total.toLocaleString('en-US')} USD</strong>
              </div>
              <div className="book-summary-deposit">
                <span>20% Deposit (via Wise / Wire)</span>
                <strong>${pricing.deposit.toLocaleString('en-US')} USD</strong>
              </div>
              <div>
                <span>80% Balance (on arrival)</span>
                <strong>${pricing.balance.toLocaleString('en-US')} USD</strong>
              </div>
            </>
          ) : (
            <p className="muted">Price confirmed on your custom invoice.</p>
          )}
        </div>

        <ul className="book-trust-list">
          <li>No payment charged on this page</li>
          <li>Exact Wise / SWIFT invoice emailed within 24 hours</li>
          <li>Free date changes up to 30 days before departure</li>
          <li>Pay the remaining 80% on arrival in Kathmandu</li>
        </ul>
      </aside>
    </form>
  )
}
