import type { Field } from 'payload'
import { DIFFICULTY, SEASONS, TRIP_BADGES } from '@/lib/constants'
import {
  contentStatusField,
  faqArrayField,
  galleryField,
  itineraryField,
  listField,
  pricingGroup,
  seoFields,
  slugField,
} from '@/fields'

/** Fields shared by every bookable trip (treks, tours, helicopter tours). */
export const tripSidebarFields = (): Field[] => [
  slugField(),
  contentStatusField,
  {
    name: 'categories',
    label: 'Trip categories',
    type: 'relationship',
    relationTo: 'trip-categories',
    hasMany: true,
    admin: {
      position: 'sidebar',
      description:
        'Controls the category pages, navigation listings and related trips. A trip can belong to several categories.',
    },
  },
  {
    name: 'badges',
    label: 'Card labels',
    type: 'select',
    hasMany: true,
    options: TRIP_BADGES.map(({ label, value }) => ({ label, value })),
    admin: {
      position: 'sidebar',
      description:
        'Short labels shown on trip cards, e.g. "Best seller". Use only where the label is true.',
    },
  },
  {
    name: 'featured',
    type: 'checkbox',
    defaultValue: false,
    admin: {
      position: 'sidebar',
      description:
        'Shown automatically on the homepage when no manual trip selection is set. Lower display order appears first.',
    },
  },
  {
    name: 'sortOrder',
    type: 'number',
    defaultValue: 100,
    admin: { position: 'sidebar', description: 'Lower numbers appear first in listings.' },
  },
  {
    name: 'contentFormatOverride',
    dbName: 'fmt_override',
    label: 'Itinerary & format override',
    type: 'select',
    defaultValue: 'inherit',
    options: [
      { label: 'Use site-wide template setting', value: 'inherit' },
      { label: 'Detailed Accordion (First 2 days open)', value: 'detailed-accordion' },
      { label: 'Detailed All Expanded', value: 'detailed-expanded' },
      { label: 'Brief Summary List', value: 'brief-list' },
      { label: 'Text Only (Hide day photos)', value: 'text-only' },
    ],
    admin: {
      position: 'sidebar',
      description: 'Optionally override the global itinerary content format for this trip.',
    },
  },
]

export const tripBasics = (): Field[] => [
  { name: 'title', type: 'text', required: true, localized: true },
  { name: 'region', type: 'text' },
  {
    name: 'activityCategory',
    type: 'text',
    admin: {
      description:
        'For example trekking, cultural tour, wildlife, or scenic flight. Searchable and filterable in the trip table.',
    },
  },
  { name: 'startingPoint', type: 'text' },
  { name: 'endingPoint', type: 'text' },
  { name: 'transportation', type: 'textarea' },
  { name: 'routeMap', type: 'upload', relationTo: 'media' },
  {
    name: 'summary',
    type: 'textarea',
    required: true,
    localized: true,
    maxLength: 280,
    admin: { description: 'One or two sentences shown on trip cards and listings.' },
  },
  {
    name: 'destination',
    type: 'relationship',
    relationTo: 'destinations',
    required: true,
    admin: {
      description:
        'Used by the trip finder and destination tiles. Add new places under Trips → Destinations.',
    },
  },
  {
    name: 'heroImage',
    label: 'Main image',
    type: 'upload',
    relationTo: 'media',
    required: true,
  },
]

export const trekFactFields = (): Field[] => [
  {
    type: 'row',
    fields: [
      {
        name: 'durationDays',
        label: 'Duration (days)',
        type: 'number',
        required: true,
        min: 1,
        max: 60,
        admin: {
          width: '33%',
          description:
            'Total trip length including arrival and departure days. Used by the trip finder.',
        },
      },
      {
        name: 'difficulty',
        type: 'select',
        options: DIFFICULTY.map(({ label, value }) => ({ label, value })),
        admin: { width: '33%' },
      },
      {
        name: 'maxAltitude',
        label: 'Maximum altitude (m)',
        type: 'number',
        min: 0,
        max: 9000,
        admin: { width: '33%' },
      },
    ],
  },
  {
    name: 'maxAltitudeLabel',
    label: 'Where the maximum altitude is reached',
    type: 'text',
    localized: true,
    admin: { description: 'e.g. "Kala Patthar viewpoint"' },
  },
  {
    type: 'row',
    fields: [
      {
        name: 'bestSeasons',
        type: 'select',
        hasMany: true,
        options: [...SEASONS],
        admin: { width: '50%' },
      },
      {
        name: 'groupSize',
        type: 'text',
        localized: true,
        admin: { width: '50%', description: 'e.g. "2–12 people" or "Private trips for any size"' },
      },
    ],
  },
  { name: 'seasonsNote', type: 'textarea', localized: true },
  {
    name: 'startEnd',
    label: 'Start / finish',
    type: 'text',
    localized: true,
    admin: { description: 'e.g. "Starts and ends in Kathmandu"' },
  },
  { name: 'accommodation', label: 'Accommodation', type: 'textarea', localized: true },
  { name: 'meals', label: 'Meals', type: 'textarea', localized: true },
]

