import type { CollectionConfig } from 'payload'
import { isLoggedIn } from '@/access'
import { faqArrayField, seoFields, slugField } from '@/fields'
import { revalidatePaths } from '@/hooks/revalidate'

/**
 * The ways a visitor can explore the catalogue: regions (Everest, Annapurna),
 * styles (luxury, family) and special products (peak climbing, day tours).
 *
 * Trips are linked to one or more categories, so a single trip can appear in
 * "Trekking in Nepal", "Everest region" and "Best sellers" without duplication.
 */
export const TripCategories: CollectionConfig = {
  slug: 'trip-categories',
  labels: { singular: 'Trip category', plural: 'Trip categories' },
  admin: {
    group: 'Nepal & Journeys',
    useAsTitle: 'name',
    defaultColumns: ['name', 'kind', 'showInNav', 'featured', 'sortOrder'],
    description:
      'Landing pages for regions and styles of travel. Add trips to a category and it appears in navigation, the homepage and the sitemap.',
  },
  access: { read: () => true, create: isLoggedIn, update: isLoggedIn, delete: isLoggedIn },
  defaultSort: 'sortOrder',
  hooks: {
    afterChange: [
      async (args) => {
        const doc = args.doc as { slug?: string } | undefined
        await revalidatePaths([
          '/',
          '/journeys',
          ...(doc?.slug ? [`/journeys/${doc.slug}`] : []),
          '/sitemap.xml',
        ])(args as never)
        return args.doc
      },
    ],
    afterDelete: [
      async (args) => {
        const doc = args.doc as { slug?: string } | undefined
        await revalidatePaths([
          '/',
          '/journeys',
          ...(doc?.slug ? [`/journeys/${doc.slug}`] : []),
          '/sitemap.xml',
        ])(args as never)
        return args.doc
      },
    ],
  },
  fields: [
    { name: 'name', type: 'text', required: true, localized: true },
    slugField('name'),
    {
      name: 'tagline',
      type: 'text',
      required: true,
      localized: true,
      maxLength: 120,
      admin: { description: 'One short line for cards and dropdowns, e.g. "High trails and Sherpa culture".' },
    },
    {
      name: 'intro',
      type: 'textarea',
      localized: true,
      maxLength: 320,
      admin: { description: 'The introduction shown in the page hero and used as the default meta description.' },
    },
    { name: 'description', type: 'richText', localized: true },
    {
      name: 'cardImage',
      label: 'Card image',
      type: 'upload',
      relationTo: 'media',
      required: true,
    },
    { name: 'heroImage', label: 'Hero image (optional)', type: 'upload', relationTo: 'media' },
    {
      name: 'kind',
      type: 'select',
      required: true,
      defaultValue: 'collection',
      options: [
        { label: 'Trekking region', value: 'region' },
        { label: 'Travel style or experience', value: 'experience' },
        { label: 'Curated collection', value: 'collection' },
      ],
      admin: { position: 'sidebar' },
    },
    {
      name: 'navGroup',
      type: 'select',
      required: true,
      defaultValue: 'explore',
      options: [
        { label: 'Trekking regions', value: 'trekking' },
        { label: 'Ways to travel', value: 'experiences' },
        { label: 'More ideas', value: 'explore' },
      ],
      admin: { position: 'sidebar', description: 'Which navigation dropdown the category appears in.' },
    },
    {
      name: 'icon',
      type: 'text',
      admin: {
        position: 'sidebar',
        description: 'Optional short label or symbol, e.g. a mountain emoji. Keep it simple.',
      },
    },
    { name: 'featured', type: 'checkbox', defaultValue: false, admin: { position: 'sidebar' } },
    {
      name: 'showInNav',
      type: 'checkbox',
      defaultValue: true,
      admin: { position: 'sidebar' },
    },
    {
      name: 'showOnHomepage',
      type: 'checkbox',
      defaultValue: true,
      admin: { position: 'sidebar' },
    },
    {
      name: 'highlights',
      label: 'Category highlights',
      type: 'array',
      labels: { singular: 'Highlight', plural: 'Highlights' },
      fields: [{ name: 'text', type: 'text', required: true, localized: true }],
    },
    {
      name: 'destinations',
      label: 'Related destinations',
      type: 'relationship',
      relationTo: 'destinations',
      hasMany: true,
      admin: { description: 'Optional. Used to suggest places to explore on this page.' },
    },
    faqArrayField,
    seoFields,
    { name: 'sortOrder', type: 'number', defaultValue: 100, admin: { position: 'sidebar' } },
  ],
}
