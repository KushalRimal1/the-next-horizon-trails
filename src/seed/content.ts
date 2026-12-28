import { rt } from './lexical'

/*
 * Starter content for The Next Horizon.
 * Itineraries follow the standard published routes used by established Nepal
 * operators, written in our own words. Altitudes are commonly published figures.
 * Prices are left empty ("On request") until the company sets them.
 * `img` values are keys from photos.ts.
 */

type Day = {
  day: string
  title: string
  description: string
  walkingTime?: string
  overnightAltitude?: number
  highestPointToday?: number
  meals?: ('breakfast' | 'lunch' | 'dinner')[]
  accommodation?: string
  img?: string
}

const BLD: Day['meals'] = ['breakfast', 'lunch', 'dinner']
const B: Day['meals'] = ['breakfast']

export const destinations = [
  { key: 'everest', name: 'Everest', country: 'Nepal', tagline: 'High trails and Sherpa culture', img: 'd_everest', sortOrder: 10 },
  { key: 'annapurna', name: 'Annapurna', country: 'Nepal', tagline: 'Mountain villages and viewpoints', img: 'd_annapurna', sortOrder: 20 },
  { key: 'manaslu', name: 'Manaslu', country: 'Nepal', tagline: 'Remote valleys and high passes', img: 'd_manaslu', sortOrder: 30 },
  { key: 'langtang', name: 'Langtang', country: 'Nepal', tagline: 'Glaciers and Tamang villages', img: 'd_langtang', sortOrder: 40 },
  { key: 'kathmandu-valley', name: 'Kathmandu Valley', country: 'Nepal', tagline: 'Heritage, food and city life', img: 'd_kathmandu', sortOrder: 50 },
  { key: 'pokhara', name: 'Pokhara', country: 'Nepal', tagline: 'Lakeside town below the Annapurnas', img: 'd_pokhara', sortOrder: 60 },
  { key: 'chitwan', name: 'Chitwan', country: 'Nepal', tagline: 'Jungle, rhinos and river life', img: 'd_chitwan', sortOrder: 70 },
  { key: 'lumbini', name: 'Lumbini', country: 'Nepal', tagline: 'Birthplace of the Buddha', img: 'd_lumbini', sortOrder: 80 },
  { key: 'mustang', name: 'Mustang', country: 'Nepal', tagline: 'High desert and Tibetan culture', img: 'd_mustang', sortOrder: 90 },
]

const ktmArrive = (img?: string): Day => ({
  day: '1',
  title: 'Arrive in Kathmandu (1,400 m)',
  description: 'We meet you at Tribhuvan International Airport and take you to your hotel. In the evening we check your gear, go through the trek plan and answer any questions.',
  overnightAltitude: 1400,
  accommodation: 'Hotel in Kathmandu',
  img,
})
const departDay = (day: string): Day => ({
  day,
  title: 'Departure',
  description: 'Free time for last-minute shopping before we drive you to the airport for your flight home.',
  meals: B,
})

const trekIncluded = [
  'Airport pick-up and drop-off in Kathmandu',
  'Hotel nights in Kathmandu as per the itinerary, with breakfast',
  'Domestic flights and ground transport as per the itinerary',
  'Licensed, English-speaking trekking guide',
  'Porter support (one porter for two trekkers)',
  'Teahouse accommodation and three meals a day on the trek',
  'All trekking permits and conservation area fees',
  'First-aid kit carried by your guide',
]
const trekExcluded = [
  'International flights and Nepal visa',
  'Travel insurance covering trekking at altitude and helicopter evacuation',
  'Lunch and dinner in Kathmandu and Pokhara',
  'Personal trekking gear',
  'Drinks, hot showers, Wi-Fi and battery charging on the trail',
  'Tips for guides and porters',
]

const packing = [
  'Broken-in trekking boots and light shoes for the evenings',
  'Thermal base layers, a fleece and a warm down jacket',
  'Waterproof jacket and trousers',
  'Warm hat, sun hat, gloves and a buff',
  'Sunglasses, sunscreen and lip balm',
  'Head torch with spare batteries',
  'Water bottles and a water purification method',
  'Sleeping bag rated for cold nights (we can rent one in Kathmandu)',
  'Personal first-aid kit and any prescription medicines',
  'Daypack (25–35 L) with a rain cover',
]

const preparation = rt(
  'You don’t need to be an athlete, but the fitter you are, the more you’ll enjoy the trail. Expect five to seven hours of walking on most days, with long climbs and descents on stone steps.',
  { h3: 'Start training two to three months before you travel' },
  {
    ul: [
      'Go on regular hill walks of four hours or more, carrying a daypack.',
      'Add stair climbing, cycling or running to build stamina.',
      'Walk at least a few days back to back to see how your body recovers.',
      'Break in your boots well before the trip.',
    ],
  },
  { h3: 'Talk to your doctor' },
  'See your doctor before you travel, especially if you have a medical condition, and ask about vaccinations and medication for high altitude.',
)

const safety = rt(
  { h3: 'Altitude in plain English' },
  'As you climb higher, each breath holds less oxygen. Your body needs time to adjust, which is called **acclimatization**. That is why this itinerary climbs gradually and includes rest days.',
  'Early signs of altitude sickness (acute mountain sickness, or AMS) include headache, nausea, tiredness, dizziness and poor sleep. Tell your guide straight away if you notice any of them. If symptoms get worse, the plan is to stop climbing and descend, which is the most effective treatment.',
  { h3: 'On the trail' },
  {
    ul: [
      'Your guide checks how everyone is feeling every morning and evening.',
      'Drink plenty of water and walk at a steady, comfortable pace.',
      'Avoid alcohol at altitude.',
      'The day plan can change for weather or health. Your safety always comes first.',
    ],
  },
  { h3: 'Travel insurance' },
  'Your insurance must cover trekking at the highest altitude on this route, plus emergency helicopter evacuation and medical treatment. We ask for a copy before departure.',
)

const trekFaqs = (permits: string, fitness: string) => [
  { question: 'How fit do I need to be?', answer: fitness },
  {
    question: 'When is the best time to go?',
    answer: 'Spring (March to May) and autumn (late September to November) usually bring the most stable weather and clearest mountain views. Winter is colder but quieter. The summer monsoon (June to August) brings rain and cloud.',
  },
  { question: 'Which permits do I need?', answer: `${permits} We arrange all permits for you. Permit rules can change, so we confirm the current requirements when you book.` },
  {
    question: 'Can I join as a solo traveler?',
    answer: 'Yes. You can trek privately with your own guide and porter, or ask us about joining other travelers on the same dates.',
  },
]

