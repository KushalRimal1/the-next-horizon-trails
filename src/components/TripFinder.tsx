'use client'

import { useRouter } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { DIFFICULTY, TRAVEL_STYLES, TRIP_LENGTHS } from '@/lib/constants'

type Option = { value: string; label: string; group?: string }

/** Homepage finder: region, travel style, duration and difficulty. */
export function TripFinder({
  destinations,
}: {
  destinations: Option[]
  categories?: Option[]
}) {
  const router = useRouter()
  const [destination, setDestination] = useState('')
  const [style, setStyle] = useState('')
  const [length, setLength] = useState('')
  const [difficulty, setDifficulty] = useState('')
  const [openField, setOpenField] = useState<string | null>(null)
  const formRef = useRef<HTMLFormElement | null>(null)

  useEffect(() => {
    const onPointerDown = (e: PointerEvent) => {
      if (formRef.current && !formRef.current.contains(e.target as Node)) {
        setOpenField(null)
      }
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenField(null)
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setOpenField(null)
    const q = new URLSearchParams()
    if (destination) q.set('destination', destination)
    if (style) q.set('style', style)
    if (length) q.set('length', length)
    if (difficulty) q.set('difficulty', difficulty)
    router.push(`/find-a-trip${q.size ? `?${q}` : ''}`)
  }

  const fields = [
    {
      id: 'finder-dest',
      label: 'Region',
      all: 'All regions',
      value: destination,
      onChange: setDestination,
      options: destinations,
    },
    {
      id: 'finder-style',
      label: 'Travel style',
      all: 'All styles',
      value: style,
      onChange: setStyle,
      options: TRAVEL_STYLES,
    },
    {
      id: 'finder-length',
      label: 'Duration',
      all: 'Any length',
      value: length,
      onChange: setLength,
      options: TRIP_LENGTHS,
    },
    {
      id: 'finder-difficulty',
      label: 'Activity level',
      all: 'All levels',
      value: difficulty,
      onChange: setDifficulty,
      options: DIFFICULTY,
    },
  ]

  return (
    <form
      ref={formRef}
      className="finder-v3"
      action="/find-a-trip"
      aria-label="Find a trip"
      onSubmit={handleSubmit}
    >
      <div className="finder-v3-fields">
        {fields.map((field) => {
          const isOpen = openField === field.id
          const activeLabel =
            field.options.find((o) => o.value === field.value)?.label || field.all

          return (
            <div
              key={field.id}
              className={`finder-v3-field${isOpen ? ' is-open' : ''}${field.value ? ' has-value' : ''}`}
            >
              <button
                type="button"
                id={field.id}
                className="finder-v3-trigger"
                aria-haspopup="listbox"
                aria-expanded={isOpen}
                onClick={() => setOpenField(isOpen ? null : field.id)}
              >
                <span className="finder-v3-label">{field.label}</span>
                <span className="finder-v3-value">
                  <span className="finder-v3-value-text">{activeLabel}</span>
                  <svg
                    className="finder-v3-caret"
                    viewBox="0 0 16 16"
                    width="14"
                    height="14"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M4 6l4 4 4-4"
                      stroke="currentColor"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </button>

              {isOpen && (
                <ul
                  className="finder-v3-menu"
                  role="listbox"
                  aria-label={field.label}
                >
                  <li role="option" aria-selected={field.value === ''}>
                    <button
                      type="button"
                      className={`finder-v3-option${field.value === '' ? ' is-selected' : ''}`}
                      onClick={() => {
                        field.onChange('')
                        setOpenField(null)
                      }}
                    >
                      <span>{field.all}</span>
                      {field.value === '' && <span className="finder-v3-check" aria-hidden="true">✓</span>}
                    </button>
                  </li>
                  {field.options.map((option) => {
                    const selected = field.value === option.value
                    return (
                      <li key={option.value} role="option" aria-selected={selected}>
                        <button
                          type="button"
                          className={`finder-v3-option${selected ? ' is-selected' : ''}`}
                          onClick={() => {
                            field.onChange(option.value)
                            setOpenField(null)
                          }}
                        >
                          <span>{option.label}</span>
                          {selected && <span className="finder-v3-check" aria-hidden="true">✓</span>}
                        </button>
                      </li>
                    )
                  })}
                </ul>
              )}
            </div>
          )
        })}

        <button type="submit" className="btn btn-orange finder-v3-submit">
          <svg
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            width="17"
            height="17"
            aria-hidden="true"
          >
            <circle cx="9" cy="9" r="6" />
            <path d="M13.5 13.5 18 18" strokeLinecap="round" />
          </svg>
          Search trips
        </button>
      </div>
    </form>
  )
}
