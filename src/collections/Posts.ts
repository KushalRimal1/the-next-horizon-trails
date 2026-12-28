import type { CollectionConfig } from 'payload'
import { isLoggedIn, publishedOrLoggedIn } from '@/access'
import { seoFields, slugField } from '@/fields'
import { revalidateCollection, revalidateCollectionDelete } from '@/hooks/revalidate'
import { previewUrl } from '@/lib/preview'

export const POST_CATEGORIES = [
  { label: 'Trip planning', value: 'planning' },
  { label: 'Trekking tips', value: 'trekking-tips' },
  { label: 'Culture & festivals', value: 'culture' },
  { label: 'Destinations', value: 'destinations' },
  { label: 'Company news', value: 'news' },
]

export const Posts: CollectionConfig = {
  slug: 'posts',
  labels: { singular: 'Travel guide article', plural: 'Travel guide & blog' },
  admin: {
    group: 'Travel Guide',
    useAsTitle: 'title',
    defaultColumns: ['title', 'category', 'publishedAt', '_status'],
    preview: (doc) => previewUrl('posts', doc?.slug as string),
    livePreview: { url: ({ data }) => previewUrl('posts', data?.slug as string) },
  },
  access: { read: publishedOrLoggedIn, create: isLoggedIn, update: isLoggedIn, delete: isLoggedIn },
  versions: { drafts: { autosave: { interval: 1500 }, schedulePublish: true }, maxPerDoc: 30 },
  defaultSort: '-publishedAt',
  hooks: {
    afterChange: [revalidateCollection('/travel-guide')],
    afterDelete: [revalidateCollectionDelete('/travel-guide')],
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Article',
          fields: [
            { name: 'title', type: 'text', required: true, localized: true },
            { name: 'excerpt', type: 'textarea', required: true, localized: true, maxLength: 300 },
            { name: 'coverImage', type: 'upload', relationTo: 'media', required: true },
            { name: 'content', type: 'richText', required: true, localized: true },
            {
              name: 'tags',
              type: 'array',
              fields: [{ name: 'tag', type: 'text', required: true }],
            },
            {
              name: 'relatedTrips',
              type: 'relationship',
              relationTo: ['treks', 'tours', 'helicopter-tours'],
              hasMany: true,
            },
            { name: 'relatedArticles', type: 'relationship', relationTo: 'posts', hasMany: true },
          ],
        },
        { label: 'SEO', fields: [seoFields] },
      ],
    },
    slugField(),
    {
      name: 'category',
      type: 'select',
      required: true,
      defaultValue: 'planning',
      options: POST_CATEGORIES,
      admin: { position: 'sidebar' },
    },
    {
      name: 'publishedAt',
      type: 'date',
      admin: { position: 'sidebar', date: { pickerAppearance: 'dayOnly' } },
      hooks: {
        beforeChange: [
          ({ value, siblingData }) =>
            value ?? (siblingData._status === 'published' ? new Date().toISOString() : value),
        ],
      },
    },
    { name: 'authorName', type: 'text', admin: { position: 'sidebar' } },
  ],
}