export const tripTabs = (opts: { kind: 'trek' | 'tour' }): Field => ({
  type: 'tabs',
  tabs: [
    {
      label: 'Overview',
      fields: [
        ...tripBasics(),
        { name: 'overview', label: 'Trip overview', type: 'richText', localized: true },
        { name: 'routeOverview', label: 'Route overview', type: 'richText', localized: true },
        listField('highlights', 'Key highlights'),
        {
          name: 'majorAttractions',
          label: 'Major attractions',
          type: 'array',
          labels: { singular: 'Attraction', plural: 'Attractions' },
          admin: {
            initCollapsed: true,
            description: 'Key landmarks, peaks, monasteries, lakes, and villages featured on this trip.',
          },
          fields: [
            {
              type: 'row',
              fields: [
                { name: 'title', type: 'text', required: true, localized: true, admin: { width: '70%' } },
                {
                  name: 'altitude',
                  label: 'Altitude / label (optional)',
                  type: 'text',
                  admin: { width: '30%', description: 'e.g. "8,163 m" or "approx. 4,000 m"' },
                },
              ],
            },
            { name: 'description', type: 'textarea', required: true, localized: true },
          ],
        },
      ],
    },
    { label: 'Trip facts', fields: trekFactFields() },
    { label: 'Itinerary', fields: [itineraryField({ trek: opts.kind === 'trek' })] },
    {
      label: 'Price & inclusions',
      fields: [
        pricingGroup,
        listField('included', 'What is included'),
        listField('excluded', 'What is not included'),
      ],
    },
    opts.kind === 'trek'
      ? {
          label: 'Preparation & safety',
          fields: [
            {
              name: 'usefulInfo',
              label: 'Useful information – Know before you go',
              type: 'array',
              labels: { singular: 'Section', plural: 'Sections' },
              admin: {
                initCollapsed: true,
                description: 'Structured sections like Best Time, Difficulty, Permits, Insurance, Communication, Water, etc.',
              },
              fields: [
                { name: 'title', type: 'text', required: true, localized: true },
                { name: 'description', type: 'textarea', required: true, localized: true },
                { name: 'tip', label: 'Practical tip (optional)', type: 'text', localized: true },
              ],
            },
            { name: 'preparation', label: 'Preparation advice', type: 'richText', localized: true },
            listField('packingList', 'Packing list'),
            {
              name: 'safety',
              label: 'Safety information',
              type: 'richText',
              localized: true,
              admin: {
                description:
                  'Only describe safety procedures your team actually follows. Do not publish claims you cannot back up.',
              },
            },
          ],
        }
      : {
          label: 'Practical information',
          fields: [
            {
              name: 'usefulInfo',
              label: 'Useful information – Know before you go',
              type: 'array',
              labels: { singular: 'Section', plural: 'Sections' },
              admin: { initCollapsed: true },
              fields: [
                { name: 'title', type: 'text', required: true, localized: true },
                { name: 'description', type: 'textarea', required: true, localized: true },
                { name: 'tip', label: 'Practical tip (optional)', type: 'text', localized: true },
              ],
            },
            {
              name: 'practicalInfo',
              label: 'Practical information',
              type: 'richText',
              localized: true,
            },
          ],
        },
    { label: 'FAQs & photos', fields: [faqArrayField, galleryField] },
    { label: 'SEO', fields: [seoFields] },
  ],
})
