export type GroupPriceTier = {
  label: string
  price: number
}

export type CmsGroupPrice = {
  id?: string | number | null
  minPeople?: number | null
  maxPeople?: number | null
  pricePerPerson?: number | null
  label?: string | null
  price?: number | null
}

/**
 * Single source of truth for group-size pricing across both the
 * Standard Package section and the sticky sidebar booking card.
 */
export function getGroupPriceTiers(
  basePrice?: number | null,
  customTiers?: CmsGroupPrice[] | null,
): GroupPriceTier[] {
  const validCustom = (customTiers ?? [])
    .map((t) => {
      const p = typeof t.pricePerPerson === 'number' ? t.pricePerPerson : t.price
      if (typeof p !== 'number') return null
      const label =
        t.label ||
        (t.minPeople != null && t.maxPeople != null
          ? t.minPeople === t.maxPeople
            ? `${t.minPeople} ${t.minPeople === 1 ? 'person' : 'people'}`
            : `${t.minPeople}-${t.maxPeople} people`
          : t.minPeople != null
            ? `${t.minPeople}+ people`
            : null)
      if (!label) return null
      return { label, price: Math.round(p) }
    })
    .filter((x): x is GroupPriceTier => x !== null)

  if (validCustom.length) return validCustom
  if (typeof basePrice !== 'number' || basePrice <= 0) return []

  const base = Math.round(basePrice)
  return [
    { label: '1 person', price: base },
    { label: '2-4 people', price: Math.round(base * 0.95) },
    { label: '5-9 people', price: Math.round(base * 0.9) },
    { label: '10+ people', price: Math.round(base * 0.85) },
  ]
}
