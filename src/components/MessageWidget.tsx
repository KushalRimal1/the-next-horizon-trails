'use client'

import { useState, type FormEvent } from 'react'
import { submitChatMessage } from '@/actions/inquiry'

type ChatLine = { from: 'bot' | 'user'; text: string }

const QUICK_REPLIES: { label: string; answer: string }[] = [
  {
    label: 'Best season to trek?',
    answer:
      'Spring (March–May) and autumn (September–November) offer the clearest mountain views and most comfortable trail weather across Nepal.',
  },
  {
    label: 'Are permits included?',
    answer:
      'Yes! We arrange all required permits (National Park, Conservation Area, TIMS, or Restricted Area permits) before your trek begins.',
  },
  {
    label: 'Can I customize a trip?',
    answer:
      'Absolutely. Every itinerary can be adjusted for your dates, group size, pace, or added side trips in Kathmandu, Pokhara, or Chitwan.',
  },
  {
    label: 'Group discounts?',
    answer:
      'Yes - groups of 2+ travellers automatically qualify for tiered per-person pricing. Leave us a message with your group size for an exact quote.',
  },
]

export function MessageWidget({
  whatsapp,
  companyName = 'The Next Horizon Trails',
}: {
  whatsapp?: string | null
  companyName?: string | null
}) {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<ChatLine[]>([
    {
      from: 'bot',
      text: `Hi! Welcome to ${companyName}. Pick a quick question below or leave us a message and our Nepal team will reply by email.`,
    },
  ])
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [text, setText] = useState('')
  const [sending, setSending] = useState(false)
  const [status, setStatus] = useState<'idle' | 'ok' | 'err'>('idle')
  const [errorMsg, setErrorMsg] = useState('')

  const handleQuickReply = (q: { label: string; answer: string }) => {
    setMessages((prev) => [
      ...prev,
      { from: 'user', text: q.label },
      { from: 'bot', text: q.answer },
    ])
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setErrorMsg('')
    if (!name.trim() || !email.trim() || !text.trim()) {
      setStatus('err')
      setErrorMsg('Please fill in your name, email, and message.')
      return
    }
    setSending(true)
    try {
      const result = await submitChatMessage({
        name: name.trim(),
        email: email.trim(),
        message: text.trim(),
        sourcePage: typeof window !== 'undefined' ? window.location.href : 'Chat widget',
      })
      if (result.status !== 'success') {
        setStatus('err')
        setErrorMsg(result.message)
        return
      }
      setMessages((prev) => [
        ...prev,
        { from: 'user', text: text.trim() },
        { from: 'bot', text: result.message },
      ])
      setName('')
      setEmail('')
      setText('')
      setStatus('ok')
    } catch {
      setStatus('err')
      setErrorMsg('Could not send right now. Please try WhatsApp or our contact page.')
    } finally {
      setSending(false)
    }
  }

  return (
    <div className="msg-widget-root">
      {open ? (
        <div className="msg-widget-panel" role="dialog" aria-label="Leave a message">
          <div className="msg-widget-head">
            <div>
              <strong>{companyName}</strong>
              <span>Nepal trip planners · usually replies within 24h</span>
            </div>
            <button
              type="button"
              className="msg-widget-close"
              onClick={() => setOpen(false)}
              aria-label="Close message box"
            >
              ×
            </button>
          </div>

          <div className="msg-widget-body">
            <div className="msg-widget-thread">
              {messages.map((m, idx) => (
                <div key={idx} className={`msg-bubble msg-bubble--${m.from}`}>
                  {m.text}
                </div>
              ))}
            </div>

            <div className="msg-quick-chips">
              {QUICK_REPLIES.map((q) => (
                <button
                  key={q.label}
                  type="button"
                  className="msg-chip"
                  onClick={() => handleQuickReply(q)}
                >
                  {q.label}
                </button>
              ))}
            </div>

            <form className="msg-widget-form" onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder="Your name*"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
              <input
                type="email"
                placeholder="Email address*"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <textarea
                rows={2}
                placeholder="How can we help plan your trip?*"
                value={text}
                onChange={(e) => setText(e.target.value)}
                required
              />
              {status === 'err' ? <p className="msg-error">{errorMsg}</p> : null}
              <div className="msg-form-actions">
                <button type="submit" className="msg-send-btn" disabled={sending}>
                  {sending ? 'Sending…' : 'Send Message'}
                </button>
                {whatsapp ? (
                  <a
                    href={`https://wa.me/${whatsapp.replace(/\D/g, '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="msg-wa-link"
                    aria-label="Chat on WhatsApp"
                    title="Chat on WhatsApp"
                  >
                    WhatsApp
                  </a>
                ) : null}
              </div>
            </form>
          </div>
        </div>
      ) : null}

      <button
        type="button"
        className="msg-widget-tab"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
      >
        <svg
          width="17"
          height="17"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
        <span>{open ? 'Close' : 'Leave a Message'}</span>
      </button>
    </div>
  )
}
