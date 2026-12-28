type GroupTier = {
  label: string
  price: number
}

export function StandardPackagePricing({
  title,
  price,
  customTiers,
}: {
  title: string
  price?: number | null
  customTiers?: { label?: string | null; price?: number | null }[] | null
}) {
  if (price == null && !customTiers?.length) return null

  const base = Math.round(price ?? customTiers?.[0]?.price ?? 0)
  const validCustom = (customTiers ?? []).filter(
    (t): t is { label: string; price: number } => Boolean(t.label && typeof t.price === 'number'),
  )

  const tiers: GroupTier[] = validCustom.length
    ? validCustom.map((t) => ({ label: t.label, price: Math.round(t.price) }))
    : [
        { label: '1 Pax', price: Math.round(base * 1.12) },
        { label: '2 - 6 Pax', price: Math.round(base * 1.06) },
        { label: '7 - 12 Pax', price: Math.round(base * 1.03) },
        { label: '13 - 25 Pax', price: base },
      ]

  const lowest = Math.min(...tiers.map((t) => t.price))

  return (
    <div className="std-pkg-wrap" aria-label="Standard package group pricing">
      <div className="std-pkg-tab-row">
        <div className="std-pkg-tab">
          <span className="std-pkg-from">FROM ${lowest.toLocaleString('en-US')}</span>
          <strong className="std-pkg-tab-title">Standard Package</strong>
        </div>
        <div className="std-pkg-tab-line" aria-hidden="true" />
      </div>

      <div className="std-pkg-panel">
        <div className="std-pkg-desc">
          <p>
            A &ldquo;Standard Package&rdquo; for the <strong>{title}</strong> is our
            all-inclusive guided option designed for comfort, reliable logistics, and transparent
            value. Every departure is private to your group, led by licensed local Nepali guides,
            and can be adjusted to match your dates and preferred pace.
          </p>
        </div>

        <div className="std-pkg-table">
          <div className="std-pkg-table-head">
            <span>No. of Persons</span>
            <span>Price per Person</span>
          </div>
          <ul>
            {tiers.map((tier) => (
              <li key={tier.label} className="std-pkg-row">
                <span className="std-pkg-pax">{tier.label}</span>
                <span className="std-pkg-dots" aria-hidden="true" />
                <strong className="std-pkg-price">
                  US$ {tier.price.toLocaleString('en-US')}
                </strong>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
