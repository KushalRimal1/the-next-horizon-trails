export type CategoryInfo = {
  slug: string
  title: string
  shortTitle: string
  tagline: string
  description: string
  heroImageKey?: string
  highlights: string[]
  bestSeason: string
  difficulty: string
  durationRange: string
  maxAltitude?: string
  kind: 'trekking' | 'tours' | 'helicopter' | 'adventure' | 'special'
  badge?: string
  filter: {
    destinationSlugs?: string[]
    styles?: string[]
    kinds?: ('treks' | 'tours' | 'helicopter-tours')[]
    maxDays?: number
    minDays?: number
    featuredOnly?: boolean
  }
}

export const CATEGORIES: CategoryInfo[] = [
  {
    slug: 'trekking-in-nepal',
    title: 'Trekking in Nepal',
    shortTitle: 'All Nepal Treks',
    tagline:
      'World-renowned trails across sacred peaks, alpine valleys, and ancient mountain communities.',
    description:
      'From the towering heights of the Khumbu to the lush rhododendron forests of the Annapurnas, Nepal offers the most rewarding trekking terrain on Earth. Our journeys are led by licensed local guides, prioritize gradual acclimatization, and provide authentic teahouse hospitality.',
    heroImageKey: 'ebc_hero',
    highlights: [
      'Iconic trails including Everest Base Camp, Annapurna Circuit, and Manaslu',
      'Panoramic sunrise views over 8,000-meter Himalayan giants',
      'Warm hospitality in family-run Himalayan teahouses',
      'Certified English-speaking guides and insured local porters',
    ],
    bestSeason: 'Spring (Mar–May) & Autumn (Sep–Nov)',
    difficulty: 'Moderate to Strenuous',
    durationRange: '7 to 21 Days',
    maxAltitude: '5,545 m (Kala Patthar)',
    kind: 'trekking',
    badge: 'Signature Adventures',
    filter: { kinds: ['treks'] },
  },
  {
    slug: 'everest-region-treks',
    title: 'Everest Region Treks',
    shortTitle: 'Everest Region',
    tagline:
      'Stand in the shadow of Mount Everest (8,848 m) and walk through legendary Sherpa homelands.',
    description:
      'The Khumbu region is the pinnacle of alpine trekking. Walk through fragrant pine forests, cross soaring suspension bridges draped with prayer flags, visit centuries-old Buddhist monasteries like Tengboche, and stand at the foot of the world’s tallest summit.',
    heroImageKey: 'ebc_hero',
    highlights: [
      'Stand at legendary Everest Base Camp (5,364 m) beside the Khumbu Icefall',
      'Breathtaking sunrise over Everest, Lhotse, and Nuptse from Kala Patthar (5,545 m)',
      'Explore Namche Bazaar, the vibrant cultural hub of the Sherpa people',
      'Dramatic scenic mountain flights to and from Lukla Airport',
    ],
    bestSeason: 'March to May & October to December',
    difficulty: 'Challenging',
    durationRange: '12 to 18 Days',
    maxAltitude: '5,545 m',
    kind: 'trekking',
    badge: 'World Icon',
    filter: { kinds: ['treks', 'helicopter-tours'], destinationSlugs: ['everest'] },
  },
  {
    slug: 'annapurna-region-treks',
    title: 'Annapurna Region Treks',
    shortTitle: 'Annapurna Region',
    tagline:
      'Spectacular biodiversity, sacred glacial amphitheaters, and classic high mountain passes.',
    description:
      'Renowned for its sheer variety of landscapes, the Annapurna conservation area sweeps from subtropical river valleys to arid trans-Himalayan plateaus. Trek to the natural stone amphitheater of Annapurna Base Camp or traverse the famed Thorong La Pass.',
    heroImageKey: 'abc_hero',
    highlights: [
      '360-degree Himalayan amphitheater inside the Annapurna Sanctuary',
      'Iconic golden sunrise over Dhaulagiri and Annapurna from Poon Hill',
      'Cross the challenging Thorong La Pass at 5,416 meters',
      'Traditional Gurung and Magar stone villages with rich hospitality',
    ],
    bestSeason: 'March to May & September to November',
    difficulty: 'Moderate to Challenging',
    durationRange: '5 to 18 Days',
    maxAltitude: '5,416 m (Thorong La)',
    kind: 'trekking',
    badge: 'Most Popular',
    filter: { kinds: ['treks', 'helicopter-tours'], destinationSlugs: ['annapurna'] },
  },
  {
    slug: 'langtang-region-treks',
    title: 'Langtang Region Treks',
    shortTitle: 'Langtang Region',
    tagline:
      'The valley of glaciers, ancient Tamang heritage, and serene high-altitude yak pastures.',
    description:
      'Located directly north of Kathmandu, Langtang Valley is one of Nepal’s most accessible yet unspoiled trekking areas. It features soaring granite peaks, sacred high-altitude alpine lakes, and resilient Tamang communities whose culture is deeply intertwined with Tibetan Buddhism.',
    heroImageKey: 'd_langtang',
    highlights: [
      'Panoramic 360-degree vistas of Langtang Lirung from Kyanjin Ri (4,773 m)',
      'Rich Tamang Buddhist culture, prayer wheels, and ancient mani walls',
      'Fresh artisanal yak cheese tasting at historic Kyanjin Gompa',
      'Convenient ground access directly from Kathmandu without domestic flights',
    ],
    bestSeason: 'March to May & October to November',
    difficulty: 'Moderate',
    durationRange: '8 to 11 Days',
    maxAltitude: '4,773 m (Kyanjin Ri)',
    kind: 'trekking',
    badge: 'Close to Capital',
    filter: { kinds: ['treks'], destinationSlugs: ['langtang'] },
  },
  {
    slug: 'manaslu-region-treks',
    title: 'Manaslu Region Treks',
    shortTitle: 'Manaslu Region',
    tagline:
      'Remote, restricted-area trekking around the world’s eighth highest mountain (8,163 m).',
    description:
      'The Manaslu Circuit is one of Nepal’s premier wild treks. Free from commercial overcrowding, this trail circuits Mount Manaslu through dramatic gorges of the Budhi Gandaki, untouched Tibetan-style mountain villages, and across the rugged Larkya La Pass.',
    heroImageKey: 'd_manaslu',
    highlights: [
      'Cross the wild, snow-blanketed Larkya La Pass at 5,106 meters',
      'Authentic Tibetan-Buddhist culture preserved across centuries in Samagaon',
      'Untouched wilderness and dramatic Budhi Gandaki river gorges',
      'Restricted-area protection ensuring quiet, pristine mountain trails',
    ],
    bestSeason: 'March to May & late September to November',
    difficulty: 'Challenging to Strenuous',
    durationRange: '14 to 18 Days',
    maxAltitude: '5,106 m (Larkya La)',
    kind: 'trekking',
    badge: 'Off the Beaten Path',
    filter: { kinds: ['treks'], destinationSlugs: ['manaslu'] },
  },
  {
    slug: 'cultural-historical-tours',
    title: 'Cultural and Historical Tours',
    shortTitle: 'Cultural & Heritage Tours',
    tagline:
      'UNESCO World Heritage monuments, sacred temples, living traditions, and timeless art.',
    description:
      'Nepal’s rich cultural tapestry spans thousands of years. Explore the intricately carved medieval courtyards of Patan and Bhaktapur, spin prayer wheels at sacred Buddhist stupas, and immerse yourself in the living heritage of ancient Newari traditions.',
    heroImageKey: 'd_kathmandu',
    highlights: [
      'UNESCO World Heritage monuments of Kathmandu, Bhaktapur, and Patan',
      'Sunrise over the sacred Boudhanath and Swayambhunath Buddhist stupas',
      'Ancient pilgrimage temples including Pashupatinath and Changunarayan',
      'Insightful guided lectures by licensed cultural heritage experts',
    ],
    bestSeason: 'Year-Round (Best Oct–Apr)',
    difficulty: 'Easy',
    durationRange: '3 to 10 Days',
    maxAltitude: '1,400 m',
    kind: 'tours',
    badge: 'UNESCO Heritage',
    filter: { kinds: ['tours'], styles: ['cultural', 'city', 'pilgrimage'] },
  },
  {
    slug: 'adventure-activities',
    title: 'Adventure Activities in Nepal',
    shortTitle: 'Adventure Sports',
    tagline: 'Adrenaline rushes from whitewater rapids and deep canyon ziplines to paragliding.',
    description:
      'Nepal is the ultimate adventure playground. Combine high-altitude trekking with heart-pounding adventure sports: tandem paragliding over Phewa Lake, thrilling whitewater rafting down glacial Himalayan rivers, and mountain biking through alpine forests.',
    heroImageKey: 'd_pokhara',
    highlights: [
      'Tandem paragliding with panoramic views of the Annapurna range in Pokhara',
      'Rafting and kayaking on Himalayan glacial rivers (Trisuli, Bhote Koshi)',
      'Ultralight mountain flights and bungee jumping over wild canyons',
      'Expert certified adventure instructors and international safety gear',
    ],
    bestSeason: 'September to May',
    difficulty: 'Moderate',
    durationRange: '1 to 5 Days',
    maxAltitude: '2,500 m',
    kind: 'adventure',
    badge: 'Pure Adrenaline',
    filter: { kinds: ['tours', 'treks'], destinationSlugs: ['pokhara', 'kathmandu-valley'] },
  },
  {
    slug: 'peak-climbing',
    title: 'Trekking Peak Climbing',
    shortTitle: 'Peak Climbing',
    tagline:
      'Step beyond trekking and stand on real Himalayan summits between 6,000 and 6,500 meters.',
    description:
      'Ideal for ambitious trekkers seeking their first mountaineering experience, Nepal’s trekking peaks offer a non-technical yet exhilarating alpine climb. Under the mentorship of certified Sherpa UIAGM/NNMGA climbing guides, gain basic crampon and fixed-rope skills before summit day.',
    heroImageKey: 'ebc_hero',
    highlights: [
      'Summits including Island Peak (6,189 m), Mera Peak (6,476 m), and Lobuche East',
      'Hands-on snowcraft, glacier travel, and fixed-line training at base camp',
      'Full expedition climbing gear, tents, hot meals, and high-altitude Sherpa support',
      'Peerless 360-degree panoramas of multiple 8,000-meter Himalayan summits',
    ],
    bestSeason: 'April to May & October to November',
    difficulty: 'Strenuous / Alpine',
    durationRange: '16 to 21 Days',
    maxAltitude: '6,476 m',
    kind: 'adventure',
    badge: 'Summit Adventures',
    filter: { kinds: ['treks'], destinationSlugs: ['everest', 'annapurna'] },
  },
  {
    slug: 'helicopter-tours',
    title: 'Helicopter Tours in Nepal',
    shortTitle: 'Helicopter Tours',
    tagline:
      'Soar above towering peaks and land at Everest or Annapurna Base Camp in single-day comfort.',
    description:
      'Experience the grandeur of the highest mountain ranges without weeks of strenuous trekking. Our helicopter tours provide guaranteed window seats, landing at landmark viewpoints like Kala Patthar or Annapurna Base Camp, and gourmet mountain breakfasts.',
    heroImageKey: 'd_everest',
    highlights: [
      'Fly directly from Kathmandu to Everest Base Camp & Kala Patthar in a single morning',
      'Champagne breakfast overlooking Mount Everest at the famous Hotel Everest View',
      'Annapurna Base Camp scenic flight landing directly in the Sanctuary',
      'Modern Airbus H125 / AS350 helicopters with experienced alpine captains',
    ],
    bestSeason: 'September to May',
    difficulty: 'Easy / Suitable for all ages',
    durationRange: '1 Day (3–5 Hours)',
    maxAltitude: '5,545 m (Kala Patthar)',
    kind: 'helicopter',
    badge: 'Luxury Aviation',
    filter: { kinds: ['helicopter-tours'] },
  },
  {
    slug: 'day-tours-short-hikes',
    title: 'Day Tours and Short Hikes',
    shortTitle: 'Day Tours & Hikes',
    tagline:
      'Convenient one-day explorations, ridge walks, and cultural escapes around Kathmandu and Pokhara.',
    description:
      'Short on time? Discover the beauty of the Himalayas and rich valley heritage on our handcrafted day tours and scenic ridge hikes. Enjoy breathtaking views of mountain sunrises, ancient heritage sites, and traditional countryside life.',
    heroImageKey: 'd_pokhara',
    highlights: [
      'Nagarkot sunrise hike with morning views stretching to the Everest range',
      'Sarangkot sunrise over Machapuchare and the Annapurnas in Pokhara',
      'Kathmandu UNESCO World Heritage private day tour with a local historian',
      'Peace Pagoda walk and private boat cruise on tranquil Phewa Lake',
    ],
    bestSeason: 'Year-Round',
    difficulty: 'Easy to Moderate',
    durationRange: '1 to 3 Days',
    maxAltitude: '2,175 m (Nagarkot)',
    kind: 'tours',
    badge: 'Short & Sweet',
    filter: { kinds: ['tours'], maxDays: 4 },
  },
  {
    slug: 'luxury-travel-packages',
    title: 'Luxury Travel Packages',
    shortTitle: 'Luxury Nepal',
    tagline:
      'Premium boutique mountain lodges, private helicopter transfers, and five-star hospitality.',
    description:
      'Immerse yourself in the magic of Nepal with refined comfort. Experience heritage boutique hotels in Kathmandu, heated luxury wilderness lodges along the Everest trail, scenic private helicopter returns, and fine dining at altitude.',
    heroImageKey: 'ebc_hero',
    highlights: [
      'Stay at prestigious Everest Summit Lodges and Yeti Mountain Homes',
      'Private helicopter transfers avoiding domestic airline delays',
      '5-star heritage hotels including Dwarika’s Hotel in Kathmandu',
      'Dedicated private butler, elite mountain guide, and bespoke gourmet dining',
    ],
    bestSeason: 'October to May',
    difficulty: 'Easy to Moderate',
    durationRange: '7 to 14 Days',
    maxAltitude: '3,880 m',
    kind: 'special',
    badge: 'Premium Comfort',
    filter: {
      kinds: ['treks', 'tours', 'helicopter-tours'],
      destinationSlugs: ['everest', 'annapurna', 'kathmandu-valley'],
    },
  },
  {
    slug: 'customized-private-trips',
    title: 'Customized Private Trips',
    shortTitle: 'Tailor-Made Trips',
    tagline:
      'Design your dream Himalayan adventure tailored to your dates, fitness, and travel interests.',
    description:
      'Every traveler is unique. Whether you want to add extra acclimatization days, combine a trek with a Chitwan wildlife safari, travel with young children, or celebrate a milestone summit, our travel specialists craft 100% personalized itineraries.',
    heroImageKey: 'd_mustang',
    highlights: [
      'Flexible start dates and personalized daily trekking pace',
      'Choose your preferred lodge categories and transportation modes',
      'Combine trekking, cultural sights, wildlife safaris, and helicopter flights',
      'One-on-one consultation with a senior Himalayan travel specialist',
    ],
    bestSeason: 'Customizable Year-Round',
    difficulty: 'Custom / Your Choice',
    durationRange: 'Flexible (3 to 30 Days)',
    maxAltitude: 'Customizable',
    kind: 'special',
    badge: '100% Bespoke',
    filter: { kinds: ['treks', 'tours', 'helicopter-tours'] },
  },
  {
    slug: 'family-group-tours',
    title: 'Family and Group Tours',
    shortTitle: 'Family & Group Trips',
    tagline:
      'Safe, fun, and culturally enriching adventures designed for multi-generational travelers.',
    description:
      'Traveling with family or a group of friends is an unforgettable way to experience Nepal. We design balanced itineraries with gentle hiking stages, captivating wildlife encounters, interactive cultural workshops, and comfortable child-friendly lodges.',
    heroImageKey: 'd_chitwan',
    highlights: [
      'Gentle hiking trails with minimal altitude stress for young travelers and seniors',
      'Safe jeep safaris, canoe rides, and rhino spotting in Chitwan National Park',
      'Interactive pottery, cooking, and cultural workshops in ancient towns',
      'Group discounts and dedicated team support including additional assistants',
    ],
    bestSeason: 'October to April',
    difficulty: 'Easy to Moderate',
    durationRange: '6 to 12 Days',
    maxAltitude: '2,500 m',
    kind: 'special',
    badge: 'All Ages Welcome',
    filter: {
      kinds: ['tours', 'treks'],
      destinationSlugs: ['chitwan', 'pokhara', 'kathmandu-valley', 'annapurna'],
    },
  },
  {
    slug: 'wildlife-nature-tours',
    title: 'Wildlife and Nature Tours',
    shortTitle: 'Wildlife & Safari',
    tagline:
      'One-horned rhinos, Royal Bengal tigers, exotic birdlife, and lush subtropical jungles.',
    description:
      'Beyond its snowy peaks, southern Nepal houses dense subtropical forests recognized as premier wildlife sanctuaries in Asia. Explore Chitwan and Bardia National Parks on guided jungle walks, peaceful river canoes, and open-top jeep safaris.',
    heroImageKey: 'd_chitwan',
    highlights: [
      'Spot the endangered Greater One-horned Rhinoceros in the wild',
      'Chances to track elusive Royal Bengal Tigers with experienced local naturalists',
      'Peaceful river canoeing alongside Gharial crocodiles and exotic kingfishers',
      'Luxury jungle eco-lodges with evening Tharu cultural dance performances',
    ],
    bestSeason: 'October to March (Optimal wildlife spotting)',
    difficulty: 'Easy',
    durationRange: '3 to 7 Days',
    maxAltitude: '415 m (Chitwan)',
    kind: 'tours',
    badge: 'Subtropical Jungle',
    filter: { kinds: ['tours'], styles: ['wildlife'], destinationSlugs: ['chitwan'] },
  },
]

export function getCategoryBySlug(slug: string): CategoryInfo | undefined {
  return CATEGORIES.find((c) => c.slug === slug)
}

import type { TripSummary } from './data'

export function filterTripsForCategory(
  category: CategoryInfo,
  allTrips: TripSummary[],
): TripSummary[] {
  const f = category.filter
  let matches = allTrips.filter((t) => {
    if (f.kinds?.length && !f.kinds.includes(t.kind)) return false
    if (f.destinationSlugs?.length && !f.destinationSlugs.includes(t.destination)) return false
    if (f.styles?.length && !f.styles.includes(t.style)) return false
    if (f.maxDays && t.durationDays > f.maxDays) return false
    if (f.minDays && t.durationDays < f.minDays) return false
    return true
  })

  // If filtered result is too sparse, supplement with general category matches
  if (matches.length === 0) {
    if (category.kind === 'trekking') {
      matches = allTrips.filter((t) => t.kind === 'treks')
    } else if (category.kind === 'helicopter') {
      matches = allTrips.filter((t) => t.kind === 'helicopter-tours')
    } else if (category.kind === 'tours') {
      matches = allTrips.filter((t) => t.kind === 'tours')
    } else {
      matches = allTrips.slice(0, 6)
    }
  }

  return matches
}
