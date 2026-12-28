/**
 * One-off content upgrade for the redesigned website.
 *
 *   npm run payload run src/scripts/enhance-content.ts
 *
 * It is safe to run more than once: categories and trips are matched by slug
 * and updated instead of duplicated. Existing trips, articles and images are
 * preserved; only the new marketing fields are filled in.
 */
import config from '@payload-config'
import { getPayload } from 'payload'
import { rt } from '@/seed/lexical'

const ctx = { disableRevalidate: true }

const seed = async () => {
  const payload = await getPayload({ config })

  // ── Images ────────────────────────────────────────────────────────────────
  const media = await payload.find({ collection: 'media', limit: 500, depth: 0, overrideAccess: true })
  const image = (key: string): number | undefined => {
    const doc = media.docs.find((m) => String(m.filename || '').replace(/\.[a-z0-9]+$/i, '') === key)
    return doc?.id as number | undefined
  }

  const destinations = await payload.find({
    collection: 'destinations',
    limit: 100,
    depth: 0,
    overrideAccess: true,
  })
  const destination = (slug: string) =>
    destinations.docs.find((d) => d.slug === slug)?.id as number | undefined

  // ── Categories ────────────────────────────────────────────────────────────
  const categoryContent = [
    {
      slug: 'trekking-in-nepal',
      name: 'Trekking in Nepal',
      tagline: 'Long trails, high passes and village life',
      intro:
        'Nepal is a country made for walking. Choose a classic Himalayan trail, then let us shape the pace, dates and support around you.',
      kind: 'collection',
      navGroup: 'trekking',
      image: 'ebc_hero',
      hero: 'ac_hero',
      order: 10,
      featured: true,
      description: rt(
        'Nepal holds some of the world’s most rewarding walking. The trails here are not only about summits: they run through Sherpa and Tamang villages, beside prayer flags and glacial rivers, and into forests that change with every ridge.',
        'Our treks range from the high drama of Everest and Annapurna to the quieter valleys of Langtang and Manaslu. Each itinerary includes time to adjust to altitude, honest walking times and a clear list of what is and is not included.',
        { h3: 'How to choose' },
        'Three questions narrow it down quickly: how many days you have, how high you want to sleep, and whether you prefer a well-known route or a quieter one. Tell us those three things and we will shortlist the right trails.',
      ),
      highlights: [
        'Everest, Annapurna, Langtang and Manaslu regions',
        'Private departures and small-group options',
        'Altitudes, walking times and seasons explained clearly',
      ],
      faqs: [
        {
          question: 'How fit do I need to be for a Nepal trek?',
          answer:
            'Most treks ask for five to seven hours of walking on uneven trails, several days in a row. If you can walk regularly for a few months before you travel, you will enjoy the trip far more. Tell us your current routine and we will match the trail to it.',
        },
        {
          question: 'Can I trek privately?',
          answer:
            'Yes. Most of our treks can run as a private journey on your chosen dates, with your own guide and porter support. We also help travellers join small groups where that is a better fit.',
        },
      ],
    },
    {
      slug: 'everest-region-treks',
      name: 'Everest Region Treks',
      tagline: 'Khumbu, Sherpa culture and the roof of the world',
      intro:
        'Follow the Dudh Koshi into the Khumbu, where Sherpa villages sit beneath Everest, Lhotse and Ama Dablam.',
      kind: 'region',
      navGroup: 'trekking',
      image: 'ebc_sunset',
      hero: 'ebc_hero',
      order: 20,
      featured: true,
      description: rt(
        'The Everest region, or Khumbu, is the homeland of the Sherpa people and the gateway to the world’s highest mountain. The classic trail passes through Namche Bazaar and Tengboche before climbing toward Everest Base Camp and Kala Patthar.',
        'It is a high-altitude journey. We build in acclimatisation days, keep the daily plan flexible and make sure you understand the early signs of altitude sickness before you go.',
      ),
      highlights: [
        'Everest Base Camp and Kala Patthar',
        'Namche Bazaar and Tengboche Monastery',
        'Mountain flights to Lukla',
        'Scenic helicopter options for shorter trips',
      ],
      faqs: [
        {
          question: 'Which Everest trek is right for me?',
          answer:
            'The full Everest Base Camp trek is best if you have two weeks and want the classic experience. Shorter options use helicopters or follow lower trails for views without the highest altitudes. We will explain the trade-offs before you book.',
        },
      ],
    },
    {
      slug: 'annapurna-region-treks',
      name: 'Annapurna Region Treks',
      tagline: 'Rhododendron forests, Gurung villages and giant peaks',
      intro:
        'Walk through Nepal’s most varied mountain landscape, from Poon Hill sunrises to the amphitheatre of Annapurna Base Camp.',
      kind: 'region',
      navGroup: 'trekking',
      image: 'abc_pano',
      hero: 'abc_hero',
      order: 30,
      featured: true,
      description: rt(
        'The Annapurna region packs an extraordinary range of landscapes into a short distance: terraced fields, rhododendron forest, hot springs, high desert and the deep basin of the Annapurna Sanctuary.',
        'The Annapurna Base Camp trek is the gentler classic. The Annapurna Circuit crosses the Thorong La and is a bigger commitment. Both reward travellers who take the walking seriously and leave room for weather and rest.',
      ),
      highlights: [
        'Poon Hill sunrise over Dhaulagiri and Annapurna',
        'Annapurna Sanctuary and Base Camp',
        'Thorong La on the Annapurna Circuit',
        'Gurung and Magar village culture',
      ],
    },
    {
      slug: 'langtang-region-treks',
      name: 'Langtang Region Treks',
      tagline: 'Close to Kathmandu, far from the crowds',
      intro:
        'A short drive from the capital leads to glacial valleys, Tamang villages and some of Nepal’s most accessible high mountain scenery.',
      kind: 'region',
      navGroup: 'trekking',
      image: 'lt_kyanjin',
      hero: 'lt_hero',
      order: 40,
      featured: true,
      description: rt(
        'Langtang is the valley on Kathmandu’s doorstep. The trail follows the Langtang Khola through forests and Tamang settlements to Kyanjin Gompa, with views of Langtang Lirung and the surrounding peaks.',
        'Because there are no domestic flights, the journey is simpler and often cheaper than Everest or Annapurna. It is a good choice for a first Himalayan trek or for travellers with a little less time.',
      ),
      highlights: [
        'Tamang villages and monastery life',
        'Kyanjin Gompa and cheese factory',
        'Rhododendron forest in spring',
        'No domestic flights needed',
      ],
    },
    {
      slug: 'manaslu-region-treks',
      name: 'Manaslu Region Treks',
      tagline: 'Remote trails around the eighth-highest mountain',
      intro:
        'A quieter circuit through deep gorges, Tibetan-influenced villages and the high Larkya La pass beneath Manaslu.',
      kind: 'region',
      navGroup: 'trekking',
      image: 'man_sunrise',
      hero: 'man_hero',
      order: 50,
      featured: true,
      description: rt(
        'The Manaslu Circuit is one of Nepal’s great treks and one of its least crowded. The route circles Manaslu through the Budhi Gandaki gorge, climbing from subtropical forest to the Tibetan plateau at Larkya La.',
        'Permits are restricted and the trail is more remote than Everest or Annapurna, so a licensed guide and a properly planned itinerary matter. We arrange the permits and explain the conditions before you commit.',
      ),
      highlights: [
        'Larkya La pass',
        'Sama Gaun and Samdo villages',
        'Restricted-area permits arranged for you',
        'Far fewer trekkers than the classic routes',
      ],
    },
    {
      slug: 'cultural-historical-tours',
      name: 'Cultural & Historical Tours',
      tagline: 'Living heritage, temples and old city squares',
      intro:
        'Explore Nepal beyond the trail: UNESCO-listed squares, Buddhist stupas, Hindu temples and the everyday life of its cities.',
      kind: 'experience',
      navGroup: 'experiences',
      image: 'ktm_durbar',
      hero: 'ktm_hero',
      order: 60,
      featured: true,
      description: rt(
        'Nepal’s cultural heritage is not kept behind glass. It is in the morning rituals at Swayambhunath, the brick lanes of Patan, the prayer wheels of Boudhanath and the palace squares of the Kathmandu Valley.',
        'These journeys are paced for conversation and curiosity, with local guides who can explain what you are seeing and when to simply stop and watch.',
      ),
      highlights: [
        'Kathmandu, Patan and Bhaktapur',
        'Boudhanath and Swayambhunath',
        'Pashupatinath and Lumbini',
        'Local guides and unhurried days',
      ],
    },
    {
      slug: 'adventure-activities',
      name: 'Adventure Activities',
      tagline: 'Rafting, safaris, flights and adrenaline',
      intro:
        'Add movement to your journey: whitewater rafting, jungle safaris, paragliding, mountain flights and days that get the heart going.',
      kind: 'experience',
      navGroup: 'experiences',
      image: 'ac_bridge',
      hero: 'chi_hero',
      order: 70,
      featured: true,
      description: rt(
        'Not every great day in Nepal is spent walking uphill. The country has fast rivers, jungle corridors, thermals above Pokhara and mountain flights that put you face to face with the Himalaya.',
        'We combine activities into a sensible route so you are not spending your holiday in a vehicle. Tell us what you enjoy and we will build the days around it.',
      ),
      highlights: [
        'Whitewater rafting on Himalayan rivers',
        'Chitwan jungle safaris',
        'Paragliding above Pokhara',
        'Mountain flights and helicopter day trips',
      ],
    },
    {
      slug: 'peak-climbing',
      name: 'Peak Climbing',
      tagline: 'Your first Himalayan summit',
      intro:
        'Guided climbs of Nepal’s trekking peaks, with training days, proper acclimatisation and a licensed climbing guide.',
      kind: 'experience',
      navGroup: 'experiences',
      image: 'ebc_amadablam',
      hero: 'ebc_amadablam',
      order: 80,
      featured: true,
      description: rt(
        'Nepal’s trekking peaks are a step up from a trek, not a leap into expedition mountaineering. With the right preparation and guide, Island Peak or Mera Peak can be a realistic first summit.',
        'We include skills practice, a rest and acclimatisation day, and a clear list of the equipment and experience you need. The final decision to climb always rests with you and your guide.',
      ),
      highlights: [
        'Island Peak and Mera Peak',
        'Climbing skills and glacier practice',
        'Licensed climbing guides',
        'Equipment list and fitness advice',
      ],
      faqs: [
        {
          question: 'Do I need previous climbing experience?',
          answer:
            'For a trekking peak such as Island Peak, strong trekking fitness and a willingness to learn are the starting point. Previous rope and crampon experience helps but is not always essential. We will discuss your background honestly before recommending a peak.',
        },
      ],
    },
    {
      slug: 'helicopter-tours',
      name: 'Helicopter Tours',
      tagline: 'The Himalaya in a morning',
      intro:
        'Fly to Everest, Annapurna or remote valleys and be back in Kathmandu the same day. The view without the long approach.',
      kind: 'collection',
      navGroup: 'experiences',
      image: 'heli_ev_hero',
      hero: 'heli_ev_hero',
      order: 90,
      featured: true,
      description: rt(
        'A helicopter turns a two-week trek into a few hours. It is the right choice when time is short, when walking at altitude is not possible, or when you simply want to see the Himalaya from above.',
        'Flights depend on weather and operator availability. We work with licensed operators and confirm passenger, weight and cancellation details in writing before you book.',
      ),
      highlights: [
        'Everest Base Camp and Kala Patthar',
        'Annapurna Base Camp',
        'Private charters and shared flights',
        'Weather-flexible planning',
      ],
    },
    {
      slug: 'day-tours-short-hikes',
      name: 'Day Tours & Short Hikes',
      tagline: 'A day well spent, close to the city',
      intro:
        'Heritage walks, sunrise hikes and short escapes that fit around a longer trip or a few spare days in Kathmandu.',
      kind: 'experience',
      navGroup: 'experiences',
      image: 'ktm_bhaktapur',
      hero: 'ktm_bhaktapur',
      order: 100,
      featured: true,
      description: rt(
        'You do not need two weeks to see something remarkable. A day tour can take you from the old city to a hilltop stupa; a short hike can put you on a ridge for sunrise with the Himalaya on the horizon.',
        'These trips are easy to add before or after a trek, and we can adjust them for families, jet lag or a late arrival.',
      ),
      highlights: [
        'Kathmandu heritage day tours',
        'Nagarkot and Chisapani walks',
        'Pokhara and Chitwan short breaks',
        'Private guides and flexible starts',
      ],
    },
    {
      slug: 'luxury-travel-packages',
      name: 'Luxury Travel Packages',
      tagline: 'Comfort, privacy and a slower pace',
      intro:
        'Thoughtful hotels, private guides and scenic flights, with the same local knowledge and honest planning as every other journey.',
      kind: 'experience',
      navGroup: 'experiences',
      image: 'pok_hero',
      hero: 'pok_hero',
      order: 110,
      featured: true,
      description: rt(
        'Luxury in Nepal is less about gold taps and more about space, silence and a plan that does not rush you. It can mean a heritage hotel in the Kathmandu Valley, a lodge with a mountain view, or a helicopter that removes a long road day.',
        'We build these journeys around comfort where it matters and keep the adventurous parts real. Every upgrade is explained, and nothing is added just to raise the price.',
      ),
      highlights: [
        'Heritage and boutique hotels',
        'Private guides and vehicles',
        'Scenic flights and helicopter transfers',
        'Flexible, unhurried itineraries',
      ],
    },
    {
      slug: 'customized-private-trips',
      name: 'Customized Private Trips',
      tagline: 'Your dates, your pace, your reasons for travelling',
      intro:
        'Start with a conversation. We will shape a private journey around your time, interests, fitness and budget.',
      kind: 'collection',
      navGroup: 'explore',
      image: 'band',
      hero: 'band',
      order: 120,
      featured: true,
      description: rt(
        'Some travellers know exactly which trail they want. Others know only that they want mountains, culture or a few quiet days. Both are a good starting point.',
        'Tell us your dates, who is travelling and what you would like the trip to feel like. We will reply with a realistic outline, a clear price and the questions we still need to answer.',
      ),
      highlights: [
        'Private departures on your dates',
        'Routes adjusted to your pace',
        'Family, honeymoon and group trips',
        'No obligation to book',
      ],
      faqs: [
        {
          question: 'How far in advance should I plan a private trip?',
          answer:
            'For spring and autumn, three to six months gives the best choice of guides, hotels and flights. Shorter trips can sometimes be arranged at short notice, so it is always worth asking.',
        },
      ],
    },
    {
      slug: 'family-group-tours',
      name: 'Family & Group Tours',
      tagline: 'Journeys that work for everyone',
      intro:
        'Shorter walks, comfortable hotels and plenty of variety, planned so children, parents and friends all enjoy the same trip.',
      kind: 'experience',
      navGroup: 'experiences',
      image: 'chi_park',
      hero: 'chi_park',
      order: 130,
      featured: true,
      description: rt(
        'A family trip needs a different rhythm. We keep road days short, mix culture with wildlife and leave room for swimming pools, snacks and an early night.',
        'For groups, we are clear about what the itinerary includes and what it costs, so the planning does not become a second job for the person organising it.',
      ),
      highlights: [
        'Family-friendly hotels and transport',
        'Short walks and wildlife safaris',
        'Flexible meal and rest stops',
        'Group pricing and clear inclusions',
      ],
    },
    {
      slug: 'wildlife-nature-tours',
      name: 'Wildlife & Nature Tours',
      tagline: 'Rhinos, rivers and quiet forest',
      intro:
        'Explore Nepal’s lowland parks and wetlands, from Chitwan’s rhino grasslands to bird-rich riverbanks and peaceful jungle lodges.',
      kind: 'experience',
      navGroup: 'experiences',
      image: 'chi_hero',
      hero: 'chi_hero',
      order: 140,
      featured: true,
      description: rt(
        'Nepal’s Terai is a different country from the high mountains: warm, green and full of life. Chitwan National Park protects rhinos, elephants, deer and some of the best birdwatching in South Asia.',
        'A good safari is not a checklist. It is slow mornings, quiet riverbanks and guides who know when to wait. We plan park time around the seasons and the light.',
      ),
      highlights: [
        'Chitwan National Park',
        'Jeep, canoe and walking safaris',
        'Birdwatching and wetland walks',
        'Jungle lodges and family-friendly stays',
      ],
    },
  ] as const

  const categoryIds: Record<string, number> = {}
  for (const c of categoryContent) {
    const data = {
      name: c.name,
      slug: c.slug,
      tagline: c.tagline,
      intro: c.intro,
      description: c.description,
      cardImage: image(c.image),
      heroImage: image(c.hero),
      kind: c.kind,
      navGroup: c.navGroup,
      featured: c.featured,
      showInNav: true,
      showOnHomepage: true,
      highlights: c.highlights.map((text) => ({ text })),
      faqs: 'faqs' in c ? c.faqs : [],
      seo: { metaTitle: `${c.name} | The Next Horizon`, metaDescription: c.intro.slice(0, 165) },
      sortOrder: c.order,
    } as never
    const existing = await payload.find({
      collection: 'trip-categories',
      where: { slug: { equals: c.slug } },
      limit: 1,
      depth: 0,
      overrideAccess: true,
    })
    if (existing.docs[0]) {
      await payload.update({
        collection: 'trip-categories',
        id: existing.docs[0].id,
        data,
        overrideAccess: true,
        context: ctx,
      })
      categoryIds[c.slug] = Number(existing.docs[0].id)
    } else {
      const doc = await payload.create({
        collection: 'trip-categories',
        data,
        overrideAccess: true,
        context: ctx,
      })
      categoryIds[c.slug] = Number(doc.id)
    }
  }
  payload.logger.info(`Categories ready: ${Object.keys(categoryIds).length}`)

  // ── Link existing trips to categories and add useful labels ───────────────
  const links: Record<string, { categories: string[]; badges?: string[] }> = {
    'treks:everest-base-camp-trek': {
      categories: ['trekking-in-nepal', 'everest-region-treks', 'customized-private-trips'],
      badges: ['bestseller', 'recommended'],
    },
    'treks:annapurna-base-camp-trek': {
      categories: ['trekking-in-nepal', 'annapurna-region-treks', 'customized-private-trips'],
      badges: ['bestseller', 'recommended'],
    },
    'treks:manaslu-circuit-trek': {
      categories: ['trekking-in-nepal', 'manaslu-region-treks'],
      badges: ['recommended'],
    },
    'treks:annapurna-circuit-trek': {
      categories: ['trekking-in-nepal', 'annapurna-region-treks'],
      badges: ['bestseller'],
    },
    'treks:langtang-valley-trek': {
      categories: ['trekking-in-nepal', 'langtang-region-treks', 'customized-private-trips'],
      badges: ['budget', 'recommended'],
    },
    'tours:kathmandu-valley-tour': { categories: ['cultural-historical-tours', 'day-tours-short-hikes'] },
    'tours:pokhara-tour': { categories: ['cultural-historical-tours', 'day-tours-short-hikes', 'family-group-tours'] },
    'tours:chitwan-tour': {
      categories: ['wildlife-nature-tours', 'family-group-tours', 'day-tours-short-hikes'],
      badges: ['budget'],
    },
    'tours:lumbini-tour': { categories: ['cultural-historical-tours', 'day-tours-short-hikes'] },
    'tours:mustang-tour': { categories: ['cultural-historical-tours', 'adventure-activities'] },
    'helicopter-tours:everest-base-camp-helicopter-tour': {
      categories: ['helicopter-tours', 'everest-region-treks'],
      badges: ['bestseller'],
    },
    'helicopter-tours:annapurna-base-camp-helicopter-tour': {
      categories: ['helicopter-tours', 'annapurna-region-treks'],
    },
  }

  for (const [key, link] of Object.entries(links)) {
    const [collection, slug] = key.split(':') as ['treks' | 'tours' | 'helicopter-tours', string]
    const found = await payload.find({
      collection,
      where: { slug: { equals: slug } },
      limit: 1,
      depth: 0,
      overrideAccess: true,
    })
    const doc = found.docs[0]
    if (!doc) continue
    await payload.update({
      collection,
      id: doc.id,
      data: {
        categories: link.categories.map((c) => categoryIds[c]).filter(Boolean),
        badges: link.badges,
      } as never,
      overrideAccess: true,
      context: ctx,
    })
  }

  // ── New trips for categories that had no matching product ────────────────
  const includedTrek = [
    'Airport pick-up and drop-off in Kathmandu',
    'Hotel nights in Kathmandu with breakfast',
    'Domestic flights and ground transport as per the itinerary',
    'Licensed English-speaking guide and porter support',
    'Teahouse accommodation and three meals a day on the trail',
    'Trekking permits, national park fees and climbing permit where stated',
    'First-aid kit and oxygen carried by the guide',
  ]
  const excludedTrek = [
    'International flights and Nepal visa',
    'Travel insurance covering high-altitude trekking and evacuation',
    'Lunch and dinner in Kathmandu',
    'Personal climbing equipment and clothing',
    'Drinks, hot showers, Wi-Fi and battery charging on the trail',
    'Tips for guides and porters',
  ]
  const includedTour = [
    'Airport transfers and private ground transport',
    'Hotels with breakfast as per the itinerary',
    'Local English-speaking guides',
    'Entrance fees for the places listed',
    'Meals as shown in the day-by-day plan',
    'All government taxes on the services listed',
  ]
  const excludedTour = [
    'International flights and Nepal visa',
    'Travel insurance',
    'Lunch and dinner unless listed',
    'Personal expenses, drinks and tips',
    'Optional activities not listed in the itinerary',
  ]

  const newTrips = [
    {
      collection: 'treks' as const,
      data: {
        title: 'Island Peak Climbing',
        slug: 'island-peak-climbing',
        summary:
          'Trek through the Khumbu to Chhukung, then climb Island Peak (6,189 m) with a guided glacier skills day and a proper acclimatisation plan.',
        destination: destination('everest'),
        heroImage: image('ebc_amadablam'),
        gallery: ['ebc_dingboche', 'ebc_amadablam', 'ebc_gorakshep', 'ebc_view'].map((k) => ({ image: image(k) })),
        durationDays: 14,
        difficulty: 'strenuous',
        maxAltitude: 6189,
        maxAltitudeLabel: 'Island Peak summit',
        bestSeasons: ['spring', 'autumn'],
        groupSize: 'Private or small group (2–8)',
        startEnd: 'Starts and ends in Kathmandu',
        accommodation: 'Hotels in Kathmandu, teahouses on the trek and tents at Island Peak Base Camp and High Camp.',
        meals: 'Breakfast in Kathmandu; all meals on the trek and during the climb.',
        region: 'Khumbu, Everest region',
        activityCategory: 'Peak climbing',
        startingPoint: 'Kathmandu',
        endingPoint: 'Kathmandu',
        transportation: 'Domestic flight to Lukla, then walking. Private transfers in Kathmandu.',
        featured: false,
        sortOrder: 60,
        contentStatus: 'placeholder',
        _status: 'published',
        categories: ['trekking-in-nepal', 'everest-region-treks', 'peak-climbing'].map((c) => categoryIds[c]),
        badges: ['new'],
        overview: rt(
          'Island Peak, also called Imja Tse, rises above the Imja valley at 6,189 m. It is one of Nepal’s most popular trekking peaks because the approach is beautiful and the climb, while serious, is achievable for fit trekkers with the right guidance.',
          'The route follows the Everest trail to Namche and Dingboche before turning toward Chhukung. A skills and acclimatisation day gives you time with crampons, ropes and an ice axe before the climb.',
          'Summit day starts before dawn. You climb a rocky ridge, cross the glacier and follow a fixed line to the top, where Everest, Lhotse, Makalu and Ama Dablam fill the skyline.',
        ),
        highlights: [
          'Summit Island Peak (6,189 m)',
          'Glacier and crampon skills day',
          'Khumbu villages and Tengboche Monastery',
          'Views of Everest, Lhotse and Makalu',
        ],
        itinerary: [
          { day: '1', title: 'Arrive in Kathmandu (1,400 m)', description: 'Airport transfer, trip briefing and gear check.', accommodation: 'Hotel in Kathmandu' },
          { day: '2', title: 'Fly to Lukla and trek to Phakding (2,610 m)', description: 'Morning mountain flight, then a gentle walk beside the Dudh Koshi.', walkingTime: '3–4 hours', meals: ['breakfast', 'lunch', 'dinner'], accommodation: 'Teahouse' },
          { day: '3', title: 'Trek to Namche Bazaar (3,440 m)', description: 'Cross suspension bridges and climb into the Sherpa capital.', walkingTime: '6–7 hours', meals: ['breakfast', 'lunch', 'dinner'], accommodation: 'Teahouse' },
          { day: '4', title: 'Acclimatisation day in Namche', description: 'Short climb for views of Everest and Ama Dablam, then rest.', walkingTime: '3–4 hours', meals: ['breakfast', 'lunch', 'dinner'], accommodation: 'Teahouse' },
          { day: '5', title: 'Trek to Tengboche (3,860 m)', description: 'Follow the balcony trail to the region’s best-known monastery.', walkingTime: '5–6 hours', meals: ['breakfast', 'lunch', 'dinner'], accommodation: 'Teahouse' },
          { day: '6', title: 'Trek to Dingboche (4,410 m)', description: 'Walk through Pangboche into the Imja valley.', walkingTime: '5–6 hours', meals: ['breakfast', 'lunch', 'dinner'], accommodation: 'Teahouse' },
          { day: '7', title: 'Acclimatisation day in Dingboche', description: 'Hike to Nangkartshang for views of Makalu and Island Peak.', walkingTime: '4–5 hours', meals: ['breakfast', 'lunch', 'dinner'], accommodation: 'Teahouse' },
          { day: '8', title: 'Trek to Chhukung (4,730 m)', description: 'A short, scenic walk to the foot of the Imja valley.', walkingTime: '3–4 hours', meals: ['breakfast', 'lunch', 'dinner'], accommodation: 'Teahouse' },
          { day: '9', title: 'Skills day above Chhukung', description: 'Practice crampons, rope work and ice-axe technique with your climbing guide.', walkingTime: '3–4 hours', meals: ['breakfast', 'lunch', 'dinner'], accommodation: 'Teahouse' },
          { day: '10', title: 'Trek to Island Peak Base Camp (5,087 m)', description: 'Walk to base camp and prepare equipment for the climb.', walkingTime: '4–5 hours', meals: ['breakfast', 'lunch', 'dinner'], accommodation: 'Tent' },
          { day: '11', title: 'Summit Island Peak and return to Chhukung', description: 'Early start, climb the ridge and glacier to the summit, then descend to Chhukung.', walkingTime: '10–12 hours', meals: ['breakfast', 'lunch', 'dinner'], accommodation: 'Teahouse' },
          { day: '12', title: 'Trek to Namche Bazaar', description: 'A long descent through familiar villages and thicker air.', walkingTime: '7–8 hours', meals: ['breakfast', 'lunch', 'dinner'], accommodation: 'Teahouse' },
          { day: '13', title: 'Trek to Lukla', description: 'Final day on the trail with time to celebrate with the crew.', walkingTime: '6–7 hours', meals: ['breakfast', 'lunch', 'dinner'], accommodation: 'Teahouse' },
          { day: '14', title: 'Fly to Kathmandu and depart', description: 'Morning flight and onward transfer.', meals: ['breakfast'] },
        ],
        included: includedTrek,
        excluded: excludedTrek,
        packingList: [
          'Mountaineering boots and crampons (rentable in Kathmandu)',
          'Harness, helmet, ice axe and 2 locking carabiners',
          'Warm down jacket and insulated gloves',
          'Waterproof shell and warm layers',
          'Head torch, sunglasses and high-factor sunscreen',
          'Sleeping bag rated to −15 °C',
        ],
        preparation: rt(
          'This trip is suitable for fit trekkers who want a first Himalayan summit. You should be comfortable walking five to seven hours a day for several days and happy on steep, exposed ground.',
          'We will send a training plan when you book and check your equipment before the climb. The summit decision is always made together with your guide and depends on weather, conditions and how you are feeling.',
        ),
        safety: rt(
          'The itinerary climbs gradually and includes two acclimatisation days before the peak. Your guide carries oxygen and a first-aid kit and checks your oxygen saturation regularly.',
          'If you feel unwell, the plan is to stop climbing and descend. The summit is optional; coming home safely is not.',
        ),
        faqs: [
          { question: 'Do I need to have climbed before?', answer: 'No, but you need strong trekking fitness and a willingness to learn. We will teach basic rope and crampon skills on the mountain.' },
          { question: 'What if the weather is bad on summit day?', answer: 'Your guide will decide. If the climb is not safe, we may wait a day or return to Chhukung. Safety comes before the summit.' },
        ],
        seo: {
          metaTitle: 'Island Peak Climbing, Nepal | The Next Horizon',
          metaDescription:
            'Climb Island Peak (6,189 m) on a 14-day guided Himalayan expedition with acclimatisation, skills training and a licensed climbing guide.',
        },
      },
    },
    {
      collection: 'treks' as const,
      data: {
        title: 'Mera Peak Climbing',
        slug: 'mera-peak-climbing',
        summary:
          'A remote approach through the Hinku valley to Mera Peak (6,476 m), Nepal’s highest trekking peak, with a guided glacier ascent.',
        destination: destination('everest'),
        heroImage: image('ebc_view'),
        gallery: ['ebc_lobuche', 'ebc_gorakshep', 'ebc_sunset', 'ebc_view'].map((k) => ({ image: image(k) })),
        durationDays: 13,
        difficulty: 'strenuous',
        maxAltitude: 6476,
        maxAltitudeLabel: 'Mera Peak summit',
        bestSeasons: ['spring', 'autumn'],
        groupSize: 'Private or small group (2–6)',
        startEnd: 'Starts and ends in Kathmandu',
        accommodation: 'Hotels in Kathmandu, teahouses in the Hinku valley and tents at base and high camp.',
        meals: 'Breakfast in Kathmandu; all meals on the trek and climb.',
        region: 'Hinku valley, Everest region',
        activityCategory: 'Peak climbing',
        startingPoint: 'Kathmandu',
        endingPoint: 'Kathmandu',
        transportation: 'Domestic flight to Lukla, then walking.',
        featured: false,
        sortOrder: 65,
        contentStatus: 'placeholder',
        _status: 'published',
        categories: ['trekking-in-nepal', 'everest-region-treks', 'peak-climbing'].map((c) => categoryIds[c]),
        badges: ['new'],
        overview: rt(
          'Mera Peak is a big, high and genuinely remote objective. The reward is a summit with five 8,000 m peaks on the horizon and a approach through valleys that see very few trekkers.',
          'The climb is technically moderate, but the altitude is serious. We take a slow route through the Hinku valley, include an acclimatisation day at Khare and make the final call on the summit with your climbing guide.',
        ),
        highlights: [
          'Summit Mera Peak (6,476 m)',
          'Remote Hinku valley trail',
          'Views of Everest, Lhotse, Cho Oyu, Makalu and Kanchenjunga',
          'Glacier skills and rope training',
        ],
        itinerary: [
          { day: '1', title: 'Arrive in Kathmandu', description: 'Airport transfer, briefing and gear check.', accommodation: 'Hotel in Kathmandu' },
          { day: '2', title: 'Fly to Lukla and trek to Chutanga (3,050 m)', description: 'A short first walk away from the main Everest trail.', walkingTime: '3–4 hours', meals: ['breakfast', 'lunch', 'dinner'], accommodation: 'Teahouse' },
          { day: '3', title: 'Trek to Thuli Kharka (4,300 m)', description: 'Cross a forested pass into the Hinku valley.', walkingTime: '6–7 hours', meals: ['breakfast', 'lunch', 'dinner'], accommodation: 'Teahouse' },
          { day: '4', title: 'Trek to Kothe (3,600 m)', description: 'Descend into the valley and follow the river.', walkingTime: '6–7 hours', meals: ['breakfast', 'lunch', 'dinner'], accommodation: 'Teahouse' },
          { day: '5', title: 'Trek to Thagnak (4,350 m)', description: 'Walk beside the Hinku river through bamboo and pine.', walkingTime: '5–6 hours', meals: ['breakfast', 'lunch', 'dinner'], accommodation: 'Teahouse' },
          { day: '6', title: 'Trek to Khare (5,000 m)', description: 'A short climb to the village below the Mera glacier.', walkingTime: '3–4 hours', meals: ['breakfast', 'lunch', 'dinner'], accommodation: 'Teahouse' },
          { day: '7', title: 'Acclimatisation and skills day in Khare', description: 'Practice crampons and rope work, then rest.', walkingTime: '3–4 hours', meals: ['breakfast', 'lunch', 'dinner'], accommodation: 'Teahouse' },
          { day: '8', title: 'Trek to Mera Base Camp (5,300 m)', description: 'Cross the moraine to base camp and prepare for the climb.', walkingTime: '4–5 hours', meals: ['breakfast', 'lunch', 'dinner'], accommodation: 'Tent' },
          { day: '9', title: 'Climb to High Camp (5,800 m)', description: 'A short, steep day on the glacier to position for the summit.', walkingTime: '4–5 hours', meals: ['breakfast', 'lunch', 'dinner'], accommodation: 'Tent' },
          { day: '10', title: 'Summit Mera Peak and descend to Khare', description: 'A long summit day with a pre-dawn start, then descend to Khare.', walkingTime: '9–11 hours', meals: ['breakfast', 'lunch', 'dinner'], accommodation: 'Teahouse' },
          { day: '11', title: 'Trek to Kothe', description: 'Retrace the valley trail at a relaxed pace.', walkingTime: '6–7 hours', meals: ['breakfast', 'lunch', 'dinner'], accommodation: 'Teahouse' },
          { day: '12', title: 'Trek to Lukla', description: 'Final walk to the mountain airstrip.', walkingTime: '6–7 hours', meals: ['breakfast', 'lunch', 'dinner'], accommodation: 'Teahouse' },
          { day: '13', title: 'Fly to Kathmandu and depart', description: 'Morning flight and onward transfer.', meals: ['breakfast'] },
        ],
        included: includedTrek,
        excluded: excludedTrek,
        packingList: [
          'Mountaineering boots and crampons',
          'Harness, helmet, ice axe and locking carabiners',
          'Extremely warm layers for high camp',
          'Down suit or very warm down jacket',
          'Expedition sleeping bag',
          'Head torch, spare batteries and glacier glasses',
        ],
        preparation: rt(
          'Mera is higher than Island Peak and demands a good level of fitness and cold-weather tolerance. Previous trekking at altitude is strongly recommended.',
          'We will discuss your experience before confirming a place and send a training plan. The climb involves roped glacier travel and a long summit day.',
        ),
        safety: rt(
          'Your climbing guide carries rope, oxygen and a first-aid kit. We monitor how the team is feeling each day and will turn around if conditions or health require it.',
        ),
        faqs: [
          { question: 'Is Mera Peak suitable for a first climb?', answer: 'It can be, for very fit travellers with high-altitude trekking experience. We will assess your background honestly before accepting a booking.' },
        ],
        seo: {
          metaTitle: 'Mera Peak Climbing, Nepal | The Next Horizon',
          metaDescription:
            'A 13-day guided climb of Mera Peak (6,476 m) through the remote Hinku valley, with acclimatisation and glacier skills training.',
        },
      },
    },
    {
      collection: 'tours' as const,
      data: {
        title: 'Kathmandu Heritage Day Tour',
        slug: 'kathmandu-heritage-day-tour',
        summary:
          'A private day through Kathmandu’s old city, Swayambhunath, Patan Durbar Square and Boudhanath with a local guide.',
        destination: destination('kathmandu-valley'),
        heroImage: image('ktm_durbar'),
        gallery: ['ktm_swayambhu', 'ktm_boudha', 'ktm_patan', 'ktm_hero'].map((k) => ({ image: image(k) })),
        durationDays: 1,
        travelStyle: 'cultural',
        tourFormat: 'cultural',
        region: 'Kathmandu Valley',
        activityCategory: 'Cultural tour',
        startingPoint: 'Your Kathmandu hotel',
        endingPoint: 'Your Kathmandu hotel',
        transportation: 'Private car with driver',
        featured: false,
        sortOrder: 80,
        contentStatus: 'placeholder',
        _status: 'published',
        categories: ['cultural-historical-tours', 'day-tours-short-hikes'].map((c) => categoryIds[c]),
        badges: ['short', 'budget'],
        overview: rt(
          'This is a full day, but a gentle one. You will see four of the valley’s most important sites with a guide who can connect them to the city’s history and everyday life.',
          'The order can change with traffic and your energy. Tell us what interests you most and we will adjust.',
        ),
        highlights: [
          'Swayambhunath stupa',
          'Patan Durbar Square',
          'Boudhanath stupa',
          'Private guide and car',
        ],
        itinerary: [
          { day: '1', title: 'Kathmandu heritage circuit', description: 'Morning at Swayambhunath, then Patan Durbar Square and lunch. Afternoon at Boudhanath, with time for a walk and butter tea before returning to your hotel.', walkingTime: '3–4 hours', meals: ['lunch'], accommodation: 'Not included' },
        ],
        included: includedTour,
        excluded: excludedTour,
        practicalInfo: rt(
          'Comfortable shoes and modest clothing are recommended. Shoulders and knees should be covered at religious sites. The tour lasts about seven hours and can start early to avoid traffic.',
        ),
        faqs: [
          { question: 'Can we start later?', answer: 'Yes. This is a private tour, so we can adjust the start time to your arrival or jet lag.' },
        ],
        seo: {
          metaTitle: 'Kathmandu Heritage Day Tour | The Next Horizon',
          metaDescription:
            'A private one-day Kathmandu tour covering Swayambhunath, Patan Durbar Square and Boudhanath with a local guide and car.',
        },
      },
    },
    {
      collection: 'tours' as const,
      data: {
        title: 'Nagarkot Sunrise & Changu Narayan Hike',
        slug: 'nagarkot-sunrise-changu-narayan-hike',
        summary:
          'Drive to Bhaktapur, walk through terraced fields to Nagarkot for sunrise, then hike to the ancient temple of Changu Narayan.',
        destination: destination('kathmandu-valley'),
        heroImage: image('ktm_bhaktapur'),
        gallery: ['ktm_hero', 'ktm_pashupati', 'ktm_bhaktapur'].map((k) => ({ image: image(k) })),
        durationDays: 2,
        travelStyle: 'adventure',
        tourFormat: 'trekking',
        region: 'Kathmandu Valley rim',
        activityCategory: 'Short hike',
        startingPoint: 'Kathmandu',
        endingPoint: 'Kathmandu',
        transportation: 'Private car and walking',
        featured: false,
        sortOrder: 85,
        contentStatus: 'placeholder',
        _status: 'published',
        categories: ['day-tours-short-hikes', 'cultural-historical-tours', 'family-group-tours'].map((c) => categoryIds[c]),
        badges: ['short', 'budget'],
        overview: rt(
          'A two-day escape from the city that still feels like a proper walk. You will explore Bhaktapur’s old squares, sleep on the valley rim and wake early for sunrise over the Himalaya.',
          'The hike to Changu Narayan is gentle and mostly downhill, through villages and fields. It is suitable for most ages and can be shortened if needed.',
        ),
        highlights: [
          'Sunrise from Nagarkot',
          'Bhaktapur Durbar Square',
          'Village walk to Changu Narayan',
          'One night on the valley rim',
        ],
        itinerary: [
          { day: '1', title: 'Kathmandu to Bhaktapur and Nagarkot', description: 'Morning tour of Bhaktapur, then a short drive to Nagarkot. Sunset from the viewpoint and an early night.', walkingTime: '1–2 hours', meals: ['breakfast', 'dinner'], accommodation: 'Hotel in Nagarkot' },
          { day: '2', title: 'Sunrise, hike to Changu Narayan, return', description: 'Watch the sunrise, then walk down through villages to the ancient temple. Return to Kathmandu after lunch.', walkingTime: '3–4 hours', meals: ['breakfast', 'lunch'], accommodation: 'Not included' },
        ],
        included: includedTour,
        excluded: excludedTour,
        practicalInfo: rt(
          'Bring a warm layer for sunrise and shoes with grip for the downhill path. The walk is about 8 km and can be muddy after rain.',
        ),
        seo: {
          metaTitle: 'Nagarkot Sunrise & Changu Narayan Hike | The Next Horizon',
          metaDescription:
            'A two-day Kathmandu Valley escape with sunrise at Nagarkot, Bhaktapur and a guided village hike to Changu Narayan.',
        },
      },
    },
    {
      collection: 'tours' as const,
      data: {
        title: 'Nepal Adventure Tour',
        slug: 'nepal-adventure-tour',
        summary:
          'Nine days of rafting, paragliding, jungle safari and easy hiking, linking Kathmandu, Pokhara and Chitwan.',
        destination: destination('pokhara'),
        heroImage: image('ac_bridge'),
        gallery: ['abc_hero', 'chi_canoe', 'pok_lake', 'chi_hero'].map((k) => ({ image: image(k) })),
        durationDays: 9,
        travelStyle: 'adventure',
        tourFormat: 'mixed',
        region: 'Kathmandu, Pokhara and Chitwan',
        activityCategory: 'Adventure',
        startingPoint: 'Kathmandu',
        endingPoint: 'Kathmandu',
        transportation: 'Private vehicle and domestic flight as listed',
        featured: true,
        sortOrder: 75,
        contentStatus: 'placeholder',
        _status: 'published',
        categories: ['adventure-activities', 'family-group-tours', 'wildlife-nature-tours'].map((c) => categoryIds[c]),
        badges: ['new', 'recommended'],
        overview: rt(
          'This trip is for travellers who want variety rather than a single long trek. You will raft a Himalayan river, fly above Pokhara, search for rhinos in Chitwan and still have time to see the old city.',
          'The days are active but not extreme. No previous experience is needed for the rafting or paragliding, and the walks are short.',
        ),
        highlights: [
          'Whitewater rafting on the Trishuli river',
          'Paragliding above Phewa Lake',
          'Chitwan jungle safari',
          'Sunrise at Sarangkot',
        ],
        itinerary: [
          { day: '1', title: 'Arrive in Kathmandu', description: 'Airport transfer and trip briefing.', accommodation: 'Hotel in Kathmandu' },
          { day: '2', title: 'Kathmandu heritage day', description: 'Swayambhunath, Patan and Boudhanath with a local guide.', accommodation: 'Hotel in Kathmandu' },
          { day: '3', title: 'Raft the Trishuli river', description: 'Drive to the river, safety briefing and a half-day raft, then continue to Pokhara.', meals: ['breakfast', 'lunch'], accommodation: 'Hotel in Pokhara' },
          { day: '4', title: 'Pokhara and Sarangkot', description: 'Sunrise at Sarangkot, then paragliding in the afternoon with a tandem pilot.', meals: ['breakfast'], accommodation: 'Hotel in Pokhara' },
          { day: '5', title: 'Free day in Pokhara', description: 'Lakeside walk, kayaking or a gentle hike. Your guide can suggest options.', meals: ['breakfast'], accommodation: 'Hotel in Pokhara' },
          { day: '6', title: 'Drive to Chitwan', description: 'Travel to the Terai and settle into the jungle lodge.', meals: ['breakfast', 'dinner'], accommodation: 'Jungle lodge' },
          { day: '7', title: 'Chitwan safari', description: 'Canoe trip, jungle walk and jeep safari with park guides.', meals: ['breakfast', 'lunch', 'dinner'], accommodation: 'Jungle lodge' },
          { day: '8', title: 'Return to Kathmandu', description: 'Drive or fly back to the capital, with the evening free.', meals: ['breakfast'], accommodation: 'Hotel in Kathmandu' },
          { day: '9', title: 'Depart', description: 'Transfer to the airport.', meals: ['breakfast'] },
        ],
        included: includedTour,
        excluded: excludedTour,
        practicalInfo: rt(
          'Rafting and paragliding are weather-dependent. Bring quick-drying clothes, a swimsuit and secure shoes. The trip can be reversed or adjusted around your dates.',
        ),
        faqs: [
          { question: 'Do I need experience for paragliding?', answer: 'No. You fly tandem with a licensed pilot, and the briefing takes about 15 minutes.' },
          { question: 'Is this suitable for children?', answer: 'Older children and teenagers usually love it. Tell us ages and we will confirm which activities are suitable.' },
        ],
        seo: {
          metaTitle: 'Nepal Adventure Tour: Rafting, Safari & Paragliding',
          metaDescription:
            'A nine-day Nepal adventure combining rafting, paragliding, Chitwan safari and cultural sightseeing in Kathmandu and Pokhara.',
        },
      },
    },
    {
      collection: 'tours' as const,
      data: {
        title: 'Kathmandu & Pokhara Luxury Escape',
        slug: 'kathmandu-pokhara-luxury-escape',
        summary:
          'Six unhurried days of heritage hotels, private guides, mountain views and a helicopter flight into the Annapurna Sanctuary.',
        destination: destination('pokhara'),
        heroImage: image('pok_hero'),
        gallery: ['heli_abc_hero', 'pok_lake', 'ktm_durbar', 'abc_pano'].map((k) => ({ image: image(k) })),
        durationDays: 6,
        travelStyle: 'luxury',
        tourFormat: 'flight',
        region: 'Kathmandu and Pokhara',
        activityCategory: 'Luxury tour',
        startingPoint: 'Kathmandu',
        endingPoint: 'Kathmandu',
        transportation: 'Private car, domestic flight and helicopter',
        featured: true,
        sortOrder: 70,
        contentStatus: 'placeholder',
        _status: 'published',
        categories: ['luxury-travel-packages', 'cultural-historical-tours', 'helicopter-tours'].map((c) => categoryIds[c]),
        badges: ['luxury', 'recommended'],
        overview: rt(
          'This is a softer way to see Nepal: a heritage hotel in the Kathmandu Valley, a lakeside resort in Pokhara and a helicopter flight to Annapurna Base Camp without the days of walking.',
          'There is still real travel in it. You will visit living temples and old squares with a private guide, and the helicopter gives you a view of the mountains that few travellers forget.',
        ),
        highlights: [
          'Heritage hotel in the Kathmandu Valley',
          'Private guided heritage tour',
          'Lakeside resort in Pokhara',
          'Helicopter flight to Annapurna Base Camp',
        ],
        itinerary: [
          { day: '1', title: 'Arrive in Kathmandu', description: 'Private airport transfer and a quiet evening at your heritage hotel.', accommodation: 'Heritage hotel, Kathmandu' },
          { day: '2', title: 'Kathmandu Valley privately guided', description: 'Swayambhunath, Patan and Boudhanath at an unhurried pace.', meals: ['breakfast'], accommodation: 'Heritage hotel, Kathmandu' },
          { day: '3', title: 'Fly to Pokhara', description: 'Short flight, then check in to a lakeside resort with the Annapurnas on the horizon.', meals: ['breakfast'], accommodation: 'Lakeside resort, Pokhara' },
          { day: '4', title: 'Annapurna Base Camp helicopter flight', description: 'Early flight into the sanctuary, with a landing for photos if conditions allow. Afternoon free.', meals: ['breakfast'], accommodation: 'Lakeside resort, Pokhara' },
          { day: '5', title: 'Pokhara at leisure', description: 'Spa time, a boat on Phewa Lake or a private guide for the afternoon.', meals: ['breakfast'], accommodation: 'Lakeside resort, Pokhara' },
          { day: '6', title: 'Return to Kathmandu and depart', description: 'Flight to Kathmandu and onward transfer.', meals: ['breakfast'] },
        ],
        included: includedTour.concat(['Helicopter flight to Annapurna Base Camp (weather permitting)']),
        excluded: excludedTour,
        practicalInfo: rt(
          'Helicopter flights are weather-dependent and may be moved to another day. Hotels are subject to availability and can be swapped for similar properties of the same standard.',
        ),
        faqs: [
          { question: 'What happens if the helicopter cannot fly?', answer: 'We will move the flight to the next suitable morning or offer an alternative. If no flight is possible, the unused cost is refunded according to the operator terms.' },
        ],
        seo: {
          metaTitle: 'Kathmandu & Pokhara Luxury Escape | The Next Horizon',
          metaDescription:
            'A six-day luxury Nepal journey with heritage hotels, private guides and a helicopter flight to Annapurna Base Camp.',
        },
      },
    },
    {
      collection: 'tours' as const,
      data: {
        title: 'Nepal Family Discovery',
        slug: 'nepal-family-discovery',
        summary:
          'Eight family-friendly days linking Kathmandu’s stories, Pokhara’s lake and Chitwan’s wildlife, with short travel days and plenty of breathing room.',
        destination: destination('chitwan'),
        heroImage: image('chi_park'),
        gallery: ['chi_birds', 'pok_lake', 'ktm_boudha', 'chi_canoe'].map((k) => ({ image: image(k) })),
        durationDays: 8,
        travelStyle: 'family',
        tourFormat: 'mixed',
        region: 'Kathmandu, Pokhara and Chitwan',
        activityCategory: 'Family tour',
        startingPoint: 'Kathmandu',
        endingPoint: 'Kathmandu',
        transportation: 'Private vehicle and domestic flight',
        featured: true,
        sortOrder: 78,
        contentStatus: 'placeholder',
        _status: 'published',
        categories: ['family-group-tours', 'wildlife-nature-tours', 'cultural-historical-tours'].map((c) => categoryIds[c]),
        badges: ['new'],
        overview: rt(
          'A family trip should not feel like a forced march. This itinerary mixes the things children remember — elephants, boats, monkeys and a lake — with enough downtime for everyone.',
          'We keep road days manageable and choose hotels with space to unwind. The plan can be adjusted for younger children or mixed-age groups.',
        ),
        highlights: [
          'Boudhanath and Swayambhunath',
          'Phewa Lake and Sarangkot',
          'Chitwan jungle safari',
          'Short walks and wildlife spotting',
        ],
        itinerary: [
          { day: '1', title: 'Arrive in Kathmandu', description: 'Airport transfer and an easy first evening.', accommodation: 'Hotel in Kathmandu' },
          { day: '2', title: 'Kathmandu for families', description: 'Swayambhunath’s monkeys and Boudhanath’s prayer flags, with a break for lunch.', meals: ['breakfast'], accommodation: 'Hotel in Kathmandu' },
          { day: '3', title: 'Fly to Pokhara', description: 'Short flight, then a boat on Phewa Lake and an afternoon at leisure.', meals: ['breakfast'], accommodation: 'Hotel in Pokhara' },
          { day: '4', title: 'Sarangkot and Pokhara', description: 'Early sunrise drive, then a gentle day around the lake.', meals: ['breakfast'], accommodation: 'Hotel in Pokhara' },
          { day: '5', title: 'Drive to Chitwan', description: 'Travel to the jungle and settle in before an evening nature walk.', meals: ['breakfast', 'dinner'], accommodation: 'Jungle lodge' },
          { day: '6', title: 'Chitwan safari', description: 'Canoe, jungle walk and jeep safari with park guides.', meals: ['breakfast', 'lunch', 'dinner'], accommodation: 'Jungle lodge' },
          { day: '7', title: 'Return to Kathmandu', description: 'Fly or drive back, with the evening free.', meals: ['breakfast'], accommodation: 'Hotel in Kathmandu' },
          { day: '8', title: 'Depart', description: 'Airport transfer.', meals: ['breakfast'] },
        ],
        included: includedTour,
        excluded: excludedTour,
        practicalInfo: rt(
          'Tell us the ages of the children when you enquire. We can arrange cots, adjoining rooms, shorter walks and child-friendly meals. Safari activities have minimum age rules set by the park.',
        ),
        faqs: [
          { question: 'What is the best age for this trip?', answer: 'It works well for children from about six upwards. With younger children we would slow the pace and remove the longest drive.' },
        ],
        seo: {
          metaTitle: 'Nepal Family Discovery Tour | The Next Horizon',
          metaDescription:
            'An eight-day family tour of Nepal with Kathmandu, Pokhara and Chitwan, designed around short travel days and children’s interests.',
        },
      },
    },
  ] as const

  for (const trip of newTrips) {
    const data = trip.data as Record<string, unknown>
    const existing = await payload.find({
      collection: trip.collection,
      where: { slug: { equals: data.slug } },
      limit: 1,
      depth: 0,
      overrideAccess: true,
    })
    const payloadData = {
      ...data,
      gallery: (data.gallery as { image?: number }[]).filter((g) => g.image),
      highlights: (data.highlights as string[]).map((text) => ({ text })),
      included: (data.included as string[]).map((text) => ({ text })),
      excluded: (data.excluded as string[]).map((text) => ({ text })),
      packingList: (data.packingList as string[] | undefined)?.map((text) => ({ text })),
      pricing: {},
      seo: data.seo ?? {},
    } as never
    if (existing.docs[0]) {
      await payload.update({
        collection: trip.collection,
        id: existing.docs[0].id,
        data: payloadData,
        overrideAccess: true,
        context: ctx,
      })
    } else {
      await payload.create({
        collection: trip.collection,
        data: payloadData,
        overrideAccess: true,
        context: ctx,
      })
    }
  }
  payload.logger.info(`New trips ready: ${newTrips.length}`)

  // ── Homepage copy and section order ───────────────────────────────────────
  const bestsellerIds = [
    { relationTo: 'treks' as const, value: 1 },
    { relationTo: 'treks' as const, value: 2 },
    { relationTo: 'treks' as const, value: 4 },
    { relationTo: 'helicopter-tours' as const, value: 1 },
    { relationTo: 'treks' as const, value: 5 },
    { relationTo: 'tours' as const, value: 3 },
  ]

  await payload.updateGlobal({
    slug: 'homepage',
    overrideAccess: true,
    context: ctx,
    data: {
      _status: 'published',
      topline: {
        text: 'Nepal-based trip planning · Private and small-group journeys',
        linkLabel: 'Talk to a trip planner',
      },
      hero: {
        eyebrow: 'Nepal · Himalaya · Beyond',
        heading: 'Go further. Come back different.',
        intro:
          'Private treks, cultural journeys and helicopter flights across Nepal — planned with local knowledge, honest advice and the time to do it properly.',
        image: image('home_hero'),
        primaryLabel: 'Explore journeys',
        primaryHref: '/journeys',
        secondaryLabel: 'Plan a private trip',
        secondaryHref: '/contact#inquiry-form',
        proof: [
          { title: 'Local planning', text: 'People who know the trail' },
          { title: 'Your own pace', text: 'Private and small-group trips' },
          { title: 'Clear details', text: 'Honest routes, prices and advice' },
        ],
      },
      categories: {
        kicker: 'Ways to explore',
        heading: 'Find your kind of journey.',
        intro:
          'Start with a region, a style of travel or a single idea. Every trip can be shaped around your dates and pace.',
      },
      bestsellers: {
        kicker: 'Signature journeys',
        heading: 'The trips we are known for.',
        intro:
          'Classic Himalayan trails, short escapes and helicopter mornings — chosen for the way they feel, not just the distance they cover.',
        items: bestsellerIds,
      },
      experiences: {
        kicker: 'More ways to travel',
        heading: 'There is more than one way up.',
        intro:
          'Climb a first peak, fly into the sanctuary, travel with family or take a quiet day in the old city.',
        items: [
          categoryIds['peak-climbing'],
          categoryIds['luxury-travel-packages'],
          categoryIds['day-tours-short-hikes'],
          categoryIds['adventure-activities'],
          categoryIds['family-group-tours'],
          categoryIds['wildlife-nature-tours'],
        ].filter(Boolean),
      },
      luxury: {
        kicker: 'The quieter side',
        heading: 'Comfort, privacy and a slower pace.',
        intro:
          'Heritage hotels, private guides and scenic flights — with the same local knowledge and honest planning as every other journey.',
        image: image('pok_hero'),
        noteTitle: 'Space to breathe.',
        noteText: 'A softer way to see the Himalaya, without removing the adventure.',
        items: [],
      },
      about: {
        kicker: 'About The Next Horizon',
        heading: 'A Nepal-based team, on the ground.',
        intro:
          'We plan journeys across Nepal with the people who know the trails, the seasons and the small details that make a trip work.',
        image: image('about'),
        buttonLabel: 'Meet The Next Horizon',
        buttonHref: '/about',
        points: [
          { title: 'Local knowledge', text: 'Routes, seasons and people we know personally.' },
          { title: 'Honest planning', text: 'Clear itineraries, realistic days and no hidden extras.' },
          { title: 'Travel with care', text: 'Respect for the communities and landscapes we visit.' },
        ],
      },
      testimonials: {
        kicker: 'Traveller stories',
        heading: 'What people remember.',
        intro:
          'Real reviews appear here once travellers have shared them and agreed to publication.',
      },
      newsletter: {
        heading: 'A quieter kind of travel email.',
        text: 'Seasonal ideas, new routes and practical notes for travelling in Nepal. No noise, no daily sales.',
        note: 'Unsubscribe at any time. We never share your address.',
        buttonLabel: 'Subscribe',
      },
      partners: {
        kicker: 'Working together',
        heading: 'Partners & affiliations',
        intro: '',
        items: [],
      },
      treks: {
        kicker: 'Himalayan trekking',
        heading: 'Popular Himalayan treks',
        intro:
          'Start with a well-loved route, or ask us to shape a private trek around your dates and pace.',
      },
      tours: {
        kicker: 'Culture, cities & wildlife',
        heading: 'Nepal tours',
        intro: 'Heritage squares, lakeside towns, jungle safaris and the high desert of Mustang.',
      },
      heli: {
        kicker: 'Helicopter tours',
        heading: 'See the Himalaya from the air.',
        intro:
          'Fly to Everest or into the Annapurna Sanctuary and be back the same morning. Ideal when time is short, or when the view is the point.',
        image: image('heli_ev_hero'),
      },
      destinations: {
        kicker: 'Choose where to begin',
        heading: 'Explore by destination',
        intro:
          'From high mountain trails to Kathmandu’s living heritage, discover Nepal through local perspectives.',
      },
      trust: {
        kicker: 'Why travel with us',
        heading: 'Local knowledge makes the journey.',
        intro:
          'The Next Horizon brings together practical planning and the human side of travel. We want you to feel prepared, welcome and connected to the places you visit.',
        image: image('trust'),
        noteTitle: 'Travel with care.',
        noteText: 'Thoughtful routes and support from planning through your journey.',
        reasons: [
          { title: 'People who know the place', text: 'Guides who can bring context to the route, the culture and the mountains.' },
          { title: 'Useful trip information', text: 'Clear day plans, inclusions and preparation notes help you decide with confidence.' },
          { title: 'Flexible planning', text: 'Ask about pace, dates and interests so the trip suits the people taking it.' },
        ],
      },
      story: {
        eyebrow: 'Your next story starts here',
        heading: 'Tell us what you want your journey to feel like.',
        text: 'We’ll help you explore the options and plan a trip that fits.',
        buttonLabel: 'Talk to a trip planner',
      },
      promise: {
        kicker: 'Our promise',
        quote:
          'The best journeys begin with honest details, thoughtful preparation and people who care about the experience.',
        cite: 'The Next Horizon',
      },
      journal: {
        kicker: 'Plan with confidence',
        heading: 'Travel notes & guides',
        intro: 'Practical, plain-English advice for travelling in Nepal.',
      },
      contact: {
        eyebrow: 'Start planning',
        heading: 'Have a place in mind?',
        text: 'Share a few details and we’ll help you shape the next step.',
        buttonLabel: 'Send an inquiry',
      },
      sectionOrder: [
        'categories',
        'bestsellers',
        'destinations',
        'trust',
        'experiences',
        'luxury',
        'about',
        'faq',
        'journal',
        'newsletter',
        'partners',
        'contact',
      ].map((section) => ({ section, visible: true })),
      seo: {
        metaTitle: 'The Next Horizon | Private Treks, Tours & Himalaya Journeys',
        metaDescription:
          'Private Himalayan treks, cultural tours and helicopter journeys across Nepal. Explore Everest, Annapurna, Langtang, Manaslu and beyond with a Nepal-based team.',
      },
    } as never,
  })

  // ── About page copy ───────────────────────────────────────────────────────
  await payload.updateGlobal({
    slug: 'about-page',
    overrideAccess: true,
    context: ctx,
    data: {
      _status: 'published',
      heading: 'Travel with people who know the ground.',
      intro:
        'The Next Horizon is a Nepal-based travel company for Himalayan treks, cultural journeys and helicopter flights.',
      image: image('about'),
      mission:
        'To make travelling in Nepal feel clear, personal and worth the time — with honest plans, local knowledge and a pace that leaves room to notice where you are.',
      story: rt(
        'The Next Horizon plans treks, tours and helicopter journeys across Nepal. We bring together practical planning and the human side of travel, so you feel prepared, welcome and connected to the places you visit.',
        'Every trip starts with a conversation about your dates, interests, fitness and pace. From there we suggest routes, explain what each day involves, and adjust the plan until it fits.',
        'We focus on Nepal’s great treks, its heritage cities and wildlife parks, and scenic helicopter flights. The aim is not to sell you the biggest trip. It is to help you choose the right one.',
      ),
      values: [
        { title: 'Clear, honest information', text: 'We explain what each trip involves, from daily walking times to altitude, so you can choose with confidence.' },
        { title: 'Your pace, your trip', text: 'Private and small-group trips that adapt to your fitness, interests and dates.' },
        { title: 'Respect for people and places', text: 'Travel that values the communities, cultures and landscapes we visit.' },
      ],
      seo: {
        metaTitle: 'About The Next Horizon | Nepal Travel Company',
        metaDescription:
          'Meet The Next Horizon, a Nepal-based travel company planning Himalayan treks, cultural tours and helicopter journeys with local knowledge.',
      },
    } as never,
  })

  payload.logger.info('Content enhancement complete.')
}

await seed()
process.exit(0)
