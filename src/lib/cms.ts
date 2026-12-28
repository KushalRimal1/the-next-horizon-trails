import type { CollectionConfig, GlobalConfig } from 'payload'
import { APIError } from 'payload'
import { isLoggedIn } from '@/access'

const versioned = new Set(['treks', 'tours', 'helicopter-tours', 'posts', 'pages'])
const bases: Record<string, string> = {
  treks: '/nepal-treks',
  tours: '/tours',
  'helicopter-tours': '/helicopter-tours',
  posts: '/travel-guide',
  pages: '/policies',
}

export function managedCollection(collection: CollectionConfig): CollectionConfig {
  const tracked = !['users', 'activity', 'redirects', 'submission-limits'].includes(collection.slug)
  if (!tracked) return collection
  return {
    ...collection,
    admin: {
      ...collection.admin,
      ...(bases[collection.slug] && collection.slug !== 'pages' && collection.slug !== 'posts'
        ? {
            listSearchableFields: ['title', 'slug', 'region', 'activityCategory'],
            pagination: { defaultLimit: 25, limits: [10, 25, 50, 100] },
          }
        : {}),
    },
    access: { ...collection.access, ...(collection.versions ? { readVersions: isLoggedIn } : {}) },
    ...(versioned.has(collection.slug) ? { trash: true } : {}),
    fields: [
      ...collection.fields,
      ...(versioned.has(collection.slug)
        ? [
            {
              name: 'archived',
              type: 'checkbox',
              defaultValue: false,
              admin: {
                position: 'sidebar',
                description: 'Hide this content from public pages without deleting it.',
              },
            } as const,
          ]
        : []),
      {
        name: 'updatedBy',
        type: 'text',
        admin: { readOnly: true, position: 'sidebar' },
        access: { create: () => false, update: () => false, read: ({ req }) => Boolean(req.user) },
      },
    ],
    hooks: {
      ...collection.hooks,
      beforeDelete: [
        ...(collection.hooks?.beforeDelete || []),
        async ({ id, req }) => {
          if (!versioned.has(collection.slug) || req.context.disableRevalidate) return
          const doc = await req.payload.findByID({
            collection: collection.slug as 'treks',
            id,
            trash: true,
            depth: 0,
            req,
          })
          if (!doc.deletedAt)
            throw new APIError('Move this content to Trash first so it can be restored.', 409)
          if (req.user?.role !== 'admin')
            throw new APIError('Only the owner can permanently delete trashed content.', 403)
        },
      ],
      beforeChange: [
        ...(collection.hooks?.beforeChange || []),
        async ({ data, originalDoc, req }) => {
          if (versioned.has(collection.slug) && originalDoc?.id) {
            const current = await req.payload.findByID({
              collection: collection.slug as 'treks',
              id: originalDoc.id,
              draft: false,
              trash: true,
              depth: 0,
              req,
            })
            req.context[`publishedBefore:${collection.slug}:${originalDoc.id}`] = current
          }
          return data
        },
        ({ data, req }) => ({ ...data, updatedBy: req.user?.email || 'Server process' }),
      ],
      afterChange: [
        ...(collection.hooks?.afterChange || []),
        async ({ doc, previousDoc, operation, req }) => {
          if (req.context.disableRevalidate) return doc
          // An old URL resolves by document ID, so subsequent renames do not create chains.
          const previousPublished = (req.context[`publishedBefore:${collection.slug}:${doc.id}`] ||
            previousDoc) as typeof previousDoc
          if (
            doc._status === 'published' &&
            previousPublished?.slug &&
            previousPublished.slug !== doc.slug &&
            previousPublished._status === 'published' &&
            bases[collection.slug]
          ) {
            const from = `${bases[collection.slug]}/${previousPublished.slug}`
            const existing = await req.payload.find({
              collection: 'redirects',
              where: { from: { equals: from } },
              limit: 1,
              req,
            })
            const data = { from, collectionName: collection.slug, documentId: String(doc.id) }
            if (existing.docs[0])
              await req.payload.update({
                collection: 'redirects',
                id: existing.docs[0].id,
                data,
                req,
              })
            else await req.payload.create({ collection: 'redirects', data, req })
          }
          ;(globalThis as unknown as { __tnhClearDataCache?: () => void }).__tnhClearDataCache?.()
          await req.payload.create({
            collection: 'activity',
            req,
            data: {
              title: doc.title || doc.alt || doc.name || collection.slug,
              collectionName: collection.slug,
              documentId: String(doc.id),
              operation: doc.deletedAt
                ? 'Moved to trash'
                : previousDoc?.deletedAt
                  ? 'Restored'
                  : operation === 'create'
                    ? 'Created'
                    : `Saved (${doc._status || 'updated'})`,
              actor: req.user?.email || 'Server process',
            },
          })
          return doc
        },
      ],
      afterDelete: [
        ...(collection.hooks?.afterDelete || []),
        async ({ doc, req }) => {
          ;(globalThis as unknown as { __tnhClearDataCache?: () => void }).__tnhClearDataCache?.()
          if (!req.context.disableRevalidate)
            await req.payload.create({
              collection: 'activity',
              req,
              data: {
                title: doc.title || doc.alt || doc.name || collection.slug,
                collectionName: collection.slug,
                documentId: String(doc.id),
                operation: 'Deleted',
                actor: req.user?.email || 'Server process',
              },
            })
          return doc
        },
      ],
    },
  }
}

export function managedGlobal(global: GlobalConfig): GlobalConfig {
  return {
    ...global,
    versions: global.versions || { max: 30 },
    access: { ...global.access, readVersions: isLoggedIn },
    hooks: {
      ...global.hooks,
      beforeOperation: [
        ...(global.hooks?.beforeOperation || []),
        ({ args, operation, req, overrideAccess }) => {
          if (operation === 'read' && 'draft' in args && args.draft && !req.user && !overrideAccess)
            throw new APIError('Sign in to preview drafts.', 401)
          return args
        },
      ],
      afterChange: [
        ...(global.hooks?.afterChange || []),
        async ({ doc, req }) => {
          ;(globalThis as unknown as { __tnhClearDataCache?: () => void }).__tnhClearDataCache?.()
          if (!req.context.disableRevalidate)
            await req.payload.create({
              collection: 'activity',
              req,
              data: {
                title: (global.label as string) || global.slug,
                collectionName: global.slug,
                documentId: global.slug,
                operation: 'Updated page/settings',
                actor: req.user?.email || 'Server process',
              },
            })
          return doc
        },
      ],
    },
  }
}
