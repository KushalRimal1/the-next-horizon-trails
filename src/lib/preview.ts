/** Builds the URL the admin panel uses for "Preview" and Live Preview. */
export const previewPath = (collection: string, slug?: string | null): string => {
  const base: Record<string, string> = {
    treks: '/nepal-treks',
    tours: '/tours',
    'helicopter-tours': '/helicopter-tours',
    posts: '/travel-guide',
    pages: '/policies',
  }
  const root = base[collection] ?? ''
  return slug ? `${root}/${slug}` : root || '/'
}

export const previewUrl = (collection: string, slug?: string | null): string => {
  const server = process.env.NEXT_PUBLIC_SERVER_URL || ''
  const path = previewPath(collection, slug)
  return `${server}/next/preview?path=${encodeURIComponent(path)}`
}
