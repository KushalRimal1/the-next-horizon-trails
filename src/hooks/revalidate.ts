import type {
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
  GlobalAfterChangeHook,
} from 'payload'

/**
 * Payload runs inside the same Next.js app, so content changes can refresh the
 * static pages directly. The seed script sets `context.disableRevalidate`
 * because it runs outside a Next.js request.
 */
async function safeRevalidate(paths: string[], layout = false) {
  ;(globalThis as unknown as { __tnhClearDataCache?: () => void }).__tnhClearDataCache?.()
  try {
    const { revalidatePath } = await import('next/cache')
    for (const p of new Set(paths)) {
      if (layout) revalidatePath(p, 'layout')
      else if (p.includes('[')) revalidatePath(p, 'page')
      else revalidatePath(p)
    }
  } catch {
    // Not running inside Next.js (e.g. CLI scripts). Nothing to refresh.
  }
}

type SlugDoc = { id: number | string; slug?: string; _status?: string; deletedAt?: string | null }

export const revalidateCollection =
  (
    basePath: string,
    extra: string[] = [],
  ): CollectionAfterChangeHook<SlugDoc & Record<string, unknown>> =>
  async ({ doc, previousDoc, context, collection }) => {
    if (context?.disableRevalidate) return doc
    const paths = [basePath, '/', '/find-a-trip', '/sitemap.xml', ...extra]
    if (doc.slug) paths.push(`${basePath}/${doc.slug}`)
    const prev = previousDoc as SlugDoc | undefined
    const publishedBefore = context?.[`publishedBefore:${collection.slug}:${doc.id}`] as
      SlugDoc | undefined
    if (prev?.slug && prev.slug !== doc.slug) paths.push(`${basePath}/${prev.slug}`)
    await safeRevalidate(paths)
    // Content can also appear in navigation, related articles and historical URL
    // redirects. Evict these dependent routes on publish/unpublish as well.
    if (
      doc._status === 'published' ||
      prev?._status === 'published' ||
      publishedBefore?._status === 'published' ||
      doc.deletedAt ||
      prev?.deletedAt
    )
      await safeRevalidate(['/'], true)
    return doc
  }

export const revalidateCollectionDelete =
  (basePath: string): CollectionAfterDeleteHook<SlugDoc & Record<string, unknown>> =>
  async ({ doc, context }) => {
    if (context?.disableRevalidate) return doc
    await safeRevalidate([
      basePath,
      `${basePath}/${doc?.slug ?? ''}`,
      '/',
      '/find-a-trip',
      '/sitemap.xml',
    ])
    await safeRevalidate(['/'], true)
    return doc
  }

/** Globals (site settings, homepage) can appear on every page. */
export const revalidateEverything: GlobalAfterChangeHook = async ({ doc, context }) => {
  if (context?.disableRevalidate) return doc
  await safeRevalidate(['/'], true)
  return doc
}

export const revalidatePaths =
  (paths: string[]): GlobalAfterChangeHook =>
  async ({ doc, context }) => {
    if (context?.disableRevalidate) return doc
    await safeRevalidate(paths)
    return doc
  }
