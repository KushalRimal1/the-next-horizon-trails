import type { CollectionConfig } from 'payload'
import { isLoggedIn } from '@/access'
import { revalidatePaths } from '@/hooks/revalidate'

/**
 * Only genuine reviews from real travelers. A review is shown on the website
 * only when it is approved AND the editor confirms it is genuine and that the
 * traveler agreed to it being published.
 */
export const Reviews: CollectionConfig = {
  slug: 'reviews',
  labels: { singular: 'Traveler review', plural: 'Traveler reviews' },
  admin: {
    group: 'Travel Guide',
    useAsTitle: 'travelerName',
    defaultColumns: ['travelerName', 'tripName', 'rating', 'approved'],
    description:
      'Add only real reviews from real travelers, with their permission. Never write or edit reviews on a traveler\'s behalf.',
  },
  access: {
    read: ({ req: { user } }) => (user ? true : { approved: { equals: true } }),
    create: isLoggedIn,
    update: isLoggedIn,
    delete: isLoggedIn,
  },
  hooks: {
    afterChange: [
      async (args) => {
        await revalidatePaths(['/', '/about/reviews'])(args as never)
        return args.doc
      },
    ],
  },
  fields: [
    { name: 'travelerName', label: 'Traveler name (as they want it shown)', type: 'text', required: true },
    { name: 'country', type: 'text' },
    { name: 'tripName', label: 'Trip taken', type: 'text' },
    { name: 'travelDate', type: 'date', admin: { date: { pickerAppearance: 'monthOnly' } } },
    { name: 'rating', type: 'number', min: 1, max: 5 },
    { name: 'text', label: 'Review text (exactly as written by the traveler)', type: 'textarea', required: true },
    {
      name: 'source',
      type: 'select',
      defaultValue: 'direct',
      options: [
        { label: 'Sent directly to us', value: 'direct' },
        { label: 'TripAdvisor', value: 'tripadvisor' },
        { label: 'Google', value: 'google' },
        { label: 'Other', value: 'other' },
      ],
    },
    { name: 'sourceUrl', label: 'Link to original review', type: 'text' },
    {
      name: 'genuineConfirmed',
      label: 'I confirm this is a genuine review and the traveler agreed to it being published',
      type: 'checkbox',
      defaultValue: false,
    },
    {
      name: 'approved',
      label: 'Show on website',
      type: 'checkbox',
      defaultValue: false,
      admin: { position: 'sidebar' },
      validate: (value: unknown, { siblingData }: { siblingData: Record<string, unknown> }) =>
        value && !siblingData?.genuineConfirmed
          ? 'Tick the confirmation box before showing this review on the website.'
          : true,
    },
  ],
}
