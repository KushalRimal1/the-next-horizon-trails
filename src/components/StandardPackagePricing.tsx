'use client'

import { useMemo, useState } from 'react'
import { useCurrency } from './CurrencyContext'
import { getGroupPriceTiers, type CmsGroupPrice } from '@/lib/group-pricing'

type TierKey = 'standard' | 'comfort' | 'luxury'

type TierMeta = {
  key: TierKey
  label: string
  multiplier: number
  desc: (title: string) => string
}

const TIERS: TierMeta[] = [
  {
    key: 'standard',
    label: 'Standard',
    multiplier: 1,
    desc: (title) =>
      `Our classic all-inclusive option for the ${title} — reliable teahouse lodges, comfortable city stays, licensed Nepali guides, permits, and transparent value.`,
  },
  {
    key: 'comfort',
    label: 'Comfort',
    multiplier: 1.28,
    desc: (title) =>
      `An upgraded experience for the ${title} featuring boutique city hotels, the best available mountain lodges with attached baths where possible, and flexible private transfers.`,
  },
  {
    key: 'luxury',
    label: 'Luxury',
    multiplier: 1.55,
    desc: (title) =>
      `For those who want an unforgettable ${title} without compromising comfort — 5-star Kathmandu stays, premium lodges, elevated dining, and priority concierge support.`,
  },
]

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa']
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
]

function addDays(date: Date, days: number) {
  const d = new Date(date)
  d.setDate(d.getDate() + days)
  return d
}

function formatShortDate(d: Date) {
  return d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })
}

