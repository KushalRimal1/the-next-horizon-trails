'use client'

import Link from 'next/link'
import { useState } from 'react'
import { CATEGORIES } from '@/lib/categories'

const TABS = [
  { id: 'all', label: 'All 14 Categories' },
  { id: 'trekking', label: 'Trekking by Region' },
  { id: 'tours', label: 'Cultural & Safari' },
  { id: 'special', label: 'Luxury & Bespoke' },
] as const

type TabId = (typeof TABS)[number]['id']

export function CategoryExplorer() {
  const [activeTab, setActiveTab] = useState<TabId>('all')

  const filteredCategories = CATEGORIES.filter((c) => {
    if (activeTab === 'all') return true
    if (activeTab === 'trekking') return c.kind === 'trekking' || c.slug === 'peak-climbing'
    if (activeTab === 'tours') return c.kind === 'tours' || c.kind === 'adventure'
    if (activeTab === 'special') return c.kind === 'special' || c.kind === 'helicopter'
    return true
  })

  return (
    <div className="cat-explorer">
      {/* Category Tabs */}
      <div className="cat-tabs" role="tablist" aria-label="Explore categories">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={activeTab === t.id}
            className={`cat-tab-btn${activeTab === t.id ? ' active' : ''}`}
            onClick={() => setActiveTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Grid of Categories */}
      <div className="cat-grid">
        {filteredCategories.map((c) => (
          <Link key={c.slug} href={`/journeys/${c.slug}`} className="cat-tile">
            <div className="cat-tile-top">
              {c.badge ? <span className="cat-tile-badge">{c.badge}</span> : null}
              <span className="cat-tile-duration">{c.durationRange}</span>
            </div>
            <div className="cat-tile-content">
              <h3>{c.title}</h3>
              <p>{c.tagline}</p>
              <div className="cat-tile-footer">
                <span className="cat-tile-difficulty">Grade: {c.difficulty}</span>
                <span className="cat-tile-arrow">View Trips&nbsp; →</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
