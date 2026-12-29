import type { CollectionConfig } from 'payload'
import { isLoggedIn, publishedOrLoggedIn } from '@/access'
import { revalidateCollection, revalidateCollectionDelete } from '@/hooks/revalidate'
import { previewUrl } from '@/lib/preview'
import { tripSidebarFields, tripTabs } from './tripFields'

export const Treks: CollectionConfig = {
  slug: 'treks',
  labels: { singular: 'Trek', plural: 'Treks' },
  admin: {
    group: 'Trekking',
    useAsTitle: 'title',
    defaultColumns: ['title', 'destination', 'durationDays', 'pricing.priceFrom', '_status', 'updatedAt'],
    listSearchableFields: ['title', 'slug'],
    preview: (doc) => previewUrl('treks', doc?.slug as string),
    livePreview: { url: ({ data }) => previewUrl('treks', data?.slug as string) },
  },
  access: { read: publishedOrLoggedIn, create: isLoggedIn, update: isLoggedIn, delete: isLoggedIn },
  versions: { drafts: { autosave: { interval: 1500 }, schedulePublish: true }, maxPerDoc: 30 },
  defaultSort: 'sortOrder',
  hooks: {
    afterChange: [revalidateCollection('/nepal-treks')],
    afterDelete: [revalidateCollectionDelete('/nepal-treks')],
  },
  fields: [tripTabs({ kind: 'trek' }), ...tripSidebarFields()],
}
