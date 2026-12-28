'use client'

import Link from 'next/link'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { useEffect, useMemo, useState } from 'react'
import { TripCard } from './TripCard'
import { DIFFICULTY, TRAVEL_STYLES, TRIP_LENGTHS } from '@/lib/constants'
import type { TripSummary } from '@/lib/data'

const KEYS = ['destination', 'style', 'length', 'difficulty'] as const
type Key = (typeof KEYS)[number]
type Sel = Record<Key, string[]>

/** Advanced filterable trip list with search, categories, duration, difficulty, and sorting. */
export function TripResults({
  trips,
  categories = [],
}: {
  trips: TripSummary[]
  categories?: { value: string; label: string }[]
}) {
  const params = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()

  const [keyword, setKeyword] = useState(params.get('q') || '')
  const [sortBy, setSortBy] = useState<'recommended' | 'duration-asc' | 'duration-desc' | 'price-asc' | 'price-desc'>('recommended')

  const fromUrl = useMemo(() => {
    const s = {} as Sel
    for (const k of KEYS) s[k] = params.getAll(k).flatMap((v) => v.split(',')).filter(Boolean)
    return s
  }, [params])

  const [selected, setSelected] = useState<Sel>(fromUrl)
  useEffect(() => setSelected(fromUrl), [fromUrl])

  const apply = (next: Sel, q = keyword) => {
    setSelected(next)
    const p = new URLSearchParams()
    if (q.trim()) p.set('q', q.trim())
    for (const k of KEYS) if (next[k].length) p.set(k, next[k].join(','))
    router.replace(`${pathname}${p.size ? `?${p}` : ''}`, { scroll: false })
  }

  const toggle = (key: Key, value: string) => {
    apply({
      ...selected,
      [key]: selected[key].includes(value)
        ? selected[key].filter((v) => v !== value)
        : [...selected[key], value],
    })
  }

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    apply(selected, keyword)
  }

  const results = useMemo(() => {
    return trips
      .filter((t) => {
        // Keyword filter
        if (keyword.trim()) {
          const match =
            t.title.toLowerCase().includes(keyword.toLowerCase()) ||
            t.summary.toLowerCase().includes(keyword.toLowerCase()) ||
            t.destinationName.toLowerCase().includes(keyword.toLowerCase())
          if (!match) return false
        }

        // Destination filter
        if (selected.destination.length && !selected.destination.includes(t.destination)) return false

        // Style filter
        if (selected.style.length && !selected.style.includes(t.style)) return false

        // Length filter
        if (selected.length.length) {
          const ok = selected.length.some((v) => {
            const r = TRIP_LENGTHS.find((l) => l.value === v)
            return r ? t.durationDays >= r.min && t.durationDays <= r.max : true
          })
          if (!ok) return false
        }

        // Difficulty filter
        if (selected.difficulty.length && (!t.difficulty || !selected.difficulty.includes(t.difficulty))) {
          return false
        }

        return true
      })
      .sort((a, b) => {
        if (sortBy === 'duration-asc') return a.durationDays - b.durationDays
        if (sortBy === 'duration-desc') return b.durationDays - a.durationDays
        if (sortBy === 'price-asc') return (a.priceFrom || 99999) - (b.priceFrom || 99999)
        if (sortBy === 'price-desc') return (b.priceFrom || 0) - (a.priceFrom || 0)
        return 0
      })
  }, [trips, selected, keyword, sortBy])

  const destinations = [...new Map(trips.map((t) => [t.destination, t.destinationName])).entries()].map(
    ([value, label]) => ({ value, label }),
  )
  const styles = TRAVEL_STYLES.filter((s) => trips.some((t) => t.style === s.value))
  const difficulties = DIFFICULTY.filter((d) => trips.some((t) => t.difficulty === d.value))

  const activeCount =
    selected.destination.length +
    selected.style.length +
    selected.length.length +
    selected.difficulty.length +
    (keyword.trim() ? 1 : 0)

  const group = (
    key: Key,
    legend: string,
    options: ReadonlyArray<{ label: string; value: string }>,
  ) => (
    <fieldset className="filter-fieldset">
      <legend className="filter-legend">{legend}</legend>
      <div className="filter-options">
        {options.map((o) => (
          <label className="check" key={o.value}>
            <input
              type="checkbox"
              checked={selected[key].includes(o.value)}
              onChange={() => toggle(key, o.value)}
            />
            <span>{o.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  )

  return (
    <div className="results-layout">
      {/* Sidebar Filters */}
      <aside className="filter-panel" aria-label="Filter trips">
        <div className="filter-header">
          <h3>Filter Journeys</h3>
          {activeCount > 0 && (
            <button
              type="button"
              className="filter-reset-link"
              onClick={() => {
                setKeyword('')
                apply({ destination: [], style: [], length: [], difficulty: [] }, '')
              }}
            >
              Reset all ({activeCount})
            </button>
          )}
        </div>

        {/* Search Keyword */}
        <form className="filter-search-box" onSubmit={handleSearchSubmit}>
          <input
            type="search"
            className="input filter-search-input"
            placeholder="Search by name, region..."
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
          />
          <button type="submit" className="btn btn-sm btn-orange" aria-label="Submit search">
            Search
          </button>
        </form>

        {group('destination', 'Regions & Destinations', destinations)}
        {group('style', 'Travel Style', styles)}
        {group('difficulty', 'Difficulty / Grade', difficulties)}
        {group('length', 'Duration', TRIP_LENGTHS)}
      </aside>

      {/* Main Content Area */}
      <div className="results-main">
        {/* Results Bar */}
        <div className="results-toolbar">
          <p className="results-count" aria-live="polite">
            Showing <strong>{results.length}</strong> {results.length === 1 ? 'journey' : 'journeys'}
            {activeCount > 0 ? ' matching your filters' : ''}.
          </p>

          <div className="results-sorter">
            <label htmlFor="results-sort">Sort by:</label>
            <select
              id="results-sort"
              className="select results-sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
            >
              <option value="recommended">Featured / Recommended</option>
              <option value="duration-asc">Duration: Shortest to Longest</option>
              <option value="duration-desc">Duration: Longest to Shortest</option>
              <option value="price-asc">Price: Lowest to Highest</option>
              <option value="price-desc">Price: Highest to Lowest</option>
            </select>
          </div>
        </div>

        {/* Active Filters Badges */}
        {activeCount > 0 && (
          <div className="active-filters-bar">
            {keyword && (
              <span className="active-filter-pill">
                Keyword: &quot;{keyword}&quot;
                <button
                  type="button"
                  onClick={() => {
                    setKeyword('')
                    apply(selected, '')
                  }}
                >
                  ×
                </button>
              </span>
            )}
            {selected.destination.map((d) => (
              <span className="active-filter-pill" key={d}>
                {destinations.find((x) => x.value === d)?.label || d}
                <button type="button" onClick={() => toggle('destination', d)}>
                  ×
                </button>
              </span>
            ))}
            {selected.style.map((s) => (
              <span className="active-filter-pill" key={s}>
                {styles.find((x) => x.value === s)?.label || s}
                <button type="button" onClick={() => toggle('style', s)}>
                  ×
                </button>
              </span>
            ))}
            {selected.difficulty.map((diff) => (
              <span className="active-filter-pill" key={diff}>
                {difficulties.find((x) => x.value === diff)?.label || diff}
                <button type="button" onClick={() => toggle('difficulty', diff)}>
                  ×
                </button>
              </span>
            ))}
            {selected.length.map((l) => (
              <span className="active-filter-pill" key={l}>
                {TRIP_LENGTHS.find((x) => x.value === l)?.label || l}
                <button type="button" onClick={() => toggle('length', l)}>
                  ×
                </button>
              </span>
            ))}
          </div>
        )}

        {/* Trip Grid */}
        {results.length ? (
          <div className="trip-grid">
            {results.map((t) => (
              <TripCard key={t.id} trip={t} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <h3>No trips matched all your chosen filters</h3>
            <p>Try clearing some filters or search for another region or activity.</p>
            <div className="empty-actions">
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => {
                  setKeyword('')
                  apply({ destination: [], style: [], length: [], difficulty: [] }, '')
                }}
              >
                Clear all filters
              </button>
              <Link className="btn btn-orange" href="/contact#inquiry-form">
                Request a Custom Itinerary
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
