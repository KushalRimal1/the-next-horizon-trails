import type { CollectionConfig } from 'payload'
import { isLoggedIn, publishedOrLoggedIn } from '@/access'
import { revalidateCollection, revalidateCollectionDelete } from '@/hooks/revalidate'
import { TRAVEL_STYLES } from '@/lib/constants'
import { previewUrl } from '@/lib/preview'
import { tripSidebarFields, tripTabs } from './tripFields'

export const Tours: CollectionConfig = {
  slug: 'tours',
  labels: { singular: 'Tour', plural: 'Tours' },
  admin: {
    group: 'Tours',
    useAsTitle: 'title',
    defaultColumns: ['title', 'destination', 'travelStyle', 'durationDays', 'contentStatus', '_status'],
    preview: (doc) => previewUrl('tours', doc?.slug as string),
    livePreview: { url: ({ data }) => previewUrl('tours', data?.slug as string) },
  },
  access: { read: publishedOrLoggedIn, create: isLoggedIn, update: isLoggedIn, delete: isLoggedIn },
  versions: { drafts: { autosave: { interval: 1500 }, schedulePublish: true }, maxPerDoc: 30 },
  defaultSort: 'sortOrder',
  hooks: {
    afterChange: [revalidateCollection('/tours')],
    afterDelete: [revalidateCollectionDelete('/tours')],
  },
  fields: [
    tripTabs({ kind: 'tour' }),
    ...tripSidebarFields(),
    {
      name: 'travelStyle',
      type: 'select',
      required: true,
      defaultValue: 'cultural',
      options: TRAVEL_STYLES.filter((s) => s.value !== 'helicopter' && s.value !== 'trekking').map(
        ({ label, value }) => ({ label, value }),
      ),
      admin: { position: 'sidebar', description: 'Used by the trip finder.' },
    },
    {
      name: 'tourFormat',
      type: 'select',
      options: [
        { label: 'Overland (by road)', value: 'overland' },
        { label: 'Cultural tour', value: 'cultural' },
        { label: 'Trekking', value: 'trekking' },
        { label: 'Flight + tour', value: 'flight' },
        { label: 'Mixed / flexible', value: 'mixed' },
      ],
      admin: {
        position: 'sidebar',
        description: 'Describes how the trip is run. Useful for Mustang, which can be an overland, cultural or trekking product.',
      },
    },
  ],
}
