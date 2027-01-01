export type AboutSubpageSection = {
  heading: string
  body?: string[]
  bullets?: string[]
  cards?: { title: string; subtitle?: string; text: string; image?: string; slug?: string }[]
}

export type AboutSubpage = {
  slug: string
  title: string
  eyebrow: string
  intro: string
  sections: AboutSubpageSection[]
}

export const ABOUT_SUBPAGES: Record<string, AboutSubpage> = {
  'our-team': {
    slug: 'our-team',
    title: 'Our Team',
    eyebrow: 'People on the trail',
    intro:
      'Licensed Himalayan trekking guides, altitude-trained expedition leaders, and Kathmandu trip planners who know every pass, teahouse, and weather window firsthand.',
    sections: [
      {
        heading: 'Founder',
        cards: [
          {
            slug: 'shankar-rimal',
            title: 'Shankar Rimal',
            subtitle: 'Founder',
            text: 'Shankar Rimal is the Founder of The Next Horizon Trails. An accomplished entrepreneur based in Japan and a well-known figure in the Non-Resident Nepali (NRN) community, he brings international business perspective and strong community leadership to the company. His connection to Nepal’s mountains began in his early twenties, when he gained firsthand experience in the tourism field while exploring both the Everest and Annapurna regions. Combining that early Himalayan experience with his global business background, he guides The Next Horizon Trails with a focus on authentic hospitality, trust, and meaningful adventures across Nepal.',
          },
        ],
      },
      {
        heading: 'Co-Founders',
        cards: [
          {
            slug: 'kusal-rimal',
            title: 'Kusal Rimal',
            subtitle: 'Co-Founder',
            image: '/team/kusal-rimal.jpg?v=2',
            text: 'Co-founded The Next Horizon with a vision to blend Nepal’s authentic Himalayan hospitality with modern digital planning, clear communication, and transparent travel experiences. He thinks of every journey from a traveller’s perspective - combining technology, thoughtful itinerary design, and local knowledge to make trekking in Nepal effortless, trustworthy, and deeply memorable.',
          },
          {
            slug: 'aanand-rimal',
            title: 'Aanand Rimal',
            subtitle: 'Co-Founder & Head of Technology',
            image: '/team/aanand-rimal.jpg',
            text: 'Co-Founder leading the technical foundation of The Next Horizon. He builds and maintains the digital platform, streamlining online inquiries, trip discovery, and reliable systems so travellers can explore itineraries and connect with our team seamlessly from anywhere in the world.',
          },
          {
            slug: 'nabaraj-banjara',
            title: 'Nabaraj Banjara',
            subtitle: 'Co-Founder & Head of Finance',
            image: '/team/nabaraj-banjara.jpg',
            text: 'Co-Founder bringing strong communication skills and sound financial expertise to The Next Horizon. He focuses on fair, transparent pricing, careful trip budgeting, and clear, responsive communication with guests - making sure every traveller receives honest value with no hidden costs from first inquiry to final departure.',
          },
        ],
      },
      {
        heading: 'Senior Advisors',
        cards: [
          {
            slug: 'bhimsen-prasad-rimal',
            title: 'Bhimsen Prasad Rimal',
            subtitle: 'Senior Advisor & Hospitality Partner',
            image: '/team/bhimsen-prasad-rimal.jpg',
            text: 'With over 25 years of hands-on experience in Nepal’s tourism industry, Bhimsen Prasad Rimal brings deep Himalayan wisdom and authentic Khumbu hospitality as Senior Advisor & Hospitality Partner. Starting from the ground up as a porter and trekking guide, he developed firsthand knowledge of the mountains, local communities, and what trekkers truly need on the trail. Today, he owns two well-known lodges in Lukla - Hotel Ganesh Himal Lukla and The Nest at Lukla - offering valued operational guidance and warm mountain hospitality to travellers across the Everest region.',
          },
        ],
      },
      {
        heading: 'Our Guides',
        body: [
          'Every journey with The Next Horizon is led by government-licensed Nepali guides trained in high-altitude safety, local culture, and flexible pacing.',
        ],
        cards: [
          {
            title: 'Senior Trekking Guides',
            subtitle: 'NMA & Government Licensed',
            image: '/api/media/file/ebc_hero.webp',
            text: 'Trained in high-altitude first aid, Wilderness First Responder protocols, and safe pacing above 4,000 m across Everest, Annapurna, Langtang, and Manaslu.',
          },
          {
            title: 'Expedition & Climbing Guides',
            subtitle: '6,000 m+ Peak Specialists',
            image: '/api/media/file/ac_thorong-1.webp',
            text: 'Experienced Sherpa climbing leaders for Island Peak, Mera Peak, Lobuche East, and technical Himalayan passes.',
          },
          {
            title: 'Cultural & Heritage Guides',
            subtitle: 'Kathmandu, Pokhara & Chitwan',
            image: '/api/media/file/abc_chhomrong.webp',
            text: 'Licensed city and wildlife specialists bringing Nepal’s UNESCO heritage sites, monasteries, and national parks to life.',
          },
          {
            title: 'Porters & Mountain Crew',
            subtitle: 'Fair-Wage & Insured',
            image: '/api/media/file/ac_yak-1.webp',
            text: 'Properly equipped, insured, and fairly compensated mountain staff with strict weight limits on every trek.',
          },
        ],
      },
      {
        heading: 'Kathmandu Trip Planners',
        body: [
          'Behind every trek is our Kathmandu office handling TIMS and conservation permits, domestic flights, helicopter backups, and 24/7 WhatsApp support from airport pickup to departure.',
        ],
      },
    ],
  },
  'how-to-book': {
    slug: 'how-to-book',
    title: 'How to Book a Trip with NHT',
    eyebrow: 'Simple booking process',
    intro:
      'From choosing your route to landing in Kathmandu - reserve online with a 20% deposit and pay the remaining 80% on arrival in Nepal.',
    sections: [
      {
        heading: 'Four straightforward steps',
        cards: [
          {
            title: '1. Choose or customise your route',
            subtitle: 'Standard, Comfort or Luxury',
            text: 'Select any trek, tour, or helicopter trip and choose your preferred tier, group size, and private departure date - or ask us to tailor the itinerary.',
          },
          {
            title: '2. Reserve online or request a quote',
            subtitle: 'Reply within 24 hours',
            text: 'Submit your booking request at /book for an instant NHT-YYYY-XXXX reference, or email info@thenexthorizontrails.com for a clear day-by-day plan with zero hidden fees.',
          },
          {
            title: '3. Confirm with a 20% deposit',
            subtitle: 'SWIFT Bank Wire / Wise / Invoice',
            text: 'Once we confirm availability, send your 20% deposit via International Bank Transfer (SWIFT to Sanima Bank Limited, Nepal), Wise, or our official PDF invoice. Your remaining 80% balance is payable on arrival in Kathmandu.',
          },
          {
            title: '4. Arrive in Kathmandu',
            subtitle: 'Airport pickup included',
            text: 'We greet you at Tribhuvan International Airport, brief you with your licensed guide, finalize permits and domestic flights, and support you 24/7 via WhatsApp.',
          },
        ],
      },
    ],
  },
  'sustainable-tourism': {
    slug: 'sustainable-tourism',
    title: 'Sustainable Tourism',
    eyebrow: 'Responsible travel',
    intro:
      'Protecting fragile Himalayan ecosystems and supporting mountain communities through fair porter welfare, low-impact trekking, and local partnerships.',
    sections: [
      {
        heading: 'Our commitments on every expedition',
        bullets: [
          'Fair wages, full medical & rescue insurance, and warm alpine gear for every guide and porter.',
          'Strict adherence to IPPG (International Porter Protection Group) load limits.',
          'Zero single-use plastic bottle policy—promoting safe water purification and reusable bottles along the trail.',
          'Supporting locally owned family teahouses, homestays, and conservation initiatives across rural Nepal.',
          'Leave No Trace practices: all non-biodegradable expedition waste is carried back to Kathmandu.',
        ],
      },
    ],
  },
  'risk-free-booking': {
    slug: 'risk-free-booking',
    title: 'Risk Free Booking Policy',
    eyebrow: 'Book with confidence',
    intro:
      'Plans change—and mountain weather can be unpredictable. Our flexible booking policy protects your deposit and dates.',
    sections: [
      {
        heading: 'Flexible rescheduling & transparent terms',
        bullets: [
          'Free date changes: Reschedule your trek up to 30 days before departure with no amendment fee.',
          'Lifetime deposit protection: If unforeseen circumstances prevent travel, your deposit remains valid as credit toward any future departure.',
          'Weather & flight contingency: If Lukla flights are delayed or cancelled due to weather, our team coordinates alternative routing or helicopter options seamlessly.',
          'Clear refund rules: Straightforward cancellation timelines without hidden administrative deductions.',
        ],
      },
    ],
  },
  reviews: {
    slug: 'reviews',
    title: 'Traveller Reviews',
    eyebrow: 'Verified experiences',
    intro:
      'Honest feedback from trekkers and travellers who explored Everest, Annapurna, Manaslu, Langtang, and Kathmandu Valley with our team.',
    sections: [],
  },
  'why-nht': {
    slug: 'why-nht',
    title: 'Why NHT? Learn More',
    eyebrow: 'The Next Horizon difference',
    intro:
      'Why trekkers from around the world choose The Next Horizon (NHT) for safe, personal, and deeply authentic journeys in Nepal.',
    sections: [
      {
        heading: 'Built around safety, honesty, and local knowledge',
        cards: [
          {
            title: '100% Nepal-Based Operations',
            subtitle: 'No middleman markups',
            text: 'You plan directly with the people running your trek in Kathmandu—meaning better value and direct local impact.',
          },
          {
            title: 'Safety-First Acclimatisation',
            subtitle: 'Pulse oximeters & buffer days',
            text: 'We never rush altitude. Every itinerary includes proper acclimatisation days and trained guides.',
          },
          {
            title: 'Private & Small-Group Flexibility',
            subtitle: 'Walk at your own pace',
            text: 'Every trip can be tailored as a private departure on your preferred dates, comfort level, and walking speed.',
          },
          {
            title: '24/7 On-Ground Support',
            subtitle: 'From landing to departure',
            text: 'Direct WhatsApp and emergency operations support throughout your entire stay in Nepal.',
          },
        ],
      },
    ],
  },
}

export const ABOUT_SUBPAGE_SLUGS = Object.keys(ABOUT_SUBPAGES)