export const treks = [
  {
    title: 'Everest Base Camp Trek',
    slug: 'everest-base-camp-trek',
    destination: 'everest',
    hero: 'ebc_hero',
    gallery: ['ebc_sunset', 'ebc_amadablam', 'ebc_gorakshep', 'ebc_pheriche', 'd_everest'],
    summary: 'Follow the Khumbu trails through Sherpa villages and Buddhist monasteries to the foot of the world’s highest mountain.',
    durationDays: 16,
    difficulty: 'challenging',
    maxAltitude: 5545,
    maxAltitudeLabel: 'Kala Patthar viewpoint',
    bestSeasons: ['spring', 'autumn'],
    groupSize: 'Private or small group (2–12)',
    startEnd: 'Starts and ends in Kathmandu',
    accommodation: 'Hotel in Kathmandu. Teahouses (simple mountain lodges) on the trek, mostly twin rooms with shared bathrooms at higher altitudes.',
    meals: 'Breakfast in Kathmandu. Breakfast, lunch and dinner on the trek, from teahouse menus with Nepali and international dishes.',
    featured: true,
    sortOrder: 10,
    overview: rt(
      'The trek to Everest Base Camp is one of the great walks of the world. From the mountain airstrip at Lukla, the trail follows the Dudh Koshi river into the Khumbu, the homeland of the Sherpa people, inside Sagarmatha National Park.',
      'You cross high suspension bridges draped with prayer flags, stay in the trading town of Namche Bazaar and visit Tengboche Monastery, with Ama Dablam, Lhotse and Everest rising ever closer. Two acclimatization days help your body adjust before you reach base camp at 5,364 m.',
      'The highlight for many is sunrise from Kala Patthar (5,545 m), the best viewpoint for Everest itself, before the long descent back to Lukla.',
    ),
    highlights: [
      'Sunrise view of Everest from Kala Patthar (5,545 m)',
      'Stand at Everest Base Camp beside the Khumbu Icefall',
      'Namche Bazaar, the lively Sherpa trading town',
      'Tengboche Monastery and its mountain setting',
      'Ama Dablam, Lhotse and Nuptse along the trail',
      'The famous mountain flight to and from Lukla',
    ],
    itinerary: [
      ktmArrive('ktm_thamel'),
      { day: '2', title: 'Kathmandu sightseeing and trek preparation', description: 'A guided visit to Swayambhunath Stupa and the old city, then a full trek briefing with your guide. Time to pick up any last gear.', overnightAltitude: 1400, accommodation: 'Hotel in Kathmandu', meals: B, img: 'ktm_swayambhu' },
      { day: '3', title: 'Fly to Lukla (2,860 m), trek to Phakding (2,610 m)', description: 'An early, scenic 35-minute flight lands at Lukla’s mountain airstrip. A gentle first walk down through villages and fields to Phakding beside the Dudh Koshi river.', walkingTime: '3–4 hours', overnightAltitude: 2610, highestPointToday: 2860, accommodation: 'Teahouse', meals: BLD, img: 'ebc_lukla' },
      { day: '4', title: 'Trek to Namche Bazaar (3,440 m)', description: 'Cross several suspension bridges, enter Sagarmatha National Park at Monjo, then climb steeply to Namche Bazaar. On a clear day you get your first glimpse of Everest on the way up.', walkingTime: '6–7 hours', overnightAltitude: 3440, accommodation: 'Teahouse', meals: BLD, img: 'ebc_phakding' },
      { day: '5', title: 'Acclimatization day in Namche Bazaar', description: 'Climb to the Everest View Hotel (3,880 m) for a panorama of Everest, Lhotse and Ama Dablam, then return to Namche to rest. Climbing high and sleeping low helps your body adjust.', walkingTime: '3–4 hours', overnightAltitude: 3440, highestPointToday: 3880, accommodation: 'Teahouse', meals: BLD, img: 'ebc_view' },
      { day: '6', title: 'Trek to Tengboche (3,860 m)', description: 'A beautiful balcony trail with views of Ama Dablam, then down to the river and up through rhododendron forest to Tengboche, home of the region’s best-known monastery.', walkingTime: '5–6 hours', overnightAltitude: 3860, accommodation: 'Teahouse', meals: BLD, img: 'ebc_tengboche' },
      { day: '7', title: 'Trek to Dingboche (4,410 m)', description: 'Walk through Pangboche, the oldest village in the region, into the Imja valley. Dingboche sits among stone-walled fields with Ama Dablam towering above.', walkingTime: '5–6 hours', overnightAltitude: 4410, accommodation: 'Teahouse', meals: BLD, img: 'ebc_dingboche' },
      { day: '8', title: 'Acclimatization day in Dingboche', description: 'A hike up Nangkartshang hill (about 5,080 m) for views of Makalu, Lhotse and Island Peak, then an easy afternoon in Dingboche.', walkingTime: '4–5 hours', overnightAltitude: 4410, highestPointToday: 5080, accommodation: 'Teahouse', meals: BLD, img: 'ebc_amadablam' },
      { day: '9', title: 'Trek to Lobuche (4,940 m)', description: 'Walk up the wide valley to Thukla, then climb to the memorial cairns for climbers on the ridge before reaching Lobuche below the Khumbu glacier.', walkingTime: '5–6 hours', overnightAltitude: 4940, accommodation: 'Teahouse', meals: BLD, img: 'ebc_lobuche' },
      { day: '10', title: 'Trek to Gorak Shep (5,164 m) and Everest Base Camp (5,364 m)', description: 'Follow the edge of the Khumbu glacier to Gorak Shep, have lunch, then continue to Everest Base Camp at the foot of the Khumbu Icefall. Return to Gorak Shep for the night.', walkingTime: '7–8 hours', overnightAltitude: 5164, highestPointToday: 5364, accommodation: 'Teahouse', meals: BLD, img: 'ebc_ebc' },
      { day: '11', title: 'Sunrise on Kala Patthar (5,545 m), trek to Pheriche (4,371 m)', description: 'An early climb up Kala Patthar for sunrise over Everest, the best view of the mountain on the whole trek. Then a long descent to Pheriche, where the thicker air feels wonderful.', walkingTime: '7–8 hours', overnightAltitude: 4371, highestPointToday: 5545, accommodation: 'Teahouse', meals: BLD, img: 'ebc_kp' },
      { day: '12', title: 'Trek back to Namche Bazaar (3,440 m)', description: 'Retrace your steps past Pangboche and Tengboche, enjoying views you may have missed on the way up.', walkingTime: '6–7 hours', overnightAltitude: 3440, accommodation: 'Teahouse', meals: BLD, img: 'ebc_namche' },
      { day: '13', title: 'Trek to Lukla (2,860 m)', description: 'The last day on the trail, down to the river and back up to Lukla. An evening to celebrate with your guide and porters.', walkingTime: '6–7 hours', overnightAltitude: 2860, accommodation: 'Teahouse', meals: BLD, img: 'ebc_namche2' },
      { day: '14', title: 'Fly back to Kathmandu', description: 'A morning flight back to Kathmandu and the rest of the day to relax.', overnightAltitude: 1400, accommodation: 'Hotel in Kathmandu', meals: B },
      { day: '15', title: 'Spare day in Kathmandu', description: 'Mountain flights are often delayed by weather, so we keep a spare day. If you don’t need it, explore Boudhanath Stupa or the old city.', overnightAltitude: 1400, accommodation: 'Hotel in Kathmandu', meals: B, img: 'ktm_boudha' },
      departDay('16'),
    ] as Day[],
    faqs: trekFaqs(
      'You need the Sagarmatha National Park entry permit and the Khumbu Pasang Lhamu Rural Municipality permit.',
      'This is a demanding trek at high altitude. You should be comfortable walking five to seven hours a day on uneven trails, several days in a row. Previous hiking experience helps a lot.',
    ),
  },
  {
    title: 'Annapurna Base Camp Trek',
    slug: 'annapurna-base-camp-trek',
    destination: 'annapurna',
    hero: 'abc_hero',
    gallery: ['abc_pano', 'abc_tadapani', 'd_annapurna', 'abc_ghorepani'],
    summary: 'Sunrise from Poon Hill, rhododendron forests and Gurung villages, then into the Annapurna Sanctuary, a basin ringed by giant peaks.',
    durationDays: 14,
    difficulty: 'moderate',
    maxAltitude: 4130,
    maxAltitudeLabel: 'Annapurna Base Camp',
    bestSeasons: ['spring', 'autumn'],
    groupSize: 'Private or small group (2–12)',
    startEnd: 'Starts and ends in Kathmandu, via Pokhara',
    accommodation: 'Hotels in Kathmandu and Pokhara. Teahouses on the trek.',
    meals: 'Breakfast in the cities. Breakfast, lunch and dinner on the trek.',
    featured: true,
    sortOrder: 20,
    overview: rt(
      'This classic route combines two of the Annapurna region’s best experiences. First you climb through Gurung villages and rhododendron forest to Ghorepani for sunrise from Poon Hill, with Dhaulagiri and the Annapurnas glowing in the first light.',
      'Then the trail turns north into the Modi Khola gorge and up into the Annapurna Sanctuary. At Annapurna Base Camp (4,130 m) you stand in a natural amphitheatre surrounded by Annapurna I, Annapurna South, Hiunchuli and the sharp summit of Machapuchare.',
      'On the way down, a soak in the natural hot springs at Jhinu Danda is the perfect reward.',
    ),
    highlights: [
      'Sunrise over Dhaulagiri and Annapurna from Poon Hill (3,210 m)',
      'A full circle of peaks inside the Annapurna Sanctuary',
      'Close views of Machapuchare (Fishtail)',
      'Gurung villages and terraced hillsides',
      'Natural hot springs at Jhinu Danda',
      'Time in lakeside Pokhara',
    ],
    itinerary: [
      ktmArrive('ktm_durbar'),
      { day: '2', title: 'Drive or fly to Pokhara (822 m)', description: 'A scenic six- to seven-hour drive, or a 25-minute flight, to the lakeside town of Pokhara. Evening walk along Phewa Lake.', overnightAltitude: 822, accommodation: 'Hotel in Pokhara', meals: B, img: 'abc_pokhara' },
      { day: '3', title: 'Drive to Nayapul, trek to Tikhedhunga (1,540 m)', description: 'A short drive to the trailhead, then an easy walk along the Bhurungdi river through villages and terraced fields.', walkingTime: '3–4 hours', overnightAltitude: 1540, accommodation: 'Teahouse', meals: BLD },
      { day: '4', title: 'Trek to Ghorepani (2,860 m)', description: 'A long climb up thousands of stone steps to Ulleri, then through oak and rhododendron forest to the hill village of Ghorepani.', walkingTime: '6–7 hours', overnightAltitude: 2860, accommodation: 'Teahouse', meals: BLD, img: 'abc_ulleri' },
      { day: '5', title: 'Sunrise on Poon Hill (3,210 m), trek to Tadapani (2,630 m)', description: 'An early climb to Poon Hill for sunrise over Dhaulagiri, Annapurna South and Machapuchare. Back for breakfast, then a forest trail to Tadapani.', walkingTime: '6–7 hours', overnightAltitude: 2630, highestPointToday: 3210, accommodation: 'Teahouse', meals: BLD, img: 'abc_poonhill' },
      { day: '6', title: 'Trek to Chhomrong (2,170 m)', description: 'Down through forest to the Kimrong Khola, then up to Chhomrong, a large Gurung village with close views of Annapurna South and Machapuchare.', walkingTime: '5–6 hours', overnightAltitude: 2170, accommodation: 'Teahouse', meals: BLD, img: 'abc_chhomrong' },
      { day: '7', title: 'Trek to Bamboo (2,310 m)', description: 'Descend the stone staircase to the Chhomrong Khola, then climb into the bamboo and rhododendron forest of the Modi Khola gorge.', walkingTime: '5–6 hours', overnightAltitude: 2310, accommodation: 'Teahouse', meals: BLD, img: 'abc_bamboo' },
      { day: '8', title: 'Trek to Deurali (3,230 m)', description: 'The valley narrows and the forest thins as you pass Dovan and the Himalaya lodge. Waterfalls tumble from the cliffs above.', walkingTime: '4–5 hours', overnightAltitude: 3230, accommodation: 'Teahouse', meals: BLD, img: 'abc_deurali' },
      { day: '9', title: 'Trek to Annapurna Base Camp (4,130 m)', description: 'Walk to Machapuchare Base Camp (3,700 m), then up the last gentle slope into the Sanctuary. Arrive at Annapurna Base Camp surrounded by peaks.', walkingTime: '4–5 hours', overnightAltitude: 4130, accommodation: 'Teahouse', meals: BLD, img: 'abc_abc' },
      { day: '10', title: 'Sunrise in the Sanctuary, trek back to Bamboo (2,310 m)', description: 'Watch the first light hit Annapurna I and Machapuchare, then retrace your steps down the valley.', walkingTime: '6–7 hours', overnightAltitude: 2310, highestPointToday: 4130, accommodation: 'Teahouse', meals: BLD, img: 'abc_sunset' },
      { day: '11', title: 'Trek to Jhinu Danda (1,780 m) and the hot springs', description: 'Back through Chhomrong and down to Jhinu Danda. A short walk below the village leads to natural hot springs by the river.', walkingTime: '5–6 hours', overnightAltitude: 1780, accommodation: 'Teahouse', meals: BLD, img: 'abc_jhinu' },
      { day: '12', title: 'Trek out and drive to Pokhara (822 m)', description: 'A short walk to the road, then a drive back to Pokhara for a well-earned rest by the lake.', walkingTime: '3–4 hours', overnightAltitude: 822, accommodation: 'Hotel in Pokhara', meals: ['breakfast', 'lunch'], img: 'pok_lake' },
      { day: '13', title: 'Return to Kathmandu', description: 'Drive or fly back to Kathmandu. Free afternoon.', overnightAltitude: 1400, accommodation: 'Hotel in Kathmandu', meals: B },
      departDay('14'),
    ] as Day[],
    faqs: trekFaqs(
      'You need the Annapurna Conservation Area Project (ACAP) permit.',
      'You should be comfortable walking five to six hours a day with many stone steps up and down. No climbing skills are needed.',
    ),
  },
  {
    title: 'Manaslu Circuit Trek',
    slug: 'manaslu-circuit-trek',
    destination: 'manaslu',
    hero: 'man_hero',
    gallery: ['man_sunrise', 'd_manaslu', 'man_bc', 'man_lho'],
    summary: 'A remote, less-crowded circuit around the world’s eighth-highest mountain, crossing the Larkya La pass at 5,106 m.',
    durationDays: 14,
    difficulty: 'strenuous',
    maxAltitude: 5106,
    maxAltitudeLabel: 'Larkya La pass',
    bestSeasons: ['spring', 'autumn'],
    groupSize: 'Minimum 2 trekkers (restricted area rule)',
    startEnd: 'Starts and ends in Kathmandu',
    accommodation: 'Hotel in Kathmandu. Simple teahouses on the trek; facilities are more basic than on the Everest and Annapurna routes.',
    meals: 'Breakfast in Kathmandu. Breakfast, lunch and dinner on the trek.',
    featured: true,
    sortOrder: 30,
    overview: rt(
      'The Manaslu Circuit loops around Manaslu (8,163 m), the eighth-highest mountain on Earth. It starts in the deep, green gorge of the Budhi Gandaki river and climbs into high valleys where Tibetan Buddhist culture shapes daily life, with mani walls, chortens and old monasteries.',
      'After acclimatizing at Samagaon and Samdo, you cross the Larkya La pass (5,106 m), one of the most dramatic pass crossings in the Himalaya, and descend through forest to the Marsyangdi valley.',
      'Because Manaslu is a restricted area, you must trek with a licensed guide and at least one other trekker. That keeps numbers low and the trail peaceful.',
    ),
    highlights: [
      'Crossing the Larkya La pass (5,106 m)',
      'Quiet trails with far fewer trekkers',
      'Tibetan-influenced villages of Lho, Samagaon and Samdo',
      'Close views of Manaslu from Samagaon',
      'The dramatic Budhi Gandaki river gorge',
    ],
    itinerary: [
      ktmArrive('ktm_pashupati'),
      { day: '2', title: 'Drive to Machha Khola (869 m)', description: 'A long, scenic drive west from Kathmandu, then along the Budhi Gandaki river on a rough road to the village of Machha Khola.', walkingTime: '8–9 hours by road', overnightAltitude: 869, accommodation: 'Teahouse', meals: BLD },
      { day: '3', title: 'Trek to Jagat (1,340 m)', description: 'Follow the river past waterfalls and the small hot springs at Tatopani. The narrow trail climbs to Jagat, where the restricted area begins.', walkingTime: '6–7 hours', overnightAltitude: 1340, accommodation: 'Teahouse', meals: BLD, img: 'man_jagat' },
      { day: '4', title: 'Trek to Deng (1,860 m)', description: 'Cross the river several times on suspension bridges as the gorge deepens, passing Philim and entering bamboo forest.', walkingTime: '6–7 hours', overnightAltitude: 1860, accommodation: 'Teahouse', meals: BLD, img: 'man_budhi' },
      { day: '5', title: 'Trek to Namrung (2,630 m)', description: 'Climb through forest and small villages. From Namrung the first snow peaks appear at the head of the valley.', walkingTime: '6–7 hours', overnightAltitude: 2630, accommodation: 'Teahouse', meals: BLD },
      { day: '6', title: 'Trek to Lho (3,180 m)', description: 'Pass mani walls and chortens through Nupri villages. Lho’s monastery has one of the best views of Manaslu on the trek.', walkingTime: '4–5 hours', overnightAltitude: 3180, accommodation: 'Teahouse', meals: BLD, img: 'man_lho' },
      { day: '7', title: 'Trek to Samagaon (3,530 m)', description: 'A short walk to Samagaon, the largest village in the upper valley, set in open fields below Manaslu.', walkingTime: '3–4 hours', overnightAltitude: 3530, accommodation: 'Teahouse', meals: BLD, img: 'man_sama' },
      { day: '8', title: 'Acclimatization day in Samagaon', description: 'Hike towards Manaslu Base Camp or to Pungyen Gompa for close views of the mountain and its glacier, then return to Samagaon.', walkingTime: '5–6 hours', overnightAltitude: 3530, accommodation: 'Teahouse', meals: BLD, img: 'man_bc' },
      { day: '9', title: 'Trek to Samdo (3,875 m)', description: 'An easy walk along the river to Samdo, the last village before the pass and only a day’s walk from the Tibetan border.', walkingTime: '3–4 hours', overnightAltitude: 3875, accommodation: 'Teahouse', meals: BLD, img: 'man_samdo' },
      { day: '10', title: 'Trek to Dharamsala (Larkya Phedi, 4,460 m)', description: 'Climb steadily to the basic lodge at Dharamsala, below the pass. An early night before the big day.', walkingTime: '4–5 hours', overnightAltitude: 4460, accommodation: 'Basic lodge', meals: BLD, img: 'man_phedi' },
      { day: '11', title: 'Cross the Larkya La (5,106 m), trek to Bimthang (3,720 m)', description: 'An early start across moraine to the prayer flags on the Larkya La, with views of Himlung, Cheo Himal and Annapurna II. A long, steep descent leads to the meadows of Bimthang.', walkingTime: '8–9 hours', overnightAltitude: 3720, highestPointToday: 5106, accommodation: 'Teahouse', meals: BLD, img: 'man_larkya' },
      { day: '12', title: 'Trek to Dharapani (1,860 m)', description: 'Morning views of Manaslu’s west face from Bimthang, then down through pine and rhododendron forest to the Marsyangdi valley.', walkingTime: '7–8 hours', overnightAltitude: 1860, accommodation: 'Teahouse', meals: BLD, img: 'man_bimthang' },
      { day: '13', title: 'Drive to Kathmandu', description: 'A long drive down the Marsyangdi valley via Besisahar, back to Kathmandu.', walkingTime: '9–10 hours by road', overnightAltitude: 1400, accommodation: 'Hotel in Kathmandu', meals: B, img: 'man_dharapani' },
      departDay('14'),
    ] as Day[],
    faqs: trekFaqs(
      'You need the Manaslu Restricted Area Permit, the Manaslu Conservation Area Project (MCAP) permit and the Annapurna Conservation Area Project (ACAP) permit. Restricted area rules require a licensed guide and at least two trekkers.',
      'This is a long, remote trek with a high pass crossing. It suits fit walkers who have done multi-day treks before. Pass day can take eight to nine hours.',
    ),
  },
  {
    title: 'Annapurna Circuit Trek',
    slug: 'annapurna-circuit-trek',
    destination: 'annapurna',
    hero: 'ac_hero',
    gallery: ['ac_pano', 'ac_kagbeni', 'ac_lake', 'd_annapurna'],
    summary: 'Cross the Thorong La pass on a classic circuit that changes from green rice terraces to the dry, high-mountain landscapes of Manang and Mustang.',
    durationDays: 14,
    difficulty: 'strenuous',
    maxAltitude: 5416,
    maxAltitudeLabel: 'Thorong La pass',
    bestSeasons: ['spring', 'autumn'],
    groupSize: 'Private or small group (2–12)',
    startEnd: 'Starts in Kathmandu, ends in Kathmandu via Pokhara',
    accommodation: 'Hotels in Kathmandu and Pokhara. Teahouses on the trek.',
    meals: 'Breakfast in the cities. Breakfast, lunch and dinner on the trek.',
    featured: true,
    sortOrder: 40,
    overview: rt(
      'The Annapurna Circuit is one of the most varied treks on Earth. It follows the Marsyangdi river from green, terraced valleys into the high, dry Manang valley, where stone villages and Tibetan Buddhist monasteries sit below the Annapurna and Gangapurna glaciers.',
      'After acclimatizing in Manang, you cross the Thorong La (5,416 m), one of the highest trekking passes in the world, and descend to the pilgrimage site of Muktinath and the windswept Kali Gandaki valley.',
      'The trek ends with a short mountain flight from Jomsom to Pokhara.',
    ),
    highlights: [
      'Crossing the Thorong La pass (5,416 m)',
      'The Manang valley and Gangapurna glacier lake',
      'Muktinath, sacred to Hindus and Buddhists',
      'Medieval Kagbeni at the gateway to Upper Mustang',
      'Huge changes in landscape and culture',
    ],
    itinerary: [
      ktmArrive('ktm_bhaktapur'),
      { day: '2', title: 'Drive to Dharapani (1,860 m)', description: 'Drive west to Besisahar, then by jeep up the Marsyangdi valley past waterfalls and suspension bridges to Dharapani.', walkingTime: '9–10 hours by road', overnightAltitude: 1860, accommodation: 'Teahouse', meals: BLD, img: 'ac_bridge' },
      { day: '3', title: 'Trek to Chame (2,670 m)', description: 'Through pine and fir forest with the first views of Annapurna II and Lamjung Himal. Chame is the district headquarters of Manang.', walkingTime: '5–6 hours', overnightAltitude: 2670, accommodation: 'Teahouse', meals: BLD, img: 'ac_chame' },
      { day: '4', title: 'Trek to Upper Pisang (3,300 m)', description: 'Pass the huge curved rock face of Paungda Danda and climb to Upper Pisang, an old stone village with a monastery and views of Annapurna II.', walkingTime: '5–6 hours', overnightAltitude: 3300, accommodation: 'Teahouse', meals: BLD, img: 'ac_pisang' },
      { day: '5', title: 'Trek to Manang (3,540 m) via Ngawal', description: 'The high route via Ghyaru and Ngawal (3,660 m) gives some of the best mountain views of the circuit and helps acclimatization.', walkingTime: '6–7 hours', overnightAltitude: 3540, highestPointToday: 3660, accommodation: 'Teahouse', meals: BLD, img: 'ac_manang' },
      { day: '6', title: 'Acclimatization day in Manang', description: 'Hike to Gangapurna glacier lake or up towards Ice Lake (about 4,600 m) for acclimatization, and visit the old Bragha monastery.', walkingTime: '3–6 hours', overnightAltitude: 3540, accommodation: 'Teahouse', meals: BLD, img: 'ac_lake' },
      { day: '7', title: 'Trek to Yak Kharka (4,018 m)', description: 'Leave the last trees behind on a gentle climb through yak pastures towards the pass.', walkingTime: '4–5 hours', overnightAltitude: 4018, accommodation: 'Teahouse', meals: BLD, img: 'ac_yak' },
      { day: '8', title: 'Trek to Thorong Phedi (4,450 m)', description: 'A short day to the foot of the pass, crossing a landslide area with care. Rest and prepare for an early start.', walkingTime: '3–4 hours', overnightAltitude: 4450, accommodation: 'Teahouse', meals: BLD },
      { day: '9', title: 'Cross the Thorong La (5,416 m), trek to Muktinath (3,800 m)', description: 'A pre-dawn start on a steep, steady climb to the prayer flags at the top of the pass. A long descent leads to Muktinath.', walkingTime: '8–9 hours', overnightAltitude: 3800, highestPointToday: 5416, accommodation: 'Teahouse', meals: BLD, img: 'ac_thorong' },
      { day: '10', title: 'Muktinath temple, then to Jomsom (2,720 m)', description: 'Visit the Muktinath temple complex, then walk or drive down past the medieval village of Kagbeni to Jomsom in the Kali Gandaki valley.', walkingTime: '5–6 hours', overnightAltitude: 2720, accommodation: 'Teahouse', meals: BLD, img: 'ac_muktinath' },
      { day: '11', title: 'Fly to Pokhara (822 m)', description: 'A short, spectacular morning flight between Dhaulagiri and Annapurna to Pokhara. Afternoon free by the lake.', overnightAltitude: 822, accommodation: 'Hotel in Pokhara', meals: B, img: 'ac_jomsom' },
      { day: '12', title: 'Free day in Pokhara', description: 'Rest, go boating on Phewa Lake or visit the World Peace Pagoda.', overnightAltitude: 822, accommodation: 'Hotel in Pokhara', meals: B, img: 'ac_pokhara' },
      { day: '13', title: 'Return to Kathmandu', description: 'Drive or fly back to Kathmandu.', overnightAltitude: 1400, accommodation: 'Hotel in Kathmandu', meals: B },
      departDay('14'),
    ] as Day[],
    faqs: trekFaqs(
      'You need the Annapurna Conservation Area Project (ACAP) permit.',
      'A long trek with a very high pass. You should be fit, ideally with previous multi-day trekking experience. Pass day takes eight to nine hours.',
    ),
  },
  {
    title: 'Langtang Valley Trek',
    slug: 'langtang-valley-trek',
    destination: 'langtang',
    hero: 'lt_hero',
    gallery: ['d_langtang', 'lt_lirung', 'lt_kyanjin'],
    summary: 'A shorter Himalayan trek close to Kathmandu, through Tamang villages and forest to glaciers and yak pastures at Kyanjin Gompa.',
    durationDays: 10,
    difficulty: 'moderate',
    maxAltitude: 4773,
    maxAltitudeLabel: 'Kyanjin Ri viewpoint',
    bestSeasons: ['spring', 'autumn'],
    groupSize: 'Private or small group (2–12)',
    startEnd: 'Starts and ends in Kathmandu',
    accommodation: 'Hotel in Kathmandu. Teahouses on the trek.',
    meals: 'Breakfast in Kathmandu. Breakfast, lunch and dinner on the trek.',
    featured: true,
    sortOrder: 50,
    overview: rt(
      'The Langtang valley lies just north of Kathmandu, close to the border with Tibet, yet feels a world away. The trail follows the Langtang Khola through forest home to red pandas and langur monkeys, then opens into a wide glacial valley grazed by yaks.',
      'Tamang culture is strong here, with prayer wheels, monasteries and cheese-making at Kyanjin Gompa. From Kyanjin Ri (4,773 m) you get a close panorama of Langtang Lirung and the surrounding glaciers.',
      'Because it is short and starts with a drive rather than a flight, Langtang is a great choice if you have limited time.',
    ),
    highlights: [
      'Panorama of Langtang Lirung from Kyanjin Ri (4,773 m)',
      'Tamang culture and the monastery at Kyanjin Gompa',
      'Forest trails with chances to see langur monkeys',
      'Glaciers and yak pastures in the upper valley',
      'No domestic flights needed',
    ],
    itinerary: [
      ktmArrive('ktm_swayambhu'),
      { day: '2', title: 'Drive to Syabrubesi (1,460 m)', description: 'A scenic drive north from Kathmandu through Trishuli Bazaar and Dhunche to Syabrubesi, the gateway to the valley.', walkingTime: '7–8 hours by road', overnightAltitude: 1460, accommodation: 'Teahouse', meals: BLD, img: 'lt_syabru' },
      { day: '3', title: 'Trek to Lama Hotel (2,470 m)', description: 'Cross the Bhote Koshi and follow the Langtang Khola up through oak and rhododendron forest.', walkingTime: '6–7 hours', overnightAltitude: 2470, accommodation: 'Teahouse', meals: BLD, img: 'lt_forest' },
      { day: '4', title: 'Trek to Langtang village (3,430 m)', description: 'The valley widens past Ghoda Tabela with views of Langtang Lirung. Langtang village was rebuilt after the 2015 earthquake.', walkingTime: '5–6 hours', overnightAltitude: 3430, accommodation: 'Teahouse', meals: BLD, img: 'lt_village' },
      { day: '5', title: 'Trek to Kyanjin Gompa (3,870 m)', description: 'A short walk past long mani walls and water-driven prayer wheels to Kyanjin Gompa, surrounded by glaciers.', walkingTime: '3–4 hours', overnightAltitude: 3870, accommodation: 'Teahouse', meals: BLD, img: 'lt_kyanjin' },
      { day: '6', title: 'Climb Kyanjin Ri (4,773 m) and explore', description: 'An early climb up Kyanjin Ri for a close panorama of Langtang Lirung and its glaciers. Afternoon at the monastery and the local cheese factory.', walkingTime: '5–6 hours', overnightAltitude: 3870, highestPointToday: 4773, accommodation: 'Teahouse', meals: BLD, img: 'lt_ri' },
      { day: '7', title: 'Trek back to Lama Hotel (2,470 m)', description: 'Retrace your steps down the valley, enjoying views of Langtang Lirung behind you.', walkingTime: '6–7 hours', overnightAltitude: 2470, accommodation: 'Teahouse', meals: BLD, img: 'lt_lirung' },
      { day: '8', title: 'Trek to Syabrubesi (1,460 m)', description: 'The last day on the trail, down through the forest to Syabrubesi.', walkingTime: '5–6 hours', overnightAltitude: 1460, accommodation: 'Teahouse', meals: BLD, img: 'lt_syabru2' },
      { day: '9', title: 'Drive to Kathmandu', description: 'Drive back to Kathmandu. Evening free.', walkingTime: '7–8 hours by road', overnightAltitude: 1400, accommodation: 'Hotel in Kathmandu', meals: B },
      departDay('10'),
    ] as Day[],
    faqs: trekFaqs(
      'You need the Langtang National Park entry permit.',
      'Suitable for most active people who are comfortable walking five to six hours a day. Previous hiking experience helps but is not essential.',
    ),
  },
].map((t) => ({ ...t, included: trekIncluded, excluded: trekExcluded, packingList: packing, preparation, safety, seasonsNote: 'Shoulder months (early March, late November) are quieter with cooler nights.' }))

