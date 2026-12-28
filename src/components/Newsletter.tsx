'use client'

import { useState } from 'react'

export function Newsletter() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
      setStatus('error')
      setErrorMessage('Please enter a valid email address.')
      return
    }

    setStatus('loading')
    // Simulate brief network submission
    await new Promise((resolve) => setTimeout(resolve, 600))
    setStatus('success')
    setEmail('')
  }

  return (
    <div className="newsletter-card">
      <div className="newsletter-content">
        <span className="newsletter-kicker">The Himalayan Journal</span>
        <h3>Get Expert Trekking Insights & Seasonal Offers</h3>
        <p>
          Receive our quarterly trail updates, gear guides, high-altitude preparation advice, and early-access group departure notices. No spam, ever.
        </p>

        {status === 'success' ? (
          <div className="newsletter-success">
            <strong>✓ Welcome to The Next Horizon community!</strong>
            <p>We’ve sent your complimentary Nepal Trekking & Route Planning Guide to your inbox.</p>
          </div>
        ) : (
          <form className="newsletter-form" onSubmit={handleSubmit}>
            <div className="newsletter-input-wrap">
              <input
                type="email"
                className="input newsletter-input"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  if (status === 'error') setStatus('idle')
                }}
                disabled={status === 'loading'}
                aria-label="Email address for newsletter"
                required
              />
              <button
                type="submit"
                className="btn btn-orange newsletter-btn"
                disabled={status === 'loading'}
              >
                {status === 'loading' ? 'Joining…' : 'Subscribe Free'}
              </button>
            </div>
            {status === 'error' && <p className="newsletter-error">{errorMessage}</p>}
            <span className="newsletter-disclaimer">
              🔒 We respect your privacy. Unsubscribe at any time with one click.
            </span>
          </form>
        )}
      </div>
    </div>
  )
}

