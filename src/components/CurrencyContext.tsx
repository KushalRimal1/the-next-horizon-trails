'use client'

import React, { createContext, useContext, useEffect, useState } from 'react'

export type CurrencyCode = 'USD' | 'GBP' | 'EUR' | 'AUD' | 'CAD' | 'INR' | 'NPR'

export const CURRENCIES: Record<CurrencyCode, { symbol: string; rate: number; label: string }> = {
  USD: { symbol: '$', rate: 1, label: 'USD $' },
  GBP: { symbol: '£', rate: 0.79, label: 'GBP £' },
  EUR: { symbol: '€', rate: 0.92, label: 'EUR €' },
  AUD: { symbol: 'A$', rate: 1.53, label: 'AUD A$' },
  CAD: { symbol: 'C$', rate: 1.38, label: 'CAD C$' },
  INR: { symbol: '₹', rate: 84, label: 'INR ₹' },
  NPR: { symbol: 'Rs.', rate: 135, label: 'NPR Rs.' },
}

const EURO_COUNTRIES = new Set([
  'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR',
  'HU', 'IE', 'IT', 'LV', 'LT', 'LU', 'MT', 'NL', 'PL', 'PT', 'RO', 'SK',
  'SI', 'ES', 'SE', 'NO', 'CH', 'IS',
])

function countryToCurrency(country: string): CurrencyCode {
  const c = country.toUpperCase()
  if (c === 'GB') return 'GBP'
  if (EURO_COUNTRIES.has(c)) return 'EUR'
  if (c === 'AU' || c === 'NZ') return 'AUD'
  if (c === 'CA') return 'CAD'
  if (c === 'IN') return 'INR'
  if (c === 'NP') return 'NPR'
  return 'USD'
}

type CurrencyContextType = {
  currency: CurrencyCode
  setCurrency: (c: CurrencyCode) => void
  formatMoney: (amountUsd?: number | null) => string
}

const CurrencyContext = createContext<CurrencyContextType | null>(null)
const STORAGE_KEY = 'tnh_currency'

function convertAndFormat(amountUsd: number, code: CurrencyCode): string {
  const info = CURRENCIES[code] ?? CURRENCIES.USD
  const converted = Math.round(amountUsd * info.rate)
  const sep = code === 'NPR' ? ' ' : ''
  return `${info.symbol}${sep}${converted.toLocaleString('en-US')}`
}

export function CurrencyProvider({ children }: { children: React.ReactNode }) {
  const [currency, setCurrencyState] = useState<CurrencyCode>('USD')

  useEffect(() => {
    let cancelled = false
    try {
      const saved = localStorage.getItem(STORAGE_KEY) as CurrencyCode | null
      if (saved && saved in CURRENCIES) {
        setCurrencyState(saved)
        return
      }
    } catch {
      // ignore storage errors
    }

    fetch('/api/geo')
      .then((r) => (r.ok ? r.json() : null))
      .then((data: { country?: string } | null) => {
        if (cancelled || !data?.country) return
        const detected = countryToCurrency(data.country)
        setCurrencyState(detected)
      })
      .catch(() => {
        // Default stays USD
      })

    return () => {
      cancelled = true
    }
  }, [])

  const setCurrency = (next: CurrencyCode) => {
    if (!(next in CURRENCIES)) return
    setCurrencyState(next)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // ignore
    }
  }

  const formatMoney = (amountUsd?: number | null) => {
    if (typeof amountUsd !== 'number' || amountUsd < 0) return 'On request'
    return convertAndFormat(amountUsd, currency)
  }

  return (
    <CurrencyContext.Provider value={{ currency, setCurrency, formatMoney }}>
      {children}
    </CurrencyContext.Provider>
  )
}

export function useCurrency() {
  const ctx = useContext(CurrencyContext)
  if (!ctx) {
    return {
      currency: 'USD' as CurrencyCode,
      setCurrency: () => {},
      formatMoney: (amountUsd?: number | null) =>
        typeof amountUsd === 'number' && amountUsd >= 0
          ? `$${Math.round(amountUsd).toLocaleString('en-US')}`
          : 'On request',
    }
  }
  return ctx
}

/** Displays a converted price inside Server Components. */
export function MoneyText({
  amountUsd,
  showCode = false,
}: {
  amountUsd?: number | null
  showCode?: boolean
}) {
  const { currency, formatMoney } = useCurrency()
  if (typeof amountUsd !== 'number' || amountUsd < 0) return <>On request</>
  return (
    <>
      {formatMoney(amountUsd)}
      {showCode ? <small> {currency}</small> : null}
    </>
  )
}

export function CurrencySelector() {
  const { currency, setCurrency } = useCurrency()
  return (
    <label className="currency-switcher" aria-label="Display currency">
      <select
        value={currency}
        onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
        aria-label="Currency"
      >
        {(Object.keys(CURRENCIES) as CurrencyCode[]).map((code) => (
          <option key={code} value={code}>
            {CURRENCIES[code].label}
          </option>
        ))}
      </select>
    </label>
  )
}
