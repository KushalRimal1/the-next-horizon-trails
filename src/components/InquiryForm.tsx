'use client'

import { startTransition, useActionState, useEffect, useRef, useState } from 'react'
import { submitInquiry, type InquiryState } from '@/actions/inquiry'

type Props = {
  trips: string[]
  contactEmail?: string | null
  privacyHref?: string
  defaultTrip?: string
}

const initial: InquiryState = { status: 'idle' }

export function InquiryForm({ trips, contactEmail, privacyHref, defaultTrip }: Props) {
  const [state, action, pending] = useActionState(submitInquiry, initial)
  const [trip, setTrip] = useState(defaultTrip || '')
  const [startedAt, setStartedAt] = useState('')
  const [sourcePage, setSourcePage] = useState('')
  const statusRef = useRef<HTMLDivElement>(null)
  const formRef = useRef<HTMLFormElement>(null)

  // Pre-select a trip when arriving from an "Inquire" button (?trip=…).
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get('trip')
    if (q) setTrip(q)
    const start = new URLSearchParams(window.location.search).get('start')
    if (start && /^\d{4}-\d{2}-\d{2}$/.test(start)) {
      const input = formRef.current?.elements.namedItem('startDate') as HTMLInputElement | null
      if (input) input.value = start
    }
    setStartedAt(String(Date.now()))
    setSourcePage(document.referrer || window.location.href)
  }, [])

  useEffect(() => {
    if (state.status !== 'idle') statusRef.current?.focus()
    if (state.status === 'success') {
      formRef.current?.reset()
      setTrip(defaultTrip || '')
    }
  }, [state, defaultTrip])

  const err = state.fieldErrors ?? {}
  const v = state.status === 'error' ? (state.values ?? {}) : {}
  const today = new Date().toISOString().slice(0, 10)
  const options = trip && !trips.includes(trip) ? [trip, ...trips] : trips

  const describedBy = (name: keyof typeof err, hint?: string) =>
    [err[name] ? `${name}-error` : null, hint].filter(Boolean).join(' ') || undefined

  return (
    <form
      ref={formRef}
      action={action}
      // With JavaScript, submit manually so the form keeps what the visitor typed if there is an error.
      // Without JavaScript, the `action` above still submits the form to the server.
      onSubmit={(e) => {
        e.preventDefault()
        const data = new FormData(e.currentTarget)
        startTransition(() => action(data))
      }}
      className="stack"
      noValidate
      aria-describedby="inquiry-required-note"
    >
      <div ref={statusRef} tabIndex={-1} aria-live="polite">
        {state.status === 'success' ? (
          <p className="form-status form-status--ok">{state.message}</p>
        ) : null}
        {state.status === 'error' ? (
          <p className="form-status form-status--error">
            {state.message}
            {contactEmail && !state.fieldErrors ? <> Email: {contactEmail}</> : null}
          </p>
        ) : null}
      </div>
      <p id="inquiry-required-note" className="form-note">
        Fields marked <span>*</span> are required. No payment or card details needed.
      </p>

      <div className="form-section">
        <h3 className="form-section-title">1. Your contact details</h3>
        <div className="form-grid">
          <div className="field">
            <label htmlFor="inq-name">Your name *</label>
            <input
              id="inq-name"
              name="name"
              className="input"
              autoComplete="name"
              placeholder="e.g. Sarah Mitchell"
              required
              defaultValue={v.name}
              aria-invalid={Boolean(err.name)}
              aria-describedby={describedBy('name')}
            />
            {err.name ? (
              <p id="name-error" className="field-error">
                {err.name}
              </p>
            ) : null}
          </div>
          <div className="field">
            <label htmlFor="inq-email">Email address *</label>
            <input
              id="inq-email"
              name="email"
              type="email"
              className="input"
              autoComplete="email"
              placeholder="you@example.com"
              required
              defaultValue={v.email}
              aria-invalid={Boolean(err.email)}
              aria-describedby={describedBy('email')}
            />
            {err.email ? (
              <p id="email-error" className="field-error">
                {err.email}
              </p>
            ) : null}
          </div>
          <div className="field">
            <label htmlFor="inq-country">Country of residence</label>
            <input
              id="inq-country"
              name="country"
              className="input"
              autoComplete="country-name"
              placeholder="e.g. United States, UK, Australia"
              defaultValue={v.country}
            />
          </div>
          <div className="field">
            <label htmlFor="inq-phone">Phone / WhatsApp (optional)</label>
            <input
              id="inq-phone"
              name="phone"
              type="tel"
              className="input"
              autoComplete="tel"
              placeholder="+1 / +44 / +977…"
              maxLength={50}
              defaultValue={v.phone}
            />
          </div>
        </div>
      </div>

      <div className="form-section">
        <h3 className="form-section-title">2. Trip &amp; travel dates</h3>
        <div className="form-grid">
          <div className="field full">
            <label htmlFor="inq-trip">Preferred trip</label>
            <select
              id="inq-trip"
              name="tripInterest"
              className="select"
              value={trip}
              onChange={(e) => setTrip(e.target.value)}
            >
              <option value="">Not sure yet – please suggest an itinerary</option>
              {options.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
              <option value="Custom / private trip">Custom / private trip</option>
            </select>
          </div>
          <div className="field">
            <label htmlFor="inq-start">Preferred start date</label>
            <input
              id="inq-start"
              name="startDate"
              type="date"
              min={today}
              className="input"
              defaultValue={v.startDate}
              aria-invalid={Boolean(err.startDate)}
              aria-describedby={describedBy('startDate')}
            />
            {err.startDate ? (
              <p id="startDate-error" className="field-error">
                {err.startDate}
              </p>
            ) : null}
          </div>
          <div className="field">
            <label htmlFor="inq-end">Preferred end date</label>
            <input
              id="inq-end"
              name="endDate"
              type="date"
              min={today}
              className="input"
              defaultValue={v.endDate}
              aria-invalid={Boolean(err.endDate)}
              aria-describedby={describedBy('endDate')}
            />
            {err.endDate ? (
              <p id="endDate-error" className="field-error">
                {err.endDate}
              </p>
            ) : null}
          </div>
          <div className="field">
            <label htmlFor="inq-size">Number of travelers</label>
            <input
              id="inq-size"
              name="groupSize"
              type="number"
              min={1}
              max={100}
              inputMode="numeric"
              className="input"
              defaultValue={v.groupSize || '2'}
              aria-invalid={Boolean(err.groupSize)}
              aria-describedby={describedBy('groupSize')}
            />
            {err.groupSize ? (
              <p id="groupSize-error" className="field-error">
                {err.groupSize}
              </p>
            ) : null}
          </div>
          <div className="field form-flex-cell">
            <label className="check check--pill" htmlFor="inq-flex">
              <input
                id="inq-flex"
                name="flexibleDates"
                type="checkbox"
                defaultChecked={Boolean(v.flexibleDates)}
              />
              My dates are flexible
            </label>
          </div>
          <div className="field full">
            <label htmlFor="inq-msg">Your message *</label>
            <textarea
              id="inq-msg"
              name="message"
              className="textarea"
              required
              defaultValue={v.message}
              placeholder="Tell us about your pace, lodge preference, fitness level, or any custom stops you have in mind."
              aria-invalid={Boolean(err.message)}
              aria-describedby={describedBy('message')}
            />
            {err.message ? (
              <p id="message-error" className="field-error">
                {err.message}
              </p>
            ) : null}
          </div>
          <div className="field full">
            <label className="check" htmlFor="inq-consent">
              <input
                id="inq-consent"
                name="privacyConsent"
                type="checkbox"
                required
                defaultChecked={Boolean(v.privacyConsent)}
                aria-invalid={Boolean(err.privacyConsent)}
                aria-describedby={describedBy('privacyConsent')}
              />
              <span>
                I agree that The Next Horizon may use these details to reply to my inquiry
                {privacyHref ? (
                  <>
                    {' '}
                    (see our <a href={privacyHref}>privacy policy</a>)
                  </>
                ) : null}
                . *
              </span>
            </label>
            {err.privacyConsent ? (
              <p id="privacyConsent-error" className="field-error">
                {err.privacyConsent}
              </p>
            ) : null}
          </div>
        </div>
      </div>

      {/* Spam protection: real visitors never see or fill this field. */}
      <div className="hp" aria-hidden="true">
        <label htmlFor="inq-website">Leave this field empty</label>
        <input id="inq-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <input type="hidden" name="startedAt" value={startedAt} />
      <input type="hidden" name="sourcePage" value={sourcePage} />

      <div className="form-submit-row">
        <button className="btn btn--inquiry" type="submit" disabled={pending}>
          {pending ? 'Sending your inquiry…' : 'Send My Inquiry ↗'}
        </button>
        <span className="form-reply-note">Typical reply within 12 hours · Direct local team</span>
      </div>
    </form>
  )
}
