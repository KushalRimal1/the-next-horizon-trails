export type CompanyStatItem = {
  value: string
  label: string
  detail: string
}

const DEFAULT_STATS: CompanyStatItem[] = [
  {
    value: 'Private',
    label: 'Your own departure',
    detail: 'Your dates, your pace and your choice of route and lodges.',
  },
  {
    value: 'Tailor-made',
    label: 'Built around you',
    detail: 'Itineraries are adjusted until they fit your time and comfort.',
  },
  {
    value: 'Small group',
    label: 'Shared when you want',
    detail: 'Join a small departure or keep the whole journey private.',
  },
  {
    value: 'Guided',
    label: 'End to end',
    detail: 'A trekking crew with you from arrival to departure.',
  },
  {
    value: 'Direct',
    label: 'Talk to the team',
    detail: 'Plan with the people who run the trip, not a call centre.',
  },
]

export function CompanyStats({ items }: { items?: CompanyStatItem[] | null }) {
  const stats = items && items.length > 0 ? items : DEFAULT_STATS

  return (
    <div className="company-stats-section">
      <div className="wrap">
        <div className="company-stats-grid">
          {stats.map((s, idx) => (
            <div key={idx} className="stat-card">
              <strong className="stat-value">{s.value}</strong>
              <span className="stat-title">{s.label}</span>
              <p className="stat-detail">{s.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