const tourIncluded = ['Airport and hotel transfers', 'Hotel accommodation with breakfast', 'Private transport as per the itinerary', 'Licensed English-speaking tour guide', 'Entrance fees to the sites listed']
const tourExcluded = ['International flights and Nepal visa', 'Lunch and dinner unless stated', 'Travel insurance', 'Personal expenses and tips']
const tourFaqs = [
  { question: 'Can this tour be private?', answer: 'Yes. All our tours can run as private trips on your dates, and we can add extra days or combine them with a trek.' },
  { question: 'Is this tour suitable for families?', answer: 'Yes. The walking is easy and we can adjust the pace for children or older travelers.' },
]
const tourPractical = (extra: string) =>
  rt(
    'Dress modestly at temples and monasteries: cover shoulders and knees, remove shoes where asked, and walk clockwise around stupas and prayer wheels.',
    'Some Hindu temples do not allow non-Hindus inside. Your guide will tell you where you can go and where photography is allowed.',
    extra,
  )

export const tours = [
  {
    title: 'Kathmandu Valley Tour',
    slug: 'kathmandu-valley-tour',
    destination: 'kathmandu-valley',
    travelStyle: 'cultural',
    hero: 'ktm_hero',
    gallery: ['ktm_swayambhu', 'ktm_boudha', 'd_kathmandu', 'ktm_pashupati'],
    summary: 'Discover royal squares, Hindu temples and Buddhist stupas across Kathmandu, Patan and Bhaktapur with a local guide.',
    durationDays: 4,
    difficulty: 'easy',
    sortOrder: 10,
    groupSize: 'Private or small group',
    startEnd: 'Starts and ends in Kathmandu',
    overview: rt(
      'The Kathmandu Valley holds seven groups of monuments listed together as a UNESCO World Heritage Site: the old palace squares of Kathmandu, Patan and Bhaktapur, the Buddhist stupas of Swayambhunath and Boudhanath, and the Hindu temples of Pashupatinath and Changu Narayan.',
      'This tour visits the best of them at an unhurried pace, with time for local food, craft workshops and everyday life in the old Newar towns.',
    ),
    highlights: ['Kathmandu, Patan and Bhaktapur Durbar Squares', 'Boudhanath, one of the largest stupas in the world', 'Swayambhunath above the city', 'Evening prayers at Pashupatinath', 'Newar food and crafts'],
    itinerary: [
      { day: '1', title: 'Arrive in Kathmandu', description: 'Airport pick-up and transfer to your hotel. In the evening, a walk through the lively streets of Thamel with your guide.', accommodation: 'Hotel in Kathmandu', img: 'ktm_thamel' },
      { day: '2', title: 'Kathmandu Durbar Square and Swayambhunath', description: 'Explore the old royal palace square, the home of the living goddess Kumari, and the temples around it. In the afternoon, climb to Swayambhunath for views over the city.', walkingTime: 'Full day', accommodation: 'Hotel in Kathmandu', meals: B, img: 'ktm_durbar' },
      { day: '3', title: 'Pashupatinath and Boudhanath', description: 'Visit Pashupatinath, Nepal’s holiest Hindu temple on the Bagmati river, then walk around the great stupa of Boudhanath with Tibetan pilgrims at sunset.', walkingTime: 'Full day', accommodation: 'Hotel in Kathmandu', meals: B, img: 'ktm_pashupati' },
      { day: '4', title: 'Bhaktapur and Patan', description: 'Morning in Bhaktapur’s car-free squares and potters’ courtyards, afternoon in Patan’s Durbar Square and museum. Transfer to the airport or continue your journey.', walkingTime: 'Full day', meals: B, img: 'ktm_bhaktapur' },
    ] as Day[],
    practicalInfo: tourPractical('Entrance tickets are required for each Durbar Square and for Swayambhunath, Pashupatinath and Boudhanath. They are included in this tour.'),
  },
  {
    title: 'Pokhara Tour',
    slug: 'pokhara-tour',
    destination: 'pokhara',
    travelStyle: 'city',
    hero: 'pok_hero',
    gallery: ['d_pokhara', 'abc_pokhara', 'pok_lake'],
    summary: 'Lakeside Pokhara with boating on Phewa Lake, sunrise over the Annapurnas and the World Peace Pagoda.',
    durationDays: 3,
    difficulty: 'easy',
    sortOrder: 20,
    groupSize: 'Private or small group',
    startEnd: 'Starts and ends in Kathmandu',
    overview: rt(
      'Pokhara sits beside Phewa Lake with the Annapurna range and the sharp summit of Machapuchare rising straight behind it. It is Nepal’s most relaxed city and the starting point for many treks.',
      'This short tour includes sunrise from Sarangkot, a boat trip to the island temple of Tal Barahi and the hilltop World Peace Pagoda.',
    ),
    highlights: ['Sunrise over the Annapurna range from Sarangkot', 'Boating to Tal Barahi Temple on Phewa Lake', 'The World Peace Pagoda viewpoint', 'Lakeside cafés and a slower pace'],
    itinerary: [
      { day: '1', title: 'Fly or drive to Pokhara, Phewa Lake', description: 'A 25-minute flight or six- to seven-hour drive to Pokhara. In the afternoon, take a wooden boat across Phewa Lake to the island temple of Tal Barahi.', accommodation: 'Hotel in Pokhara', img: 'pok_barahi' },
      { day: '2', title: 'Sunrise at Sarangkot and the World Peace Pagoda', description: 'An early drive up to Sarangkot for sunrise over Dhaulagiri, Annapurna and Machapuchare. Later, walk up to the World Peace Pagoda and visit Davis Falls and the Gupteshwor cave.', walkingTime: 'Full day', accommodation: 'Hotel in Pokhara', meals: B, img: 'pok_pagoda' },
      { day: '3', title: 'Lakeside morning, return to Kathmandu', description: 'A slow morning by the lake before you fly or drive back to Kathmandu.', meals: B, img: 'pok_lake' },
    ] as Day[],
    practicalInfo: tourPractical('Sunrise at Sarangkot depends on the weather. Mornings are clearest from October to April.'),
  },
  {
    title: 'Chitwan Tour',
    slug: 'chitwan-tour',
    destination: 'chitwan',
    travelStyle: 'wildlife',
    hero: 'chi_hero',
    gallery: ['d_chitwan', 'chi_park', 'chi_birds'],
    summary: 'Look for one-horned rhinos, crocodiles and hundreds of bird species in the jungles and grasslands of Chitwan National Park.',
    durationDays: 3,
    difficulty: 'easy',
    sortOrder: 30,
    groupSize: 'Private or small group',
    startEnd: 'Starts and ends in Kathmandu',
    overview: rt(
      'Chitwan National Park, in Nepal’s southern lowlands, is a UNESCO World Heritage Site. Its forests, grasslands and rivers are home to the greater one-horned rhinoceros, Bengal tigers, gharial crocodiles and more than 500 bird species.',
      'This tour explores the park by canoe, on foot with experienced naturalists, and by jeep, with time to meet the Tharu people who have lived in the region for centuries.',
    ),
    highlights: ['Wildlife spotting in Chitwan National Park', 'A chance to see one-horned rhinoceros', 'Canoe trip on the Rapti river', 'Birdwatching with a naturalist', 'Tharu village and culture'],
    itinerary: [
      { day: '1', title: 'Drive to Chitwan, Tharu village and riverside sunset', description: 'A five- to six-hour drive to Sauraha on the edge of the park. Visit a Tharu village in the afternoon and watch the sun set over the Rapti river.', accommodation: 'Jungle lodge', meals: ['lunch', 'dinner'], img: 'chi_canoe' },
      { day: '2', title: 'Canoe, jungle walk and jeep safari', description: 'Glide down the Rapti river in a dugout canoe looking for crocodiles and birds, then walk through the forest with a naturalist. In the afternoon, a jeep safari deeper into the park.', walkingTime: 'Full day', accommodation: 'Jungle lodge', meals: BLD, img: 'chi_park' },
      { day: '3', title: 'Morning birdwatching, return to Kathmandu', description: 'An early bird walk, when the forest is most alive, then drive back to Kathmandu or continue to Pokhara or Lumbini.', meals: B, img: 'chi_birds' },
    ] as Day[],
    practicalInfo: tourPractical('Wear neutral colours on safari, bring binoculars and insect repellent, and follow your naturalist’s instructions at all times.'),
  },
  {
    title: 'Lumbini Tour',
    slug: 'lumbini-tour',
    destination: 'lumbini',
    travelStyle: 'pilgrimage',
    hero: 'lum_hero',
    gallery: ['d_lumbini', 'lum_monastery'],
    summary: 'Visit the birthplace of the Buddha, a UNESCO World Heritage Site with temples and monasteries from around the world.',
    durationDays: 2,
    difficulty: 'easy',
    sortOrder: 40,
    groupSize: 'Private or small group',
    startEnd: 'Starts and ends in Kathmandu',
    overview: rt(
      'Lumbini, in southern Nepal, is where Siddhartha Gautama, the Buddha, was born. At its heart is the Maya Devi Temple, built over the exact spot, and the Ashoka Pillar, raised by the Indian emperor Ashoka in 249 BCE.',
      'Around the sacred garden, a large monastic zone holds temples and monasteries built by Buddhist communities from many countries, each in its own architectural style.',
    ),
    highlights: ['The Maya Devi Temple and sacred garden', 'The Ashoka Pillar', 'Monasteries from Thailand, Myanmar, China and beyond', 'A calm, reflective atmosphere'],
    itinerary: [
      { day: '1', title: 'Fly to Bhairahawa, Maya Devi Temple', description: 'A short flight to Bhairahawa and transfer to Lumbini. Afternoon at the Maya Devi Temple, the Ashoka Pillar and the sacred pond.', accommodation: 'Hotel in Lumbini', img: 'lum_pillar' },
      { day: '2', title: 'The monastic zone, return to Kathmandu', description: 'Cycle or ride an electric cart around the monastic zone to visit monasteries from many countries, then fly back to Kathmandu.', meals: B, img: 'lum_monastery' },
    ] as Day[],
    practicalInfo: tourPractical('Lumbini is hot from April to June. The most comfortable months are October to March.'),
  },
  {
    title: 'Mustang Tour',
    slug: 'mustang-tour',
    destination: 'mustang',
    travelStyle: 'cultural',
    tourFormat: 'overland',
    hero: 'mus_hero',
    gallery: ['d_mustang', 'mus_chele', 'mus_kagbeni', 'mus_muktinath'],
    summary: 'Travel overland by jeep into the high desert of Upper Mustang, once the Kingdom of Lo, to the walled town of Lo Manthang.',
    durationDays: 10,
    difficulty: 'moderate',
    maxAltitude: 3840,
    maxAltitudeLabel: 'Lo Manthang',
    sortOrder: 50,
    groupSize: 'Minimum 2 travelers (restricted area rule)',
    startEnd: 'Starts and ends in Kathmandu, via Pokhara',
    overview: rt(
      'Mustang lies north of the Annapurna and Dhaulagiri ranges, in a dry rain-shadow region that looks nothing like the rest of Nepal: wind-carved canyons, red and ochre cliffs, and whitewashed villages surrounded by barley fields.',
      'Upper Mustang was the independent Kingdom of Lo until 2008 and keeps a strong Tibetan Buddhist culture. This tour travels by jeep with short walks, visiting Kagbeni, Ghami, Tsarang, the walled capital of Lo Manthang and ancient cliff caves.',
      'Upper Mustang is a restricted area. A special permit is required and you must travel with a licensed guide and at least one other traveler. We can also run this trip as a trek.',
    ),
    highlights: ['The walled town of Lo Manthang', 'Ancient cliff caves and cave monasteries', 'Tsarang and Ghami monasteries', 'Dramatic canyon landscapes', 'Muktinath temple on the way back'],
    itinerary: [
      { day: '1', title: 'Arrive in Kathmandu', description: 'Airport pick-up, transfer to your hotel and a trip briefing.', accommodation: 'Hotel in Kathmandu' },
      { day: '2', title: 'Fly or drive to Pokhara (822 m)', description: 'Travel to Pokhara and relax by Phewa Lake.', accommodation: 'Hotel in Pokhara', meals: B },
      { day: '3', title: 'Fly to Jomsom (2,720 m), drive to Kagbeni (2,810 m)', description: 'A dramatic early flight between Dhaulagiri and Annapurna to Jomsom, then a short drive up the Kali Gandaki to medieval Kagbeni.', accommodation: 'Lodge', meals: BLD, img: 'mus_jomsom' },
      { day: '4', title: 'Drive to Ghami (3,520 m)', description: 'Enter Upper Mustang and drive past Chhusang and Chele on a dirt road above the canyon, crossing high passes to Ghami.', accommodation: 'Lodge', meals: BLD, img: 'mus_ghami' },
      { day: '5', title: 'Ghami to Tsarang (3,560 m)', description: 'Pass the longest mani wall in Mustang and the red cliffs of Dhakmar. Visit Tsarang’s monastery and old palace.', accommodation: 'Lodge', meals: BLD, img: 'mus_tsarang' },
      { day: '6', title: 'Drive to Lo Manthang (3,840 m)', description: 'A short drive to the walled capital of the old Kingdom of Lo. Walk its narrow lanes and visit the Thubchen and Jampa monasteries.', overnightAltitude: 3840, accommodation: 'Lodge', meals: BLD, img: 'mus_lo' },
      { day: '7', title: 'Explore the cliff caves of Upper Mustang', description: 'A day trip to the caves and cave monasteries near Chhoser, cut into the cliffs centuries ago.', accommodation: 'Lodge in Lo Manthang', meals: BLD, img: 'mus_cave' },
      { day: '8', title: 'Drive to Muktinath (3,800 m)', description: 'Drive south through Upper Mustang to Muktinath and visit the temple complex, sacred to Hindus and Buddhists.', accommodation: 'Lodge', meals: BLD, img: 'mus_muktinath' },
      { day: '9', title: 'Drive to Jomsom (2,720 m)', description: 'A short drive down the valley to Jomsom with time to explore.', accommodation: 'Lodge', meals: BLD, img: 'mus_jomsom2' },
      { day: '10', title: 'Fly to Pokhara and continue to Kathmandu', description: 'A morning flight back to Pokhara and an onward flight or drive to Kathmandu.', meals: B },
    ] as Day[],
    practicalInfo: tourPractical('Upper Mustang requires a Restricted Area Permit and an ACAP permit, which we arrange. Roads are rough and dusty; bring a buff and sunglasses. Nights are cold even in summer.'),
  },
].map((t) => ({ ...t, bestSeasons: t.destination === 'mustang' ? ['spring', 'monsoon', 'autumn'] : ['spring', 'autumn', 'winter'], included: tourIncluded, excluded: tourExcluded, faqs: tourFaqs }))

