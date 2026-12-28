import config from '@payload-config'
import { draftMode, headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { getPayload } from 'payload'

/**
 * Turns on preview mode for signed-in editors only. The editor's existing
 * admin session cookie is checked, so no secret ever appears in a URL.
 */
export async function GET(req: Request) {
  const url = new URL(req.url)
  const path = url.searchParams.get('path') || '/'
  if (!path.startsWith('/') || path.startsWith('//') || /[\\\r\n]/.test(path))
    return new Response('Invalid path', { status: 400 })

  const payload = await getPayload({ config })
  const { user } = await payload.auth({ headers: await headers() })
  if (!user)
    return new Response('Please sign in to the admin panel to preview drafts.', { status: 401 })

  ;(await draftMode()).enable()
  redirect(path)
}
