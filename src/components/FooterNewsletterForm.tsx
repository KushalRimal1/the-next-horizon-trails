'use client'

import { useActionState, useEffect, useRef, useState } from 'react'
import { subscribeToNewsletter, type NewsletterState } from '@/actions/newsletter'

const initial: NewsletterState = { status: 'idle' }

export function FooterNewsletterForm() {
  const [state, action, pending] = useActionState(subscribeToNewsletter, initial)
  const [startedAt, setStartedAt] = useState('')
  const formRef = useRef<HTMLFormElement>(null)

  useEffect(() => {
    setStartedAt(String(Date.now()))
  }, [])

  useEffect(() => {
    if (state.status === 'success') formRef.current?.reset()
  }, [state])

  return (
    <form ref={formRef} action={action} className="footer-news-form" noValidate>
      <div className="footer-news-pill">
        <label className="sr-only" htmlFor="footer-news-name">
          Full name
        </label>
        <input
          id="footer-news-name"
          type="text"
          name="fullName"
          placeholder="Full Name*"
          autoComplete="name"
        />
        <span className="footer-news-sep" aria-hidden="true" />
        <label className="sr-only" htmlFor="footer-news-email">
          Email address
        </label>
        <input
          id="footer-news-email"
          type="email"
          name="email"
          placeholder="Email Address*"
          autoComplete="email"
          required
        />
        <button type="submit" disabled={pending}>
          {pending ? 'Joining…' : 'Subscribe'}
        </button>
      </div>
      <input type="hidden" name="consent" value="on" />
      <input type="hidden" name="website" value="" />
      <input type="hidden" name="startedAt" value={startedAt} />
      {state.status === 'success' ? (
        <p className="footer-news-status footer-news-status--ok">{state.message}</p>
      ) : null}
      {state.status === 'error' ? (
        <p className="footer-news-status footer-news-status--err">
          {state.fieldErrors?.email || state.message}
        </p>
      ) : null}
    </form>
  )
}