export const heliTours = [
  {
    title: 'Everest Base Camp Helicopter Tour',
    slug: 'everest-base-camp-helicopter-tour',
    destination: 'everest',
    hero: 'heli_ev_hero',
    gallery: ['heli_lukla', 'ebc_sunset', 'ebc_view', 'ebc_kp'],
    summary: 'Fly from Kathmandu over the Khumbu to Kala Patthar and Everest Base Camp, with breakfast facing Everest, and be back by lunchtime.',
    durationText: 'About 4–5 hours',
    sortOrder: 10,
    featured: true,
    overview: rt(
      'The Everest helicopter tour is the fastest way to see the world’s highest mountain up close. You leave Kathmandu at dawn, refuel at Lukla, then fly up the Khumbu valley past Namche Bazaar and Tengboche.',
      'Weather permitting, the helicopter lands at Kala Patthar (5,545 m) for a few minutes facing Everest, then flies over Everest Base Camp. On the way back you stop for breakfast at a hotel in Syangboche with views of Everest and Ama Dablam.',
      'Because of the altitude, time on the ground at Kala Patthar is kept short for your safety.',
    ),
    highlights: ['Landing at Kala Patthar (5,545 m), weather permitting', 'Flying over Everest Base Camp and the Khumbu glacier', 'Breakfast with a view of Everest', 'Back in Kathmandu by lunchtime'],
    route: 'Kathmandu → Lukla (refuel) → up the Khumbu valley → Kala Patthar landing → over Everest Base Camp → breakfast stop at Syangboche → Lukla → Kathmandu. The exact route and landings depend on weather and the operator.',
    routeStops: ['Kathmandu (Tribhuvan Airport)', 'Lukla: refuelling stop', 'Kala Patthar (5,545 m): short landing facing Everest', 'Flight over Everest Base Camp', 'Syangboche (about 3,880 m): breakfast stop', 'Return to Kathmandu'],
  },
  {
    title: 'Annapurna Base Camp Helicopter Tour',
    slug: 'annapurna-base-camp-helicopter-tour',
    destination: 'annapurna',
    hero: 'heli_abc_hero',
    gallery: ['abc_abc', 'abc_pano', 'pok_hero'],
    summary: 'A morning flight from Pokhara up the Modi Khola gorge into the Annapurna Sanctuary, landing at base camp among giant peaks.',
    durationText: 'About 1.5–2 hours',
    sortOrder: 20,
    overview: rt(
      'This short flight from Pokhara follows the Modi Khola gorge between Annapurna South and Machapuchare and into the Annapurna Sanctuary, a high basin surrounded by mountains.',
      'Weather permitting, you land at Annapurna Base Camp (4,130 m) for a short stop to take in the circle of peaks, then fly back to Pokhara.',
    ),
    highlights: ['Landing at Annapurna Base Camp (4,130 m)', 'Close views of Machapuchare and Annapurna I', 'Flying through the Modi Khola gorge', 'Back in Pokhara in time for breakfast'],
    route: 'Pokhara → Modi Khola gorge → Annapurna Base Camp landing → Pokhara. The exact route and landing depend on weather and the operator.',
    routeStops: ['Pokhara airport', 'Flight up the Modi Khola gorge', 'Annapurna Base Camp (4,130 m): short landing', 'Return to Pokhara'],
  },
].map((t) => ({
  ...t,
  durationDays: 1,
  charterOptions: ['private', 'shared'],
  operatorVerified: false,
  included: ['Helicopter flight as described', 'Hotel pick-up and drop-off', 'National park and conservation fees', 'Breakfast stop where stated'],
  excluded: ['Travel insurance', 'Personal expenses', 'Extra charges for excess weight'],
  faqs: [
    { question: 'What happens if the weather is bad?', answer: 'Mountain flights only operate in safe conditions. If your flight can’t go, we reschedule. Refund and rescheduling terms are set by the helicopter operator and confirmed with you in writing before you book.' },
    { question: 'Is the altitude a problem on a helicopter tour?', answer: 'You spend only a few minutes at high altitude, so serious altitude sickness is unlikely, but you may feel breathless or light-headed. Tell us about any heart or lung conditions when you inquire.' },
  ],
}))

