import type { CollectionConfig } from 'payload'
import { isLoggedIn } from '@/access'
import { revalidatePaths } from '@/hooks/revalidate'

export const Faqs: CollectionConfig = {
  slug: 'faqs',
  labels: { singular: 'General FAQ', plural: 'General FAQs' },
  admin: {
    group: 'Travel Guide',
    useAsTitle: 'question',
    defaultColumns: ['question', 'category', 'order'],
    description: 'Questions that apply to the whole company. Trip-specific questions are edited on each trip.',
  },
  access: { read: () => true, create: isLoggedIn, update: isLoggedIn, delete: isLoggedIn },
  defaultSort: 'order',
  hooks: {
    afterChange: [
      async (args) => {
        await revalidatePaths(['/', '/contact', '/about'])(args as never)
        return args.doc
      },
    ],
  },
  fields: [
    { name: 'question', type: 'text', required: true, localized: true },
    { name: 'answer', type: 'textarea', required: true, localized: true },
    {
      name: 'category',
      type: 'select',
      defaultValue: 'general',
      options: [
        { label: 'General', value: 'general' },
        { label: 'Booking & payment', value: 'booking' },
        { label: 'Trekking', value: 'trekking' },
        { label: 'Travel to Nepal', value: 'travel' },
      ],
      admin: { position: 'sidebar' },
    },
    { name: 'order', type: 'number', defaultValue: 100, admin: { position: 'sidebar' } },
  ],
}
