'use client'

import { useActionState, useEffect, useRef, useState } from 'react'
import { subscribeToNewsletter, type NewsletterState } from '@/actions/newsletter'

const initial: NewsletterState = { status: 'idle' }

export function NewsletterForm({
  buttonLabel,
  source = 'Homepage',
  note,
  compact = false,
}: {
  buttonLabel?: string | null
  source?: string
  note?: string | null
  compact?: boolean
}) {
  const [state, action, pending] = useActionState(subscribeToNewsletter, initial)
  const [startedAt, setStartedAt] = useState('')
  const [sourcePage, setSourcePage] = useState('')
  const formRef = useRef<HTMLFormElement>(null)
  const statusRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setStartedAt(String(Date.now()))
    setSourcePage(window.location.href)
  }, [])

  useEffect(() => {
    if (state.status === 'idle') return
    statusRef.current?.focus()
    if (state.status === 'success') formRef.current?.reset()
  }, [state])

  const err = state.fieldErrors ?? {}
  const values = state.status === 'error' ? state.values : {}
  const slug = source.replace(/\W/g, '')

  return (
    <form ref={formRef} action={action} className={`newsletter-form${compact ? ' newsletter-form--compact' : ''}`} noValidate>
      <div className="newsletter-row">
        <label className="sr-only" htmlFor={`newsletter-email-${slug}`}>
          Email address
        </label>
        <input
          id={`newsletter-email-${slug}`}
          className="input"
          type="email"
          name="email"
          placeholder="Your email address"
          autoComplete="email"
          required
          defaultValue={values?.email}
          aria-invalid={Boolean(err.email)}
          aria-describedby={err.email ? `newsletter-email-error-${slug}` : undefined}
        />
        <button className="btn" type="submit" disabled={pending}>
          {pending ? 'Joining…' : buttonLabel || 'Subscribe'}
        </button>
      </div>
      <label className="check newsletter-consent" htmlFor={`newsletter-consent-${slug}`}>
        <input
          id={`newsletter-consent-${slug}`}
          type="checkbox"
          name="consent"
          required
          aria-invalid={Boolean(err.consent)}
        />
        <span>I agree to receive occasional travel emails. I can unsubscribe at any time.</span>
      </label>
      {err.email || err.consent ? (
        <p id={`newsletter-email-error-${slug}`} className="field-error">
          {err.email || err.consent}
        </p>
      ) : null}
      <div ref={statusRef} tabIndex={-1} aria-live="polite">
        {state.status === 'success' ? <p className="newsletter-status">{state.message}</p> : null}
        {state.status === 'error' ? (
          <p className="newsletter-status newsletter-status--error">{state.message}</p>
        ) : null}
      </div>
      {note ? <p className="newsletter-note">{note}</p> : null}
      <div className="hp" aria-hidden="true">
        <label htmlFor={`newsletter-website-${source.replace(/\W/g, '')}`}>Leave this field empty</label>
        <input id={`newsletter-website-${source.replace(/\W/g, '')}`} name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <input type="hidden" name="startedAt" value={startedAt} />
      <input type="hidden" name="sourcePage" value={sourcePage} />
      <input type="hidden" name="source" value={source} />
    </form>
  )
}
