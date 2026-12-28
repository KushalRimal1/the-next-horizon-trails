'use client'

import React, { createContext, useContext, useEffect, useState } from 'react'

export type CurrencyCode = 'USD' | 'EUR' | 'GBP' | 'AUD' | 'NPR'

export const CURRENCIES: Record<CurrencyCode, { symbol: string; rate: number; label: string }> = {
  USD: { symbol: '$', rate: 1, label: 'USD $' },
  EUR: { symbol: '€', rate: 0.92, label: 'EUR €' },
  GBP: { symbol: '£', rate: 0.79, label: 'GBP £' },
  AUD: { symbol: 'A$', rate: 1.53, label: 'AUD A$' },
  NPR: { symbol: '₨', rate: 135, label: 'NPR ₨' },
}

type CurrencyContextType = {
  currency: CurrencyCode
  setCurrency: (c: CurrencyCode) => void
  formatMoney: (amountUsd?: number | null) => string
}

const CurrencyContext = createContext<CurrencyContextType | null>(null)
const STORAGE_KEY = 'tnh_currency'

export function CurrencyProvider({ children }: { children: React.ReactNode }) {
  const [currency, setCurrencyState] = useState<CurrencyCode>('USD')

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, 'USD')
    } catch {
      // ignore
    }
    setCurrencyState('USD')
  }, [])

  const setCurrency = () => {
    setCurrencyState('USD')
    try {
      localStorage.setItem(STORAGE_KEY, 'USD')
    } catch {
      // ignore
    }
  }

  const formatMoney = (amountUsd?: number | null) => {
    if (typeof amountUsd !== 'number' || amountUsd < 0) return 'On request'
    return `$${Math.round(amountUsd).toLocaleString('en-US')}`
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

export function CurrencySelector() {
  const { currency, setCurrency } = useCurrency()
  return (
    <label className="currency-switcher" aria-label="Select currency">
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
