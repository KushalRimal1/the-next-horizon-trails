'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import {
  COMPARE_LIMIT,
  clearCompare,
  readCompare,
  readSaved,
  subscribe,
  toggleCompare,
  toggleSaved,
} from '@/lib/trips-store'

function HeartIcon({ filled }: { filled: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth="1.7"
      aria-hidden="true"
    >
      <path d="M12 20.3 4.5 13A4.7 4.7 0 0 1 12 6.7 4.7 4.7 0 0 1 19.5 13Z" strokeLinejoin="round" />
    </svg>
  )
}

function CompareIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <path d="M4 7h7M4 17h7M17 4v16M14 7l3-3 3 3M14 17l3 3 3-3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function WishlistButton({
  id,
  title,
  className = '',
}: {
  id: string
  title: string
  className?: string
}) {
  const [saved, setSaved] = useState(false)
  useEffect(() => {
    const sync = () => setSaved(readSaved().includes(id))
    sync()
    return subscribe('saved', sync)
  }, [id])

  return (
    <button
      type="button"
      className={`save-btn${saved ? ' is-saved' : ''} ${className}`.trim()}
      aria-pressed={saved}
      aria-label={saved ? `Remove ${title} from saved trips` : `Save ${title} for later`}
      title={saved ? 'Remove from saved trips' : 'Save for later'}
      onClick={(event) => {
        event.preventDefault()
        event.stopPropagation()
        setSaved(toggleSaved(id))
      }}
    >
      <HeartIcon filled={saved} />
    </button>
  )
}

export function CompareButton({ id, title }: { id: string; title: string }) {
  const [selected, setSelected] = useState(false)
  const [message, setMessage] = useState('')

  useEffect(() => {
    const sync = () => setSelected(readCompare().includes(id))
    sync()
    return subscribe('compare', sync)
  }, [id])

  useEffect(() => {
    if (!message) return
    const timer = window.setTimeout(() => setMessage(''), 2600)
    return () => window.clearTimeout(timer)
  }, [message])

  return (
    <button
      type="button"
      className={`compare-btn${selected ? ' is-selected' : ''}`}
      aria-pressed={selected}
      aria-label={selected ? `Remove ${title} from comparison` : `Add ${title} to comparison`}
      title={selected ? 'Remove from comparison' : `Compare (up to ${COMPARE_LIMIT})`}
      onClick={(event) => {
        event.preventDefault()
        event.stopPropagation()
        const result = toggleCompare(id)
        if (result.full) setMessage(`You can compare up to ${COMPARE_LIMIT} trips.`)
        setSelected(result.selected)
      }}
    >
      <CompareIcon />
      <span>{selected ? 'Comparing' : 'Compare'}</span>
      {message ? <em className="compare-hint">{message}</em> : null}
    </button>
  )
}

export function CompareTray() {
  const [items, setItems] = useState<string[]>([])

  useEffect(() => {
    const sync = () => setItems(readCompare())
    sync()
    return subscribe('compare', sync)
  }, [])

  if (!items.length) return null

  return (
    <div className="compare-tray" role="region" aria-label="Trip comparison">
      <div className="wrap compare-tray-inner">
        <span>
          <strong>{items.length}</strong> {items.length === 1 ? 'trip' : 'trips'} selected to compare
        </span>
        <div>
          <Link className="btn btn-light" href="/compare">
            Compare trips
          </Link>
          <button type="button" className="tray-clear" onClick={() => clearCompare()}>
            Clear
          </button>
        </div>
      </div>
    </div>
  )
}
