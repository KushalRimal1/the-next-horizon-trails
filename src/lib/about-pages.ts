export type AboutSubpageSection = {
  heading: string
  body?: string[]
  bullets?: string[]
  cards?: { title: string; subtitle?: string; text: string; image?: string }[]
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
        heading: 'Senior Advisor & Mentor',
        body: [
          'Guided by over two decades of firsthand Himalayan experience, our advisory leadership bridges Nepal’s rich trekking heritage with modern guest hospitality.',
        ],
        cards: [
          {
            title: 'Bhimsen Prasad Rimal',
            subtitle: 'Chief Advisor & Senior Himalayan Mentor',
            image: '/team/bhimsen-prasad-rimal.jpg',
            text: 'With over 25 years of hands-on experience in Nepal’s tourism industry, Bhimsen Prasad Rimal’s journey reflects the true spirit of the Himalayas. Starting from the ground up as a porter and trekking guide, he built deep firsthand knowledge of the mountains, local communities, and what trekkers truly need on the trail. Today, he is the owner of two renowned lodges in Lukla - The Nest at Lukla and Hotel Ganesh Himal Lukla - bringing decades of authentic Khumbu hospitality, operational wisdom, and unwavering commitment to guest care to The Next Horizon.',
          },
          {
            title: 'On the Trail with Guests',
            subtitle: '25+ Years of Field Leadership',
            image: '/team/himalayan-expedition-crew.webp',
            text: 'From high Himalayan passes to remote Sherpa villages, Bhimsen has spent decades leading international trekkers safely through Nepal’s mountains - building lasting friendships, trusted local networks, and a deep culture of genuine hospitality.',
          },
          {
            title: 'High-Altitude Lakes & Passes',
            subtitle: 'Real Himalayan Expeditions',
            image: '/team/frozen-alpine-lake.webp',
            text: 'Every route we guide is shaped by real seasons spent above 4,000 metres - understanding frozen alpine crossings, shifting weather windows, and safe acclimatisation so every guest experiences Nepal’s wildest beauty with confidence.',
          },
        ],
      },
      {
        heading: 'Leadership Team',
        body: [
          'The Next Horizon (NHT) is led by a dedicated Nepali team combining Himalayan hospitality, transparent financial stewardship, and modern technology so travellers experience Nepal with care, safety, and honesty.',
        ],
        cards: [
          {
            title: 'Kusal Rimal',
            subtitle: 'Founder & Managing Director',
            image: '/team/kusal-rimal.jpg?v=2',
            text: 'Founded The Next Horizon with a vision to blend Nepal’s authentic Himalayan hospitality with modern digital planning, clear communication, and transparent travel experiences. He thinks of every journey from a traveller’s perspective - combining technology, thoughtful itinerary design, and local knowledge to make trekking in Nepal effortless, trustworthy, and deeply memorable.',
          },
          {
            title: 'Aanand Rimal',
            subtitle: 'Co-Founder & Head of Technology',
            image: '/team/aanand-rimal.jpg',
            text: 'Co-Founder leading the technical foundation of The Next Horizon. He builds and maintains the digital platform, streamlining online inquiries, trip discovery, and reliable systems so travellers can explore itineraries and connect with our team seamlessly from anywhere in the world.',
          },
          {
            title: 'Nabaraj Banjara',
            subtitle: 'Co-Founder & Head of Finance',
            image: '/team/nabaraj-banjara.jpg',
            text: 'Co-Founder bringing strong communication skills and sound financial expertise to The Next Horizon. He focuses on fair, transparent pricing, careful trip budgeting, and clear, responsive communication with guests - making sure every traveller receives honest value with no hidden costs from first inquiry to final departure.',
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
  alerts: {
    slug: 'alerts',
    title: 'Travel & Trail Alerts',
    eyebrow: 'Live advisories',
    intro:
      'Current updates on Lukla flight operations, seasonal trail conditions, permit rules, and Himalayan weather advisories.',
    sections: [
      {
        heading: 'Current Nepal Trekking Advisories',
        cards: [
          {
            title: 'Lukla Flights (Ramechhap / Manthali Diversion)',
            subtitle: 'Peak Spring & Autumn Seasons',
            text: 'During peak trekking months (March–May & October–November), most Lukla flights operate from Manthali Airport (Ramechhap), a 4–5 hour drive from Kathmandu. Private transfers or helicopter upgrades are arranged automatically.',
          },
          {
            title: 'TIMS & Restricted Area Permits',
            subtitle: 'Mandatory Guide Rule',
            text: 'Trekking in national parks and restricted regions (Manaslu, Upper Mustang, Nar Phu) requires a licensed guide and registered agency permit. NHT handles all permit paperwork prior to arrival.',
          },
          {
            title: 'Weather & Pass Monitoring',
            subtitle: 'Thorong La, Larkya La & Cho La',
            text: 'Our operations desk monitors daily trail snow and wind reports across high passes and adjusts acclimatisation or buffer days proactively.',
          },
        ],
      },
    ],
  },
  'how-to-book': {
    slug: 'how-to-book',
    title: 'How to Book a Trip with NHT',
    eyebrow: 'Simple booking process',
    intro:
      'From initial inquiry to landing in Kathmandu—here is how booking a private or small-group journey with The Next Horizon works.',
    sections: [
      {
        heading: 'Four straightforward steps',
        cards: [
          {
            title: '1. Choose or customise your route',
            subtitle: 'Private or Group',
            text: 'Select a trek, tour, or helicopter trip—or tell us your dates, fitness level, and interests so we can tailor the itinerary.',
          },
          {
            title: '2. Receive your detailed quote',
            subtitle: 'Within 24 hours',
            text: 'We send a clear day-by-day plan, transparent pricing, inclusions/exclusions, and flight/hotel options with zero hidden fees.',
          },
          {
            title: '3. Confirm with a deposit',
            subtitle: 'Flexible & Protected',
            text: 'Lock in your departure dates, permits, and domestic flights with a booking deposit. The remaining balance is payable upon arrival or before departure.',
          },
          {
            title: '4. Arrive in Kathmandu',
            subtitle: 'Airport pickup included',
            text: 'We meet you at Tribhuvan International Airport, brief you with your guide, verify gear, and handle every detail from day one.',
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
  'legal-documents': {
    slug: 'legal-documents',
    title: 'Legal Documents',
    eyebrow: 'Licensing & registration',
    intro:
      'The Next Horizon operates as a fully licensed, government-registered trekking and tour operator in Nepal.',
    sections: [
      {
        heading: 'Official Registrations & Affiliations',
        body: [
          'Travelling with a licensed local agency ensures your permits, domestic flights, and high-altitude rescue coordination are legally protected.',
        ],
        cards: [
          {
            title: 'Ministry of Culture, Tourism & Civil Aviation',
            subtitle: 'Department of Tourism, Nepal',
            text: 'Licensed to operate trekking, mountaineering, and cultural tour packages across Nepal.',
          },
          {
            title: 'TAAN Member',
            subtitle: 'Trekking Agencies’ Association of Nepal',
            text: 'Active member adhering to national trekking safety and ethical employment standards.',
          },
          {
            title: 'NMA Affiliated',
            subtitle: 'Nepal Mountaineering Association',
            text: 'Authorised to arrange trekking peak permits (Island Peak, Mera Peak, Lobuche, Pisang) and climbing guides.',
          },
          {
            title: 'Office of the Company Registrar & Tax Clearance',
            subtitle: 'Government of Nepal',
            text: 'Registered private limited company with up-to-date VAT/PAN compliance and commercial liability.',
          },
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
