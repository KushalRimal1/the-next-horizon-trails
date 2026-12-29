import { getGroupPriceTiers, type CmsGroupPrice } from '@/lib/group-pricing'

export function StandardPackagePricing({
  title,
  price,
  customTiers,
}: {
  title: string
  price?: number | null
  customTiers?: CmsGroupPrice[] | null
}) {
  const tiers = getGroupPriceTiers(price, customTiers)
  if (!tiers.length) return null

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
                  ${tier.price.toLocaleString('en-US')} / person
                </strong>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
