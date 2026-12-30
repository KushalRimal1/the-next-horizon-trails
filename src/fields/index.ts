import type { Field } from 'payload'
import { CONTENT_STATUS } from '@/lib/constants'

const slugify = (v: string) =>
  v
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')

/** URL slug, generated from the title when left empty. */
export const slugField = (from = 'title'): Field => ({
  name: 'slug',
  type: 'text',
  required: true,
  unique: true,
  index: true,
  admin: {
    position: 'sidebar',
    description:
      'The web address of this page, e.g. "everest-base-camp-trek". Leave empty to create it from the title.',
  },
  hooks: {
    beforeDuplicate: [({ value }) => `${value}-copy-${crypto.randomUUID().slice(0, 8)}`],
    beforeValidate: [
      ({ value, data }) => {
        if (typeof value === 'string' && value.trim()) return slugify(value)
        const source = data?.[from]
        return typeof source === 'string' ? slugify(source) : value
      },
    ],
  },
  validate: (value: unknown) =>
    typeof value === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value)
      ? true
      : 'Use lowercase letters, numbers and hyphens only.',
})

export const contentStatusField: Field = {
  name: 'contentStatus',
  label: 'Content check',
  type: 'select',
  required: true,
  defaultValue: 'placeholder',
  options: [...CONTENT_STATUS],
  admin: {
    position: 'sidebar',
    description:
      'While this says "Sample", the page shows a short note that the final itinerary, price and inclusions are confirmed in the traveler\'s quote. Switch to "Final" once every detail has been checked.',
  },
}

export const seoFields: Field = {
  name: 'seo',
  label: 'Search engines & sharing',
  type: 'group',
  fields: [
    {
      name: 'metaTitle',
      type: 'text',
      localized: true,
      maxLength: 70,
      admin: {
        description:
          'Shown in Google results and browser tabs. Aim for 50–60 characters. Leave empty to use the page title.',
      },
    },
    {
      name: 'metaDescription',
      type: 'textarea',
      localized: true,
      maxLength: 170,
      admin: {
        description:
          'One or two sentences shown under the title in search results. Aim for 120–160 characters.',
      },
    },
    {
      name: 'ogImage',
      label: 'Social sharing image',
      type: 'upload',
      relationTo: 'media',
      admin: {
        description:
          'Shown when the page is shared on social media. Leave empty to use the main image.',
      },
    },
    {
      name: 'noIndex',
      label: 'Hide from search engines',
      type: 'checkbox',
      defaultValue: false,
    },
  ],
}

export const faqArrayField: Field = {
  name: 'faqs',
  label: 'Frequently asked questions',
  type: 'array',
  labels: { singular: 'Question', plural: 'Questions' },
  admin: { initCollapsed: true },
  fields: [
    {
      name: 'category',
      label: 'Topic / group (optional)',
      type: 'text',
      admin: { description: 'e.g. "General Information", "Difficulty", "Permits", "Altitude"' },
    },
    { name: 'question', type: 'text', required: true, localized: true },
    { name: 'answer', type: 'textarea', required: true, localized: true },
  ],
}

export const galleryField: Field = {
  name: 'gallery',
  label: 'Photo gallery',
  type: 'array',
  labels: { singular: 'Photo', plural: 'Photos' },
  admin: {
    description: 'Use only photos you own or have written permission to use.',
  },
  fields: [
    { name: 'image', type: 'upload', relationTo: 'media', required: true },
    { name: 'caption', type: 'text', localized: true },
  ],
}

export const listField = (name: string, label: string, description?: string): Field => ({
  name,
  label,
  type: 'array',
  labels: { singular: 'Item', plural: 'Items' },
  admin: { description },
  fields: [{ name: 'text', type: 'text', required: true, localized: true }],
})

