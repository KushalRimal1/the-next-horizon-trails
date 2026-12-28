import type { CollectionConfig } from 'payload'
import { isLoggedIn, publishedOrLoggedIn } from '@/access'
import { revalidateCollection, revalidateCollectionDelete } from '@/hooks/revalidate'
import { previewUrl } from '@/lib/preview'
import { faqArrayField, galleryField, listField, pricingGroup, seoFields } from '@/fields'
import { tripBasics, tripSidebarFields } from './tripFields'

export const HelicopterTours: CollectionConfig = {
  slug: 'helicopter-tours',
  labels: { singular: 'Helicopter tour', plural: 'Helicopter tours' },
  admin: {
    group: 'Helicopters',
    useAsTitle: 'title',
    defaultColumns: ['title', 'destination', 'operatorVerified', 'contentStatus', '_status'],
    preview: (doc) => previewUrl('helicopter-tours', doc?.slug as string),
    livePreview: { url: ({ data }) => previewUrl('helicopter-tours', data?.slug as string) },
  },
  access: { read: publishedOrLoggedIn, create: isLoggedIn, update: isLoggedIn, delete: isLoggedIn },
  versions: { drafts: { autosave: { interval: 1500 }, schedulePublish: true }, maxPerDoc: 30 },
  defaultSort: 'sortOrder',
  hooks: {
    afterChange: [revalidateCollection('/helicopter-tours')],
    afterDelete: [revalidateCollectionDelete('/helicopter-tours')],
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Overview',
          fields: [
            ...tripBasics(),
            { name: 'overview', type: 'richText', localized: true },
            listField('highlights', 'Highlights'),
          ],
        },
        {
          label: 'Route & charter',
          fields: [
            { name: 'route', type: 'textarea', localized: true, admin: { description: 'Describe the flight route in plain English.' } },
            listField('routeStops', 'Route stops', 'Places the flight passes or lands at, in order.'),
            {
              type: 'row',
              fields: [
                { name: 'durationText', label: 'Duration', type: 'text', localized: true, admin: { width: '50%', description: 'e.g. "About 4–5 hours including landings"' } },
                {
                  name: 'durationDays',
                  label: 'Duration in days (for the trip finder)',
                  type: 'number',
                  required: true,
                  defaultValue: 1,
                  min: 1,
                  admin: { width: '50%' },
                },
              ],
            },
            {
              name: 'charterOptions',
              type: 'select',
              hasMany: true,
              options: [
                { label: 'Private charter', value: 'private' },
                { label: 'Shared (seat sharing)', value: 'shared' },
              ],
            },
          ],
        },
        {
          label: 'Operator-verified details',
          description:
            'These details are hidden on the website until "Verified with licensed operator" is ticked. Only tick it once your licensed flight operator has confirmed every detail in writing.',
          fields: [
            {
              name: 'operatorVerified',
              label: 'Verified with licensed operator',
              type: 'checkbox',
              defaultValue: false,
            },
            { name: 'operatorName', type: 'text', admin: { description: 'For your records. Shown on the site only once verified.' } },
            { name: 'passengerLimits', type: 'textarea', localized: true },
            { name: 'weightLimits', type: 'textarea', localized: true },
            { name: 'weatherPolicy', label: 'Weather information', type: 'textarea', localized: true },
            { name: 'cancellationPolicy', label: 'Cancellation information', type: 'textarea', localized: true },
          ],
        },
        {
          label: 'Price & inclusions',
          fields: [pricingGroup, listField('included', 'What is included'), listField('excluded', 'What is not included')],
        },
        { label: 'FAQs & photos', fields: [faqArrayField, galleryField] },
        { label: 'SEO', fields: [seoFields] },
      ],
    },
    ...tripSidebarFields(),
  ],
}
