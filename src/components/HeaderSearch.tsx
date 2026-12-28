'use client'

import { useRouter } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'

export function HeaderSearch() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const inputRef = useRef<HTMLInputElement | null>(null)
  const router = useRouter()

  useEffect(() => {
    if (open) inputRef.current?.focus()
  }, [open])

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const trimmed = query.trim()
    setOpen(false)
    router.push(trimmed ? `/find-a-trip?q=${encodeURIComponent(trimmed)}` : '/find-a-trip')
  }

  return (
    <div className="header-search-wrap">
      <button
        type="button"
        className="header-search-btn"
        aria-label={open ? 'Close trip search' : 'Search treks & tours'}
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        title="Search treks & tours"
      >
        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" width="17" height="17" aria-hidden="true">
          <circle cx="9" cy="9" r="6" />
          <path d="M13.5 13.5 18 18" strokeLinecap="round" />
        </svg>
      </button>

      {open && (
        <form className="header-search-popover" onSubmit={submit} role="search">
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Everest, Manaslu, Heli..."
            aria-label="Search trips"
          />
          <button type="submit" className="btn btn-orange btn-sm">
            Go
          </button>
        </form>
      )}
    </div>
  )
}
