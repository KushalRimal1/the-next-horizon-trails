import type { CollectionConfig } from 'payload'
import { isLoggedIn } from '@/access'

/**
 * Newsletter subscribers collected by the website form. Staff can view and
 * export the list from the admin panel. Public visitors can only subscribe
 * through the validated server action, never directly through the API.
 */
export const Subscribers: CollectionConfig = {
  slug: 'subscribers',
  labels: { singular: 'Newsletter subscriber', plural: 'Newsletter subscribers' },
  admin: {
    group: 'Contact & Enquiries',
    useAsTitle: 'email',
    defaultColumns: ['email', 'name', 'status', 'source', 'createdAt'],
    description: 'People who asked to hear about new trips and offers. Treat this list with care.',
  },
  access: { read: isLoggedIn, create: isLoggedIn, update: isLoggedIn, delete: isLoggedIn },
  defaultSort: '-createdAt',
  fields: [
    { name: 'email', type: 'email', required: true, unique: true, index: true },
    { name: 'name', type: 'text' },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'subscribed',
      options: [
        { label: 'Subscribed', value: 'subscribed' },
        { label: 'Unsubscribed', value: 'unsubscribed' },
      ],
      admin: { position: 'sidebar' },
    },
    {
      name: 'source',
      type: 'text',
      admin: { position: 'sidebar', description: 'Where the sign-up came from, e.g. "Homepage footer".' },
    },
    { name: 'sourcePage', type: 'text' },
    { name: 'notes', type: 'textarea', admin: { description: 'Internal notes only.' } },
  ],
}
