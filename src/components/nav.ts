export type NavCategory = {
  name: string
  slug: string
  navGroup?: string | null
}

export const categoryHref = (slug: string) => `/journeys/${slug}`

export type NavDropdownItem = {
  label: string
  href: string
  description?: string
  badge?: string
}

export type NavSection = {
  title: string
  items: NavDropdownItem[]
}

export type NavTab = {
  label: string
  href: string
  items: NavDropdownItem[]
}

export type NavLink = {
  label: string
  href: string
}

export type NavItem = {
  label: string
  href: string
  dropdown?: {
    tagline?: string
    ctaLabel?: string
    sections: NavSection[]
    tabs?: NavTab[]
    featured?: {
      title: string
      description: string
      href: string
      badge: string
      meta?: { label: string; value: string }[]
    }
    popular?: NavLink[]
  }
}

export const MAIN_NAV: NavItem[] = [
  {
    label: 'Nepal',
    href: '/journeys/trekking-in-nepal',
    dropdown: {
      sections: [
        {
          title: 'Explore Nepal',
          items: [
            { label: 'Himalayan Trekking', href: '/journeys/trekking-in-nepal' },
            { label: 'Cultural & Heritage Tours', href: '/tours' },
            { label: 'Day Excursions & Short Hikes', href: '/journeys/day-tours-short-hikes' },
            { label: 'Peak Climbing Expeditions', href: '/journeys/peak-climbing' },
            { label: 'Scenic Helicopter Flights', href: '/helicopter-tours' },
            { label: 'Wildlife & Nature Safaris', href: '/journeys/wildlife-nature-tours' },
            { label: 'Luxury Himalayan Escapes', href: '/journeys/luxury-travel-packages' },
            { label: 'Tailor-Made Private Journeys', href: '/journeys/customized-private-trips' },
            { label: 'Family & Group Holidays', href: '/journeys/family-group-tours' },
            { label: 'Active & Adventure Trips', href: '/journeys/adventure-activities' },
          ],
        },
      ],
    },
  },
  {
    label: 'Trekking',
    href: '/nepal-treks',
    dropdown: {
      ctaLabel: 'Explore All Treks',
      sections: [
        {
          title: 'By region',
          items: [
            { label: 'Everest Region Treks', href: '/journeys/everest-region-treks' },
            { label: 'Annapurna Region Treks', href: '/journeys/annapurna-region-treks' },
            { label: 'Langtang Region Treks', href: '/journeys/langtang-region-treks' },
            { label: 'Manaslu Region Treks', href: '/journeys/manaslu-region-treks' },
            { label: 'Peak Climbing (6,000 m+)', href: '/journeys/peak-climbing' },
            { label: 'All Nepal Treks', href: '/nepal-treks' },
          ],
        },
      ],
      tabs: [
        {
          label: 'Everest Region',
          href: '/journeys/everest-region-treks',
          items: [
            { label: 'Everest Base Camp Trek - 16 Days', href: '/nepal-treks/everest-base-camp-trek' },
            { label: 'Everest Base Camp Trek - 14 Days', href: '/nepal-treks/everest-base-camp-trek-14-days' },
            { label: 'Everest Base Camp Heli Shuttle Trek - 12 Days', href: '/nepal-treks/everest-base-camp-heli-shuttle-trek' },
            { label: 'Everest Base Camp Luxury Trek - 16 Days', href: '/nepal-treks/everest-base-camp-luxury-trek' },
            { label: 'Everest Gokyo Lake Trek - 15 Days', href: '/nepal-treks/everest-gokyo-lake-trek' },
            { label: 'EBC Trek With Chola Pass - 19 Days', href: '/nepal-treks/ebc-trek-with-chola-pass' },
            { label: 'Gokyo Lake Heli Shuttle Trek - 11 Days', href: '/nepal-treks/gokyo-lake-heli-shuttle-trek' },
            { label: 'Gokyo Lake Renjo La Pass Trek - 16 Days', href: '/nepal-treks/gokyo-lake-renjo-la-pass-trek' },
          ],
        },
        {
          label: 'Annapurna Region',
          href: '/journeys/annapurna-region-treks',
          items: [
            { label: 'Annapurna Base Camp Trek - 14 Days', href: '/nepal-treks/annapurna-base-camp-trek' },
            { label: 'Annapurna Circuit Trek - 14 Days', href: '/nepal-treks/annapurna-circuit-trek' },
            { label: 'Annapurna Circuit With Tilicho Lake - 16 Days', href: '/nepal-treks/annapurna-circuit-tilicho-lake-trek' },
            { label: 'Mardi Himal Trek - 9 Days', href: '/nepal-treks/mardi-himal-trek' },
            { label: 'Ghorepani Poon Hill Trek - 8 Days', href: '/nepal-treks/ghorepani-poon-hill-trek' },
            { label: 'Khopra Ridge Trek - 11 Days', href: '/nepal-treks/khopra-ridge-trek' },
            { label: 'Annapurna Base Camp Short Trek - 10 Days', href: '/nepal-treks/annapurna-base-camp-short-trek' },
            { label: 'Upper Mustang Trek - 15 Days', href: '/nepal-treks/upper-mustang-trek' },
            { label: 'Annapurna Sanctuary Heli Tour - 1 Day', href: '/helicopter-tours/annapurna-base-camp-helicopter-tour' },
          ],
        },
        {
          label: 'Langtang Region',
          href: '/journeys/langtang-region-treks',
          items: [
            { label: 'Langtang Valley Trek - 10 Days', href: '/nepal-treks/langtang-valley-trek' },
            { label: 'Langtang Gosaikunda Lake Trek - 13 Days', href: '/nepal-treks/langtang-gosaikunda-lake-trek' },
            { label: 'Langtang Gosaikunda Helambu Trek - 16 Days', href: '/nepal-treks/langtang-gosaikunda-helambu-trek' },
            { label: 'Tamang Heritage Trail Trek - 10 Days', href: '/nepal-treks/tamang-heritage-trail-trek' },
            { label: 'Gosaikunda Lake Short Trek - 7 Days', href: '/nepal-treks/gosaikunda-lake-short-trek' },
            { label: 'Helambu Cultural Trek - 8 Days', href: '/nepal-treks/helambu-cultural-trek' },
          ],
        },
        {
          label: 'Manaslu Region',
          href: '/journeys/manaslu-region-treks',
          items: [
            { label: 'Manaslu Circuit Trek - 14 Days', href: '/nepal-treks/manaslu-circuit-trek' },
            { label: 'Manaslu Circuit With Tsum Valley - 21 Days', href: '/nepal-treks/manaslu-circuit-tsum-valley-trek' },
            { label: 'Tsum Valley Trek - 15 Days', href: '/nepal-treks/tsum-valley-trek' },
            { label: 'Short Manaslu Circuit Trek - 12 Days', href: '/nepal-treks/short-manaslu-circuit-trek' },
            { label: 'Manaslu Base Camp Trek - 16 Days', href: '/nepal-treks/manaslu-base-camp-trek' },
          ],
        },
        {
          label: 'Mustang Region Trek',
          href: '/tours/mustang-tour',
          items: [
            { label: 'Upper Mustang Overland Tour - 10 Days', href: '/tours/mustang-tour' },
            { label: 'Upper Mustang Trek - 15 Days', href: '/nepal-treks/upper-mustang-trek' },
            { label: 'Lower Mustang Jomsom Muktinath Trek - 8 Days', href: '/nepal-treks/lower-mustang-jomsom-muktinath-trek' },
            { label: 'Upper Mustang Tiji Festival Trek - 17 Days', href: '/nepal-treks/upper-mustang-tiji-festival-trek' },
          ],
        },
        {
          label: 'Off the Beaten Trails',
          href: '/journeys/customized-private-trips',
          items: [
            { label: 'Tsum Valley Trek - 15 Days', href: '/nepal-treks/tsum-valley-trek' },
            { label: 'Nar Phu Valley Trek - 12 Days', href: '/nepal-treks/nar-phu-valley-trek' },
            { label: 'Kanchenjunga Base Camp Trek - 20 Days', href: '/nepal-treks/kanchenjunga-base-camp-trek' },
            { label: 'Upper Dolpo Trek - 21 Days', href: '/nepal-treks/upper-dolpo-trek' },
          ],
        },
        {
          label: 'Family Friendly Holidays',
          href: '/journeys/family-group-tours',
          items: [
            { label: 'Nepal Family Discovery - 8 Days', href: '/tours/nepal-family-discovery' },
            { label: 'Ghorepani Poon Hill Trek - 8 Days', href: '/nepal-treks/ghorepani-poon-hill-trek' },
            { label: 'Pokhara Lakeside Retreat - 3 Days', href: '/tours/pokhara-tour' },
            { label: 'Chitwan Wildlife Safari - 3 Days', href: '/tours/chitwan-tour' },
          ],
        },
        {
          label: 'Summer Trek Packages',
          href: '/nepal-treks',
          items: [
            { label: 'Upper Mustang Trek - 15 Days', href: '/nepal-treks/upper-mustang-trek' },
            { label: 'Upper Dolpo Trek - 21 Days', href: '/nepal-treks/upper-dolpo-trek' },
            { label: 'Nar Phu Valley Trek - 12 Days', href: '/nepal-treks/nar-phu-valley-trek' },
            { label: 'Annapurna Circuit Rain-Shadow Trek - 14 Days', href: '/nepal-treks/annapurna-circuit-trek' },
          ],
        },
        {
          label: 'Winter Treks Packages',
          href: '/journeys/day-tours-short-hikes',
          items: [
            { label: 'Ghorepani Poon Hill Trek - 8 Days', href: '/nepal-treks/ghorepani-poon-hill-trek' },
            { label: 'Mardi Himal Trek - 9 Days', href: '/nepal-treks/mardi-himal-trek' },
            { label: 'Langtang Valley Trek - 10 Days', href: '/nepal-treks/langtang-valley-trek' },
            { label: 'Nagarkot Sunrise & Changu Narayan - 2 Days', href: '/tours/nagarkot-sunrise-changu-narayan-hike' },
          ],
        },
      ],
    },
  },
  {
    label: 'Tours',
    href: '/tours',
    dropdown: {
      sections: [
        {
          title: 'Nepal Tours',
          items: [
            { label: 'Kathmandu Valley Heritage - 4 Days', href: '/tours/kathmandu-valley-tour' },
            { label: 'Pokhara Lakeside Retreat - 3 Days', href: '/tours/pokhara-tour' },
            { label: 'Chitwan Wildlife Safari - 3 Days', href: '/tours/chitwan-tour' },
            { label: 'Lumbini Sacred Pilgrimage - 2 Days', href: '/tours/lumbini-tour' },
            { label: 'Upper Mustang Overland - 10 Days', href: '/tours/mustang-tour' },
            { label: 'Kathmandu & Pokhara Luxury - 6 Days', href: '/tours/kathmandu-pokhara-luxury-escape' },
            { label: 'Nepal Active Adventure - 9 Days', href: '/tours/nepal-adventure-tour' },
            { label: 'Nepal Family Discovery - 8 Days', href: '/tours/nepal-family-discovery' },
            { label: 'Kathmandu Heritage Day Tour - 1 Day', href: '/tours/kathmandu-heritage-day-tour' },
            { label: 'Nagarkot Sunrise & Changu Narayan - 2 Days', href: '/tours/nagarkot-sunrise-changu-narayan-hike' },
          ],
        },
      ],
    },
  },
  {
    label: 'Helicopters',
    href: '/helicopter-tours',
    dropdown: {
      sections: [
        {
          title: 'Helicopter Flights',
          items: [
            { label: 'Everest Base Camp Helicopter Flight', href: '/helicopter-tours/everest-base-camp-helicopter-tour' },
            { label: 'Annapurna Base Camp Helicopter Flight', href: '/helicopter-tours/annapurna-base-camp-helicopter-tour' },
            { label: 'All Helicopter Charters', href: '/helicopter-tours' },
          ],
        },
      ],
    },
  },
  {
    label: 'Travel Guide',
    href: '/travel-guide',
    dropdown: {
      sections: [
        {
          title: 'Planning & Preparation',
          items: [
            { label: 'Choosing the Right Nepal Trek', href: '/travel-guide/choosing-a-trek-in-nepal' },
            { label: 'Altitude & Acclimatization Guide', href: '/travel-guide/altitude-sickness-explained' },
            { label: 'Teahouse Packing Checklist', href: '/travel-guide/what-to-pack-for-a-teahouse-trek' },
            { label: 'Risk-Free Booking & Protection', href: '/about/risk-free-booking' },
            { label: 'Current Trail & Weather Alerts', href: '/about/alerts' },
            { label: 'All Travel Articles', href: '/travel-guide' },
          ],
        },
      ],
    },
  },
  {
    label: 'About Us',
    href: '/about',
    dropdown: {
      sections: [
        {
          title: 'Company & Policies',
          items: [
            { label: 'Meet Our Team', href: '/about/our-team' },
            { label: 'Travel Alerts', href: '/about/alerts' },
            { label: 'Booking Terms & Conditions', href: '/policies/booking-terms' },
            { label: 'How to Book Your Trip', href: '/about/how-to-book' },
            { label: 'Privacy Policy', href: '/policies/privacy-policy' },
            { label: 'Responsible & Sustainable Travel', href: '/about/sustainable-tourism' },
            { label: 'Licences & Legal Documents', href: '/about/legal-documents' },
            { label: 'Risk-Free Booking Guarantee', href: '/about/risk-free-booking' },
            { label: 'Guest Reviews', href: '/about/reviews' },
            { label: 'Why Travel With Us', href: '/about/why-nht' },
          ],
        },
      ],
    },
  },
  {
    label: 'Contact',
    href: '/contact',
  },
]

export const INQUIRY_HREF = '/contact#inquiry-form'
export const WHATSAPP_NUMBER = '+9779742557228'
export const WHATSAPP_DISPLAY = '+977 9742557228'
export const WHATSAPP_URL = `https://wa.me/9779742557228?text=${encodeURIComponent('Hello The Next Horizon team, I would like to inquire about trekking in Nepal.')}`