export const generalFaqs = [
  { question: 'Can you customise a trip?', answer: 'Yes. Tell us your dates, interests, group size and preferred pace, and we can discuss a tailored itinerary.', category: 'general', order: 10 },
  { question: 'Can I combine trekking with a city tour?', answer: 'That is a natural way to experience Nepal. We can help you combine a trek with Kathmandu, Pokhara or Chitwan to fit your time and comfort level.', category: 'general', order: 20 },
  { question: 'How do I get the trip price?', answer: 'Send an inquiry with your dates and group details. We’ll confirm what is available and send you a clear quote.', category: 'booking', order: 30 },
  { question: 'Are these published itineraries final?', answer: 'Trip details can change with season, access and availability. We’ll confirm the current plan before you book.', category: 'booking', order: 40 },
  { question: 'What is a teahouse?', answer: 'Teahouses are mountain lodges on Nepal’s main trekking routes. They offer a simple twin room and a warm dining room serving Nepali and international food. Facilities become more basic the higher you go.', category: 'trekking', order: 50 },
  { question: 'Do I need a visa for Nepal?', answer: 'Most visitors need a visa. Many nationalities can get a tourist visa on arrival at Kathmandu airport, but rules change and differ by country. Please check the official Department of Immigration of Nepal website before you travel.', category: 'travel', order: 60 },
]

