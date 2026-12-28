// Shared option lists used by both the CMS schema and the website.
// Adding a new destination or travel style here makes it available in the
// admin panel and in the trip finder at the same time.

export const TRAVEL_STYLES = [
  { label: 'Trekking', value: 'trekking' },
  { label: 'Peak climbing', value: 'peak-climbing' },
  { label: 'Cultural tour', value: 'cultural' },
  { label: 'City experience', value: 'city' },
  { label: 'Wildlife & nature', value: 'wildlife' },
  { label: 'Adventure activity', value: 'adventure' },
  { label: 'Family journey', value: 'family' },
  { label: 'Luxury travel', value: 'luxury' },
  { label: 'Pilgrimage & heritage', value: 'pilgrimage' },
  { label: 'Helicopter tour', value: 'helicopter' },
] as const

export const TRIP_LENGTHS = [
  { label: '1–3 days', value: '1-3', min: 1, max: 3 },
  { label: '4–7 days', value: '4-7', min: 4, max: 7 },
  { label: '8–14 days', value: '8-14', min: 8, max: 14 },
  { label: '15+ days', value: '15+', min: 15, max: 999 },
] as const

export const TRIP_BADGES = [
  { label: 'Best seller', value: 'bestseller' },
  { label: 'Recommended', value: 'recommended' },
  { label: 'Luxury', value: 'luxury' },
  { label: 'Great value', value: 'budget' },
  { label: 'Short escape', value: 'short' },
  { label: 'Seasonal offer', value: 'seasonal' },
  { label: 'New for this season', value: 'new' },
] as const

export const PRICE_BANDS = [
  { label: 'Under US$1,000', value: 'under-1000', min: 0, max: 999 },
  { label: 'US$1,000–2,000', value: '1000-2000', min: 1000, max: 2000 },
  { label: 'US$2,000–3,500', value: '2000-3500', min: 2000, max: 3500 },
  { label: 'US$3,500+', value: '3500-plus', min: 3500, max: 100000 },
] as const

export const CATEGORY_ICONS: Record<string, string> = {
  trekking: 'M3 20 9 7l4 6 2.5-4L21 20Z',
  everest: 'M3 20 10 5l3 6 2-3 6 12Z',
  annapurna: 'M2 20 8 8l3 5 3-7 8 14Z',
  langtang: 'M3 20 9 9l3 4 3-6 6 13Z',
  manaslu: 'M2 20 10 6l4 8 2-3 6 9Z',
  culture: 'M4 20h16M6 20V9l6-4 6 4v11M9 20v-5h6v5',
  adventure: 'M4 18c3-1 3-6 6-6s3 5 6 5 4-3 4-3M4 6h7M4 10h5',
  peak: 'M3 20 10 4l4 8 2-3 5 11Z',
  helicopter: 'M4 8h16M12 8v4M6 16a6 6 0 0 1 12 0M3 18h18',
  day: 'M12 4v3M12 17v3M4 12h3M17 12h3M6.3 6.3l2.1 2.1M15.6 15.6l2.1 2.1M17.7 6.3l-2.1 2.1M8.4 15.6l-2.1 2.1',
  luxury: 'M12 3l2.6 5.6 6.1.8-4.5 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L3.3 9.4l6.1-.8Z',
  custom: 'M4 7h10M18 7h2M4 17h2M10 17h10M14 4v6M8 14v6',
  family: 'M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM17 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM2 20c0-3 2.7-5 6-5s6 2 6 5M14 20c0-2 1.5-3.5 3.5-3.5S21 18 21 20',
  wildlife: 'M4 17c0-4 3-7 8-7s8 3 8 7M8 6l2 4M16 6l-2 4M9 17h.01M15 17h.01',
}

/** Maps a CMS category slug to one of the line icons above. */
export const CATEGORY_ICON_BY_SLUG: Record<string, string> = {
  'trekking-in-nepal': 'trekking',
  'everest-region-treks': 'everest',
  'annapurna-region-treks': 'annapurna',
  'langtang-region-treks': 'langtang',
  'manaslu-region-treks': 'manaslu',
  'cultural-historical-tours': 'culture',
  'adventure-activities': 'adventure',
  'peak-climbing': 'peak',
  'helicopter-tours': 'helicopter',
  'day-tours-short-hikes': 'day',
  'luxury-travel-packages': 'luxury',
  'customized-private-trips': 'custom',
  'family-group-tours': 'family',
  'wildlife-nature-tours': 'wildlife',
}

export const iconForKey = (key?: string | null) => (key ? CATEGORY_ICONS[key] : undefined)


export const DIFFICULTY = [
  {
    label: 'Easy',
    value: 'easy',
    explainer: 'Gentle walking on good paths. Suitable for most active people.',
  },
  {
    label: 'Moderate',
    value: 'moderate',
    explainer: 'Several hours of walking a day with ascents and descents. Some hiking experience helps.',
  },
  {
    label: 'Challenging',
    value: 'challenging',
    explainer: 'Long days at high altitude. You should be fit and comfortable walking 5–7 hours a day.',
  },
  {
    label: 'Strenuous',
    value: 'strenuous',
    explainer:
      'Very long days, high passes and remote terrain. Prior multi-day trekking experience is strongly recommended.',
  },
] as const

export const SEASONS = [
  { label: 'Spring (March–May)', value: 'spring' },
  { label: 'Summer / monsoon (June–August)', value: 'monsoon' },
  { label: 'Autumn (September–November)', value: 'autumn' },
  { label: 'Winter (December–February)', value: 'winter' },
] as const

export const CONTENT_STATUS = [
  { label: 'Sample – show "final details confirmed in your quote" note', value: 'placeholder' },
  { label: 'Final – checked by The Next Horizon', value: 'verified' },
] as const

export const labelFor = (
  list: ReadonlyArray<{ label: string; value: string }>,
  value?: string | null,
): string => list.find((o) => o.value === value)?.label ?? value ?? ''
