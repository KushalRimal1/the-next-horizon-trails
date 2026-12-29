'use client'

import { useState } from 'react'
import Link from 'next/link'

type SeasonKey = 'spring' | 'summer' | 'autumn' | 'winter'

type SeasonInfo = {
  key: SeasonKey
  label: string
  months: string
  badge: string
  summary: string
  visibility: number
  temp: string
  crowds: string
  highlights: { label: string; href: string }[]
}

const SEASONS: SeasonInfo[] = [
  {
    key: 'spring',
    label: 'Spring',
    months: 'Mar - May',
    badge: 'Best for Rhododendrons & Peaks',
    summary:
      'Mild daytime temperatures, blooming red and pink rhododendron forests across Annapurna and Langtang, and bright mornings ideal for classic treks and 6,000 m climbs.',
    visibility: 88,
    temp: '10°C to 22°C (valleys)',
    crowds: 'Popular',
    highlights: [
      { label: 'Everest Base Camp Trek', href: '/nepal-treks/everest-base-camp-trek' },
      { label: 'Annapurna Base Camp Trek', href: '/nepal-treks/annapurna-base-camp-trek' },
      { label: 'Langtang Valley Trek', href: '/nepal-treks/langtang-valley-trek' },
    ],
  },
  {
    key: 'autumn',
    label: 'Autumn',
    months: 'Sep - Nov',
    badge: 'Most Popular Season',
    summary:
      'Crystal-clear post-monsoon skies, crisp Himalayan panoramas, dry trails, and vibrant festival atmosphere (Dashain & Tihar) across every trekking region in Nepal.',
    visibility: 96,
    temp: '12°C to 24°C (valleys)',
    crowds: 'Peak',
    highlights: [
      { label: 'Annapurna Circuit Trek', href: '/nepal-treks/annapurna-circuit-trek' },
      { label: 'Manaslu Circuit Trek', href: '/nepal-treks/manaslu-circuit-trek' },
      { label: 'Everest Gokyo Lake Trek', href: '/nepal-treks/everest-gokyo-lake-trek' },
    ],
  },
  {
    key: 'winter',
    label: 'Winter',
    months: 'Dec - Feb',
    badge: 'Quiet Trails & Clear Mornings',
    summary:
      'Peaceful teahouses, sparkling blue winter mornings, and snow-dusted mountain villages. Lower-elevation and mid-hill routes shine with uncrowded views.',
    visibility: 84,
    temp: '4°C to 15°C (valleys)',
    crowds: 'Low',
    highlights: [
      { label: 'Ghorepani Poon Hill Trek', href: '/nepal-treks/ghorepani-poon-hill-trek' },
      { label: 'Mardi Himal Trek', href: '/nepal-treks/mardi-himal-trek' },
      { label: 'Nagarkot & Changu Narayan', href: '/tours/nagarkot-sunrise-changu-narayan-hike' },
    ],
  },
  {
    key: 'summer',
    label: 'Summer',
    months: 'Jun - Aug',
    badge: 'Rain-Shadow Hidden Gems',
    summary:
      'While southern slopes turn lush and green with monsoon showers, Nepal’s rain-shadow regions north of the Himalaya stay arid, sunny, and spectacular for trekking.',
    visibility: 68,
    temp: '16°C to 28°C (valleys)',
    crowds: 'Very Low',
    highlights: [
      { label: 'Upper Mustang Trek', href: '/nepal-treks/upper-mustang-trek' },
      { label: 'Nar Phu Valley Trek', href: '/nepal-treks/nar-phu-valley-trek' },
      { label: 'Upper Dolpo Trek', href: '/nepal-treks/upper-dolpo-trek' },
    ],
  },
]

export function NepalSeasonGuide() {
  const [activeKey, setActiveKey] = useState<SeasonKey>('autumn')
  const active = SEASONS.find((s) => s.key === activeKey) ?? SEASONS[1]

  return (
    <section className="season-guide-section" aria-labelledby="season-guide-heading">
      <div className="wrap">
        <div className="season-guide-head">
          <div>
            <span className="section-kicker">Plan your timing</span>
            <h2 id="season-guide-heading">When to Trek Nepal</h2>
          </div>
          <div className="season-tabs" role="tablist" aria-label="Nepal trekking seasons">
            {SEASONS.map((s) => (
              <button
                key={s.key}
                type="button"
                role="tab"
                aria-selected={s.key === activeKey}
                className={`season-tab${s.key === activeKey ? ' is-active' : ''}`}
                onClick={() => setActiveKey(s.key)}
              >
                <strong>{s.label}</strong>
                <span>{s.months}</span>
              </button>
            ))}
          </div>
        </div>

        <div key={active.key} className="season-card season-card-enter" role="tabpanel">
          <div className="season-card-main">
            <span className="season-badge">{active.badge}</span>
            <h3>
              {active.label} in Nepal <span>({active.months})</span>
            </h3>
            <p>{active.summary}</p>

            <div className="season-metrics">
              <div className="season-metric">
                <div className="season-metric-top">
                  <span>Mountain Visibility</span>
                  <strong>{active.visibility}%</strong>
                </div>
                <div className="season-bar">
                  <div className="season-bar-fill" style={{ width: `${active.visibility}%` }} />
                </div>
              </div>
              <div className="season-stat-pair">
                <div>
                  <small>Daytime Temp</small>
                  <strong>{active.temp}</strong>
                </div>
                <div>
                  <small>Trail Crowds</small>
                  <strong>{active.crowds}</strong>
                </div>
              </div>
            </div>
          </div>

          <div className="season-card-routes">
            <span className="season-routes-label">Top Recommended Routes</span>
            <ul>
              {active.highlights.map((route) => (
                <li key={route.href}>
                  <Link href={route.href}>
                    <span>{route.label}</span>
                    <em aria-hidden="true">→</em>
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href={`/contact?trip=${encodeURIComponent(`${active.label} Nepal Trip (${active.months})`)}#inquiry-form`}
              className="season-cta"
            >
              Plan a {active.label} Trip →
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