function formatIso(d: Date) {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

function buildMonthGrid(year: number, month: number) {
  const first = new Date(year, month, 1)
  const startDow = first.getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const cells: (Date | null)[] = []
  for (let i = 0; i < startDow; i++) cells.push(null)
  for (let day = 1; day <= daysInMonth; day++) cells.push(new Date(year, month, day))
  while (cells.length % 7 !== 0) cells.push(null)
  return cells
}

function rateForPax(base: number, pax: number) {
  if (pax >= 10) return Math.round(base * 0.85)
  if (pax >= 5) return Math.round(base * 0.9)
  if (pax >= 2) return Math.round(base * 0.95)
  return Math.round(base)
}

export function StandardPackagePricing({
  title,
  price,
  durationDays = 10,
  customTiers,
  inclusions,
}: {
  title: string
  price?: number | null
  durationDays?: number | null
  customTiers?: CmsGroupPrice[] | null
  inclusions?: { id?: string | null; text?: string | null }[] | null
}) {
  const { currency, formatMoney } = useCurrency()
  const [activeTier, setActiveTier] = useState<TierKey>('standard')
  const [pax, setPax] = useState<number>(1)

  const today = useMemo(() => {
    const t = new Date()
    t.setHours(0, 0, 0, 0)
    return t
  }, [])

  const [calOffset, setCalOffset] = useState(0)
  const [privateDate, setPrivateDate] = useState<Date>(() => addDays(today, 14))

  const baseRaw = Math.round(price ?? 0)
  const hasPrice = baseRaw > 0

  const tierMeta = TIERS.find((t) => t.key === activeTier) ?? TIERS[0]
  const tierBase = Math.round(baseRaw * tierMeta.multiplier)
  const tierRows = hasPrice
    ? getGroupPriceTiers(tierBase, activeTier === 'standard' ? customTiers : null)
    : []

  const leftMonth = new Date(today.getFullYear(), today.getMonth() + calOffset, 1)
  const rightMonth = new Date(today.getFullYear(), today.getMonth() + calOffset + 1, 1)

  // Match exact CMS group price tier for Standard when configured
  const matchedCustom =
    activeTier === 'standard' && customTiers?.length
      ? customTiers.find((t) => {
          const min = t.minPeople ?? 1
          const max = t.maxPeople ?? Infinity
          return pax >= min && pax <= max
        })
      : undefined
  const matchedPrice =
    matchedCustom != null
      ? typeof matchedCustom.pricePerPerson === 'number'
        ? matchedCustom.pricePerPerson
        : matchedCustom.price
      : undefined
  const isCustomQuote =
    pax > 10 &&
    (matchedPrice === 0 ||
      matchedPrice === null ||
      (activeTier === 'standard' &&
        customTiers?.some((t) => (t.minPeople ?? 0) >= 11 && (t.pricePerPerson ?? t.price ?? 0) <= 0)))

  const privateUnitPrice =
    typeof matchedPrice === 'number' && matchedPrice > 0
      ? Math.round(matchedPrice)
      : rateForPax(tierBase, pax)
  const privateTotal = privateUnitPrice * pax
  const paxDisplay = pax > 10 ? '11+' : String(pax)

  const bookHref = isCustomQuote
    ? `/contact?trip=${encodeURIComponent(title)}#inquiry-form`
    : `/book?trip=${encodeURIComponent(title)}&tier=${encodeURIComponent(tierMeta.label)}&date=${encodeURIComponent(formatIso(privateDate))}&pax=${pax}`

  if (!hasPrice && !customTiers?.length) return null

  return (
    <div className="std-pkg-wrap" aria-label="Package pricing and departures">
      {/* 3-Tier Switcher Tabs */}
      <div className="std-pkg-tab-row" role="tablist" aria-label="Package tier">
        {TIERS.map((t) => {
          const tBase = Math.round(baseRaw * t.multiplier)
          const isActive = t.key === activeTier
          return (
            <button
              key={t.key}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`std-pkg-tab${isActive ? ' is-active' : ''}`}
              onClick={() => setActiveTier(t.key)}
            >
              <span className="std-pkg-from">FROM {formatMoney(tBase)}</span>
              <strong className="std-pkg-tab-title">{t.label}</strong>
            </button>
          )
        })}
        <div className="std-pkg-tab-line" aria-hidden="true" />
      </div>

      {/* Tier Panel */}
      <div className="std-pkg-panel">
        <div className="std-pkg-desc">
          <p>{tierMeta.desc(title)}</p>
        </div>

        <div className="std-pkg-table">
          <div className="std-pkg-table-head">
            <span>No. of Persons</span>
            <span>Price per Person</span>
          </div>
          <ul>
            {tierRows.map((row) => (
              <li key={row.label} className="std-pkg-row">
                <span className="std-pkg-pax">{row.label}</span>
                <span className="std-pkg-dots" aria-hidden="true" />
                <strong className="std-pkg-price">
                  {row.price <= 0
                    ? 'Custom quote'
                    : `${formatMoney(row.price)} / person`}
                </strong>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Private Trip Dual-Month Calendar & Cost Includes */}
      <div className="pa-split">
        <div className="pa-split-left">
          <div className="dep-private-box">
            <h3>Book your own private small group trip</h3>
            <p className="pa-split-note">
              **Discounts are determined exclusively by the size of your group. We do not add
              additional members to your group.
            </p>

              <span className="dep-cal-label">Select Departure Date</span>
              <div className="dual-cal">
                {[leftMonth, rightMonth].map((mDate, sideIdx) => {
                  const y = mDate.getFullYear()
                  const m = mDate.getMonth()
                  const cells = buildMonthGrid(y, m)
                  return (
                    <div key={`${y}-${m}`} className="dual-cal-month">
                      <div className="dual-cal-head">
                        {sideIdx === 0 ? (
                          <button
                            type="button"
                            className="dual-cal-nav"
                            disabled={calOffset === 0}
                            onClick={() => setCalOffset((v) => Math.max(0, v - 1))}
                            aria-label="Previous month"
                          >
                            ‹
                          </button>
                        ) : (
                          <span className="dual-cal-spacer" />
                        )}
                        <strong>
                          {MONTHS[m]} {y}
                        </strong>
                        {sideIdx === 1 ? (
                          <button
                            type="button"
                            className="dual-cal-nav"
                            onClick={() => setCalOffset((v) => v + 1)}
                            aria-label="Next month"
                          >
                            ›
                          </button>
                        ) : (
                          <span className="dual-cal-spacer" />
                        )}
                      </div>
                      <div className="dual-cal-weekdays">
                        {WEEKDAYS.map((w) => (
                          <span key={w}>{w}</span>
                        ))}
                      </div>
                      <div className="dual-cal-days">
                        {cells.map((cell, ci) => {
                          if (!cell) return <span key={ci} className="dual-cal-empty" />
                          const isPast = cell < today
                          const isSelected = formatIso(cell) === formatIso(privateDate)
                          return (
                            <button
                              key={formatIso(cell)}
                              type="button"
                              disabled={isPast}
                              className={`dual-cal-day${isPast ? ' is-past' : ''}${isSelected ? ' is-selected' : ''}`}
                              onClick={() => setPrivateDate(cell)}
                            >
                              {cell.getDate()}
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  )
                })}
              </div>

              <div className="dep-pax-bar">
                <div className="dep-pax-left">
                  <span className="dep-sold-dot" aria-hidden="true" />
                  <small>Past / unavailable dates</small>
                </div>
                <div className="dep-pax-ctrl">
                  <span>No Of Participants</span>
                  <div className="dep-stepper">
                    <button
                      type="button"
                      onClick={() => setPax((p) => Math.max(1, p - 1))}
                      aria-label="Decrease participants"
                    >
                      −
                    </button>
                    <strong>{paxDisplay}</strong>
                    <button
                      type="button"
                      onClick={() => setPax((p) => Math.min(11, p + 1))}
                      aria-label="Increase participants"
                      disabled={pax >= 11}
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              <div className="dep-total-row">
                <div>
                  <small>
                    {isCustomQuote
                      ? `Selected: ${formatShortDate(privateDate)} · 11+ participants`
                      : `Selected: ${formatShortDate(privateDate)} · ${formatMoney(privateUnitPrice)} × ${paxDisplay}`}
                  </small>
                  <strong className="dep-total-price">
                    {isCustomQuote
                      ? 'Custom quote'
                      : `${currency} ${formatMoney(privateTotal)}`}
                  </strong>
                </div>
                <a href={bookHref} className="dep-book-btn dep-book-btn--inline">
                  {isCustomQuote
                    ? 'Request Custom Quote →'
                    : 'Book & Reserve (20% Deposit) →'}
                </a>
              </div>
            </div>
        </div>

        {inclusions?.length ? (
          <div className="pa-split-right" id="inclusions">
            <h3>Cost Includes</h3>
            <ul className="cost-list cost-list--includes">
              {inclusions.map((item, idx) => (
                <li key={item.id ?? idx}>{item.text}</li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </div>
  )
}
