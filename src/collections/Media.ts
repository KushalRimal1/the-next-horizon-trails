import { APIError, type CollectionConfig } from 'payload'
import { isLoggedIn } from '@/access'
import path from 'node:path'
import { validateImage, preventUsedImageDeletion } from '@/lib/media-safety'

export const Media: CollectionConfig = {
  slug: 'media',
  labels: { singular: 'Image', plural: 'Images' },
  admin: {
    group: 'Travel Guide',
    useAsTitle: 'caption',
    defaultColumns: ['filename', 'caption', 'alt', 'folder', 'updatedAt'],
    description: 'Upload only photos you own or have written permission to use. Every image is labeled by name so you can pick it easily in any trek, tour, or day.',
    listSearchableFields: ['alt', 'caption', 'filename'],
  },
  access: { read: () => true, create: isLoggedIn, update: isLoggedIn, delete: isLoggedIn },
  upload: {
    staticDir: process.env.MEDIA_DIR || path.resolve('media'),
    mimeTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/avif'],
    focalPoint: true,
    imageSizes: [{ name: 'og', width: 1200, height: 630, position: 'centre' }],
  },
  hooks: {
    beforeOperation: [
      async ({ args, operation, req, overrideAccess }) => {
        if (operation === 'create' || operation === 'update') {
          if (!req.user && !overrideAccess) throw new APIError('Sign in to upload images.', 401)
          await validateImage(req)
        }
        return args
      },
    ],
    beforeDelete: [async ({ id, req }) => preventUsedImageDeletion(id, req)],
  },
  fields: [
    {
      name: 'alt',
      label: 'Alternative text',
      type: 'text',
      required: true,
      localized: true,
      admin: {
        description:
          'Describe what the photo shows for people who cannot see it, e.g. "Trekkers crossing a suspension bridge above the Dudh Koshi river".',
      },
    },
    {
      name: 'folder',
      label: 'Folder / category',
      type: 'select',
      defaultValue: 'general',
      options: [
        { label: 'Treks', value: 'treks' },
        { label: 'Tours & Helicopters', value: 'tours' },
        { label: 'Destinations', value: 'destinations' },
        { label: 'Travel Journal / Blog', value: 'blog' },
        { label: 'Brand, Team & Certificates', value: 'brand' },
        { label: 'General', value: 'general' },
      ],
      admin: {
        position: 'sidebar',
        description: 'Organise images into folders for easier filtering in the media library.',
      },
    },
    { name: 'caption', type: 'text', localized: true },
    { name: 'credit', label: 'Photographer / credit', type: 'text' },
    {
      type: 'row',
      fields: [
        {
          name: 'license',
          type: 'text',
          admin: {
            width: '40%',
            description: 'e.g. "CC BY-SA 4.0". Leave empty for your own photos.',
          },
        },
        {
          name: 'licenseUrl',
          label: 'Licence link',
          type: 'text',
          validate: (v: unknown) =>
            !v || (typeof v === 'string' && /^https:\/\//.test(v)) ? true : 'Use an https:// link.',
          admin: { width: '60%' },
        },
      ],
    },
    {
      name: 'sourceUrl',
      label: 'Source page',
      type: 'text',
      validate: (v: unknown) =>
        !v || (typeof v === 'string' && /^https:\/\//.test(v)) ? true : 'Use an https:// link.',
      admin: { description: 'Where the photo came from, e.g. its Wikimedia Commons page.' },
    },
    {
      name: 'remoteUrl',
      label: 'Original download URL',
      type: 'text',
      access: { create: () => false, update: () => false },
      admin: {
        readOnly: true,
        description:
          'Used by `npm run photos` to download the full-quality file if it was missing.',
      },
    },
    {
      name: 'usageRights',
      type: 'select',
      required: true,
      defaultValue: 'owned',
      options: [
        { label: 'Owned by The Next Horizon', value: 'owned' },
        {
          label: 'Free licence (e.g. Creative Commons) or used with permission',
          value: 'licensed',
        },
        { label: 'Placeholder – replace before launch', value: 'placeholder' },
      ],
      admin: {
        description:
          'Images marked as placeholders show a small "Placeholder image" label on the website.',
      },
    },
  ],
}
