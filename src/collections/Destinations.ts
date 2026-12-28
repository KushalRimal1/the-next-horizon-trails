import type { CollectionConfig } from 'payload'
import { isLoggedIn } from '@/access'
import { seoFields, slugField } from '@/fields'
import { revalidatePaths } from '@/hooks/revalidate'

/**
 * Places the company travels to. Add a new country or region here (for example
 * "Japan – Kyoto") and it appears in the trip finder and destination tiles
 * without any code changes.
 */
export const Destinations: CollectionConfig = {
  slug: 'destinations',
  labels: { singular: 'Destination', plural: 'Destinations' },
  admin: {
    group: 'Nepal & Journeys',
    useAsTitle: 'name',
    defaultColumns: ['name', 'country', 'showOnHomepage', 'sortOrder'],
    description: 'Regions and countries. Treks, tours and helicopter tours each belong to one destination.',
  },
  access: { read: () => true, create: isLoggedIn, update: isLoggedIn, delete: isLoggedIn },
  defaultSort: 'sortOrder',
  hooks: {
    afterChange: [
      async (args) => {
        await revalidatePaths(['/', '/find-a-trip', '/nepal-treks', '/tours', '/helicopter-tours'])(args as never)
        return args.doc
      },
    ],
  },
  fields: [
    { name: 'name', type: 'text', required: true, localized: true, admin: { description: 'e.g. "Everest" or "Kyoto"' } },
    { name: 'country', type: 'text', required: true, defaultValue: 'Nepal', admin: { description: 'e.g. "Nepal" or "Japan"' } },
    { name: 'tagline', type: 'text', localized: true, admin: { description: 'Short line under the name on destination tiles, e.g. "High trails and Sherpa culture".' } },
    { name: 'image', type: 'upload', relationTo: 'media', required: true },
    slugField('name'),
    { name: 'showOnHomepage', type: 'checkbox', defaultValue: true, admin: { position: 'sidebar' } },
    { name: 'sortOrder', type: 'number', defaultValue: 100, admin: { position: 'sidebar' } },
    seoFields,
  ],
}