export const posts = [
  {
    title: 'Choosing a trek that fits your time and pace',
    slug: 'choosing-a-trek-in-nepal',
    img: 'post_seasons',
    category: 'trekking-tips',
    excerpt: 'How to compare Nepal’s classic treks by length, daily walking, altitude and season, so you pick a route you’ll enjoy.',
    content: rt(
      'Nepal has treks for almost everyone, from four-day walks in the foothills to three-week expeditions over high passes. Four questions will narrow down your choice quickly.',
      { h2: '1. How many days do you have?' },
      'Count the days you can spend in Nepal, not just on the trail. Most treks need a day in Kathmandu at each end and a spare day for flight delays. With 10 days, Langtang works well. With two weeks, Annapurna Base Camp or the Annapurna Circuit fit. Everest Base Camp needs around 16 days.',
      { h2: '2. How high do you want to go?' },
      'Altitude, not distance, makes a trek hard. Annapurna Base Camp tops out at 4,130 m. Everest Base Camp and the Manaslu and Annapurna circuits go above 5,000 m and need acclimatization days.',
      { h2: '3. How do you feel about crowds?' },
      'Everest and Annapurna are popular in October and April. If you want quieter trails, consider Manaslu or Langtang, or travel in the shoulder months.',
      { h2: '4. When can you travel?' },
      'Spring and autumn are best for most routes. Winter is quiet and clear but cold. During the monsoon, rain-shadow regions like Mustang stay drier.',
      'Still unsure? Send us your dates and experience, and we’ll suggest two or three routes that fit.',
    ),
  },
  {
    title: 'Altitude sickness explained in plain English',
    slug: 'altitude-sickness-explained',
    img: 'post_altitude',
    category: 'trekking-tips',
    excerpt: 'What altitude sickness is, the signs to watch for, and the habits that help your body adjust on a Himalayan trek.',
    content: rt(
      'Many of Nepal’s best treks go above 3,000 metres. At these heights each breath holds less oxygen, and your body needs time to adapt. This is called acclimatization.',
      { h2: 'What is altitude sickness?' },
      'Acute mountain sickness (AMS) happens when you go up faster than your body can adjust. It can affect anyone, whatever their age or fitness.',
      { h2: 'Signs to watch for' },
      { ul: ['Headache', 'Nausea or loss of appetite', 'Tiredness and weakness', 'Dizziness', 'Poor sleep'] },
      'Mild symptoms are common and usually ease with rest. If they get worse, do not go higher. Going down is the most effective treatment. Severe altitude illness is a medical emergency.',
      { h2: 'Habits that help' },
      { ul: ['Climb gradually and take the rest days in your itinerary.', 'Drink plenty of water and avoid alcohol.', 'Walk at a steady, comfortable pace.', 'Tell your guide about any symptoms straight away.'] },
      'This article is general information, not medical advice. Speak to your doctor before travelling to high altitude.',
    ),
  },
  {
    title: 'What to pack for a teahouse trek',
    slug: 'what-to-pack-for-a-teahouse-trek',
    img: 'post_packing',
    category: 'planning',
    excerpt: 'A practical packing list for trekking in Nepal, built around layers, comfortable feet and a light bag.',
    content: rt(
      'On a teahouse trek you sleep in mountain lodges, so you don’t need a tent or cooking gear. The key is a good layering system and comfortable feet.',
      { h2: 'Clothing' },
      { ul: ['Thermal base layers', 'A fleece or warm mid layer', 'A down jacket for evenings at altitude', 'Waterproof jacket and trousers', 'Quick-dry trekking trousers and shirts', 'Warm hat, sun hat and gloves'] },
      { h2: 'Footwear' },
      'Bring trekking boots you have already walked in, plus light shoes for the evenings. Good socks matter as much as good boots.',
      { h2: 'Other essentials' },
      { ul: ['A sleeping bag for cold nights', 'Head torch', 'Water bottles and purification', 'Sunglasses, sunscreen and lip balm', 'A small first-aid kit', 'A power bank, as charging costs extra higher up'] },
      'If you trek with a porter, pack the rest in a soft duffel bag and keep it light. Ask us for the weight limit on your trek.',
    ),
  },
]

export const pages = [
  {
    title: 'Privacy policy',
    slug: 'privacy-policy',
    content: rt(
      'This privacy policy is a starting draft and must be reviewed by The Next Horizon and a qualified adviser before the website goes live.',
      { h2: 'What we collect' },
      'When you send an inquiry, we store the details you enter in the form (name, email, country, preferred trip, dates, group size and your message) so that we can reply to you.',
      { h2: 'How we use it' },
      'We use your details only to answer your inquiry and plan your trip. We do not sell your data.',
      { h2: 'Contact' },
      'For any questions about your data, please contact us using the details on our Contact page.',
    ),
  },
  {
    title: 'Booking terms and conditions',
    slug: 'booking-terms',
    content: rt(
      'Our full booking terms (deposits, payments, cancellations, refunds, itinerary changes, insurance and liability) will be published here. Until then, all terms are confirmed in writing with your quote before you book.',
    ),
  },
]
