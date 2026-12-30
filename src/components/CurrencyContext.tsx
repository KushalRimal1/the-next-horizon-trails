'use client'

import React, { createContext, useContext } from 'react'

export type CurrencyCode = 'USD'

type CurrencyContextType = {
  currency: CurrencyCode
  setCurrency: (c: CurrencyCode) => void
  formatMoney: (amountUsd?: number | null) => string
}

const formatUsd = (amountUsd?: number | null) =>
  typeof amountUsd === 'number' && amountUsd >= 0
    ? `$${Math.round(amountUsd).toLocaleString('en-US')}`
    : 'On request'

const CurrencyContext = createContext<CurrencyContextType>({
  currency: 'USD',
  setCurrency: () => {},
  formatMoney: formatUsd,
})

export function CurrencyProvider({ children }: { children: React.ReactNode }) {
  return (
    <CurrencyContext.Provider
      value={{ currency: 'USD', setCurrency: () => {}, formatMoney: formatUsd }}
    >
      {children}
    </CurrencyContext.Provider>
  )
}

export function useCurrency() {
  return useContext(CurrencyContext)
}