export const pricingGroup: Field = {
  name: 'pricing',
  label: 'Price & availability',
  type: 'group',
  fields: [
    {
      name: 'currency',
      type: 'select',
      defaultValue: 'USD',
      options: ['USD', 'NPR', 'EUR', 'GBP', 'AUD'],
    },
    {
      name: 'basis',
      type: 'select',
      defaultValue: 'person',
      options: [
        { label: 'Per person', value: 'person' },
        { label: 'Per group', value: 'group' },
      ],
    },
    {
      name: 'discountPercent',
      type: 'number',
      min: 0,
      max: 100,
      admin: {
        description:
          'Optional discount percentage applied to the starting price. Date-specific prices are final prices.',
      },
    },
    {
      name: 'priceFrom',
      label: 'Starting price',
      type: 'number',
      min: 0,
      admin: { description: 'Leave empty to show "Price on request".' },
    },
    {
      name: 'priceNote',
      type: 'text',
      localized: true,
      admin: { description: 'e.g. "Based on 2 people sharing. Private trip prices on request."' },
    },
    {
      name: 'availabilityNote',
      type: 'textarea',
      localized: true,
      admin: {
        description: 'e.g. "Departures every day from March to May and September to November."',
      },
    },
    {
      name: 'groupPrices',
      label: 'Group size & price',
      type: 'array',
      fields: [
        { name: 'minPeople', type: 'number', required: true, min: 1 },
        {
          name: 'maxPeople',
          type: 'number',
          min: 1,
          admin: {
            description: 'Leave blank for open-ended groups (e.g. 11+ people).',
          },
          validate: (value: unknown, { siblingData }: { siblingData: Record<string, unknown> }) => {
            if (value == null || value === '') return true
            return typeof value === 'number' && value >= Number(siblingData.minPeople || 1)
              ? true
              : 'Maximum must be at least the minimum.'
          },
        },
        {
          name: 'price',
          type: 'number',
          required: true,
          min: 0,
          admin: {
            description: 'Enter 0 to display "Custom quote".',
          },
        },
      ],
    },
    {
      name: 'departures',
      type: 'array',
      label: 'Scheduled departures',
      admin: { initCollapsed: true },
      fields: [
        {
          name: 'startDate',
          type: 'date',
          required: true,
          admin: { date: { pickerAppearance: 'dayOnly' } },
        },
        {
          name: 'endDate',
          type: 'date',
          required: true,
          admin: { date: { pickerAppearance: 'dayOnly' } },
          validate: (value: unknown, { siblingData }: { siblingData: Record<string, unknown> }) =>
            typeof value === 'string' &&
            Date.parse(value) >= Date.parse(String(siblingData.startDate))
              ? true
              : 'End date must be on or after the start date.',
        },
        {
          name: 'price',
          type: 'number',
          min: 0,
          admin: {
            description:
              'Final date-specific price, or leave blank to use the discounted starting price.',
          },
        },
        {
          name: 'availablePlaces',
          type: 'number',
          min: 0,
          admin: {
            description: 'Set to zero when full. Requests do not reserve places automatically.',
          },
        },
        {
          name: 'status',
          type: 'select',
          defaultValue: 'available',
          options: [
            { label: 'Available', value: 'available' },
            { label: 'Guaranteed departure', value: 'guaranteed' },
            { label: 'Full', value: 'full' },
            { label: 'Cancelled', value: 'cancelled' },
          ],
        },
      ],
    },
  ],
}

export const itineraryField = (opts: { trek: boolean }): Field => ({
  name: 'itinerary',
  label: 'Day-by-day itinerary',
  type: 'array',
  labels: { singular: 'Day', plural: 'Days' },
  admin: {
    initCollapsed: true,
    description: 'Fill in only the facts you have checked. Empty fields are hidden on the website.',
  },
  fields: [
    {
      type: 'row',
      fields: [
        {
          name: 'day',
          type: 'text',
          required: true,
          admin: { width: '20%', description: 'e.g. "1" or "5–6"' },
        },
        { name: 'title', type: 'text', required: true, localized: true, admin: { width: '80%' } },
      ],
    },
    { name: 'description', type: 'textarea', localized: true },
    {
      type: 'row',
      fields: [
        {
          name: 'activity',
          label: 'Activity summary (optional)',
          type: 'text',
          localized: true,
          admin: {
            width: '50%',
            description: 'e.g. "Scenic drive from Kathmandu to Machha Khola (8–9 hours)"',
          },
        },
        {
          name: 'scenery',
          label: 'Scenery highlights (optional)',
          type: 'text',
          localized: true,
          admin: {
            width: '50%',
            description: 'e.g. "Budhi Gandaki River, green hillsides, suspension bridges"',
          },
        },
      ],
    },
    {
      name: 'image',
      label: 'Photo for this day',
      type: 'upload',
      relationTo: 'media',
      admin: { description: 'Optional. Shown beside this day in the itinerary.' },
    },
    ...(opts.trek
      ? ([
          {
            type: 'row',
            fields: [
              {
                name: 'walkingTime',
                type: 'text',
                admin: { width: '33%', description: 'e.g. "5–6 hours"' },
              },
              {
                name: 'distance',
                type: 'text',
                admin: { width: '33%', description: 'e.g. "12 km"' },
              },
              {
                name: 'overnightAltitude',
                label: 'Overnight altitude (m)',
                type: 'number',
                min: 0,
                max: 9000,
                admin: { width: '33%' },
              },
            ],
          },
          {
            name: 'highestPointToday',
            label: 'Highest point today (m)',
            type: 'number',
            min: 0,
            max: 9000,
          },
        ] as Field[])
      : []),
    {
      type: 'row',
      fields: [
        {
          name: 'meals',
          type: 'select',
          hasMany: true,
          options: [
            { label: 'Breakfast', value: 'breakfast' },
            { label: 'Lunch', value: 'lunch' },
            { label: 'Dinner', value: 'dinner' },
          ],
          admin: { width: '50%' },
        },
        {
          name: 'accommodation',
          type: 'text',
          localized: true,
          admin: { width: '50%', description: 'e.g. "Teahouse" or "Hotel in Kathmandu"' },
        },
      ],
    },
  ],
})
