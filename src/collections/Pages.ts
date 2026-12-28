import type { CollectionConfig } from 'payload'
import { isLoggedIn, publishedOrLoggedIn } from '@/access'
import { seoFields, slugField } from '@/fields'
import { revalidateCollection, revalidateCollectionDelete } from '@/hooks/revalidate'
import { previewUrl } from '@/lib/preview'

/** Simple text pages such as the privacy policy and booking terms. */
export const Pages: CollectionConfig = {
  slug: 'pages',
  labels: { singular: 'Policy page', plural: 'Policy pages' },
  admin: {
    group: 'About Us & Pages',
    useAsTitle: 'title',
    description: 'Privacy policy, booking terms and other simple pages. They appear at /policies/your-slug.',
    preview: (doc) => previewUrl('pages', doc?.slug as string),
  },
  access: { read: publishedOrLoggedIn, create: isLoggedIn, update: isLoggedIn, delete: isLoggedIn },
  versions: { drafts: true },
  hooks: {
    afterChange: [revalidateCollection('/policies')],
    afterDelete: [revalidateCollectionDelete('/policies')],
  },
  fields: [
    { name: 'title', type: 'text', required: true, localized: true },
    { name: 'content', type: 'richText', required: true, localized: true },
    seoFields,
    slugField(),
  ],
}
