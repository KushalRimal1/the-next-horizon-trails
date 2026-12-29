export type TrustBadgeItem = {
  abbr: string
  name: string
  role: string
}

const DEFAULT_BADGES: TrustBadgeItem[] = [
  {
    name: 'Nepal Tourism Board',
    role: 'Official National Tourism Partner',
    abbr: 'NTB',
  },
  {
    name: 'Nepal Mountaineering Association',
    role: 'Climbing Expedition Member',
    abbr: 'NMA',
  },
  {
    name: 'Kathmandu Environmental Education Project',
    role: 'Sustainable Tourism & Porter Care',
    abbr: 'KEEP',
  },
  {
    name: 'Govt. Ministry of Tourism & Civil Aviation',
    role: 'Registered Tourism Authority',
    abbr: 'MoCTCA',
  },
  {
    name: 'Himalayan Rescue Association',
    role: 'High Altitude Medical Support',
    abbr: 'HRA',
  },
]

export function TrustBadges({
  title,
  items,
}: {
  title?: string | null
  items?: TrustBadgeItem[] | null
}) {
  const badges = (items && items.length > 0 ? items : DEFAULT_BADGES).map((b) => ({
    ...b,
    role: /2489\/077/i.test(b.role || '') ? 'Registered Tourism Authority' : b.role,
  }))

  return (
    <div className="trust-badges-bar">
      <div className="wrap">
        <p className="trust-badges-title">
          {title || 'Accreditations, Certifications & Safety Partners'}
        </p>
        <div className="trust-badges-grid">
          {badges.map((b, idx) => (
            <div key={`${b.abbr}-${idx}`} className="badge-pill">
              <span className="badge-abbr">{b.abbr}</span>
              <div className="badge-text">
                <strong>{b.name}</strong>
                <span>{b.role}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
