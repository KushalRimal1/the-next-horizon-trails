import { timingSafeEqual } from 'crypto'
import { revalidatePath } from 'next/cache'

/**
 * Secure webhook for refreshing pages from outside the app, e.g. a scheduled
 * job or a separately hosted CMS. Content edited in the built-in admin panel
 * already refreshes pages automatically.
 *
 * POST /next/revalidate
 * Header: x-revalidate-secret: <REVALIDATE_SECRET>
 * Body:   { "paths": ["/nepal-treks/everest-base-camp-trek", "/"] }
 */
export async function POST(req: Request) {
  const expected = process.env.REVALIDATE_SECRET
  const given = req.headers.get('x-revalidate-secret') || ''
  if (!expected || given.length !== expected.length || !timingSafeEqual(Buffer.from(given), Buffer.from(expected))) {
    return Response.json({ ok: false, error: 'Unauthorized' }, { status: 401 })
  }
  let paths: unknown
  try {
    paths = (await req.json())?.paths
  } catch {
    return Response.json({ ok: false, error: 'Body must be JSON: { "paths": ["/..."] }' }, { status: 400 })
  }
  if (!Array.isArray(paths) || !paths.every((p) => typeof p === 'string' && p.startsWith('/')) || paths.length > 100) {
    return Response.json({ ok: false, error: 'paths must be an array of up to 100 site paths starting with "/"' }, { status: 400 })
  }
  for (const p of paths as string[]) revalidatePath(p)
  return Response.json({ ok: true, revalidated: paths, now: Date.now() })
}
