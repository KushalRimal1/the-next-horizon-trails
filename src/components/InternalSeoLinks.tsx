import Link from 'next/link'

export type SeoLinkItem = {
  href: string
  title: string
  desc: string
}

export const POPULAR_TRIPS_LINKS: SeoLinkItem[] = [
  {
    href: '/nepal-treks/everest-base-camp-trek',
    title: 'Everest Base Camp Trek (16 Days)',
    desc: 'Our flagship Khumbu trek with full acclimatisation →',
  },
  {
    href: '/nepal-treks/annapurna-base-camp-trek',
    title: 'Annapurna Base Camp Trek',
    desc: 'Iconic alpine sanctuary through rhododendron valleys →',
  },
  {
    href: '/nepal-treks/manaslu-circuit-trek',
    title: 'Manaslu Circuit Trek',
    desc: 'Wild restricted-area circuit over Larkya La Pass →',
  },
  {
    href: '/nepal-treks/island-peak-climbing',
    title: 'Island Peak Climbing',
    desc: 'Guided 6,189 m summit in the Everest region →',
  },
  {
    href: '/helicopter-tours/everest-base-camp-helicopter-tour',
    title: 'Everest Base Camp Helicopter Tour',
    desc: 'Scenic aerial landing at Kala Patthar in one day →',
  },
  {
    href: '/tours/kathmandu-valley-tour',
    title: 'Kathmandu Valley Cultural Tour',
    desc: 'UNESCO heritage temples, stupas & local history →',
  },
]

export const PLANNING_GUIDE_LINKS: SeoLinkItem[] = [
  {
    href: '/travel-guide/choosing-a-trek-in-nepal',
    title: 'Choosing the Right Nepal Trek',
    desc: 'Compare routes, seasons, difficulty & crowds →',
  },
  {
    href: '/travel-guide/altitude-sickness-explained',
    title: 'Altitude & Acclimatization Guide',
    desc: 'How we pace high-altitude climbs safely →',
  },
  {
    href: '/travel-guide/what-to-pack-for-a-teahouse-trek',
    title: 'Teahouse Packing Checklist',
    desc: 'Exact gear list for Himalayan trails →',
  },
  {
    href: '/about/how-to-book',
    title: 'How to Book (20% Deposit)',
    desc: 'Simple reservation & arrival balance flow →',
  },
  {
    href: '/about/our-team',
    title: 'Meet Our Local Team',
    desc: '25+ years of Khumbu & Himalayan experience →',
  },
  {
    href: '/about/reviews',
    title: 'Traveller Reviews',
    desc: 'Read verified stories or share your journey →',
  },
]

export function InternalSeoLinks({
  kicker = 'Explore more',
  heading = 'Popular Nepal treks & guides',
  links = POPULAR_TRIPS_LINKS,
}: {
  kicker?: string
  heading?: string
  links?: SeoLinkItem[]
}) {
  return (
    <section className="wrap section seo-links-section" aria-label={heading}>
      <div className="seo-links-head">
        <span className="section-kicker">{kicker}</span>
        <h2>{heading}</h2>
      </div>
      <div className="seo-links-grid">
        {links.map((item) => (
          <Link key={item.href} href={item.href} className="seo-link-card">
            <strong>{item.title}</strong>
            <span>{item.desc}</span>
          </Link>
        ))}
      </div>
    </section>
  )
}
