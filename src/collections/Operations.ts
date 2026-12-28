import type { CollectionConfig } from 'payload'
import { isLoggedIn } from '@/access'

export const Redirects: CollectionConfig = {
  slug: 'redirects',
  admin: {
    group: 'Publishing',
    useAsTitle: 'from',
    description:
      'Created automatically when a published URL changes. Targets are checked before redirecting.',
  },
  access: { read: isLoggedIn, create: () => false, update: () => false, delete: () => false },
  fields: [
    { name: 'from', type: 'text', required: true, unique: true },
    { name: 'collectionName', type: 'text', required: true },
    { name: 'documentId', type: 'text', required: true },
  ],
}

export const Activity: CollectionConfig = {
  slug: 'activity',
  labels: { singular: 'Content change', plural: 'Content changes' },
  admin: {
    group: 'Publishing',
    useAsTitle: 'title',
    defaultColumns: ['title', 'operation', 'actor', 'createdAt'],
  },
  defaultSort: '-createdAt',
  access: { read: isLoggedIn, create: () => false, update: () => false, delete: () => false },
  fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'collectionName', type: 'text', required: true },
    { name: 'documentId', type: 'text', required: true },
    { name: 'operation', type: 'text', required: true },
    { name: 'actor', type: 'text', required: true },
  ],
}

/** Unique time-slot keys provide a shared, atomic submission limit across instances. */
export const SubmissionLimits: CollectionConfig = {
  slug: 'submission-limits',
  admin: { hidden: true },
  access: { read: () => false, create: () => false, update: () => false, delete: () => false },
  fields: [
    { name: 'key', type: 'text', required: true, unique: true },
    { name: 'expiresAt', type: 'date', required: true, index: true },
  ],
}
