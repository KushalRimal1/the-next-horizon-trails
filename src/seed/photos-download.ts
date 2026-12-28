/**
 * Downloads any photos that are still placeholders (for example because the
 * seed ran without internet) and replaces them with the real image.
 *
 *   npm run photos
 */
import config from '@payload-config'
import { getPayload } from 'payload'
import sharp from 'sharp'
import { downloadPhoto } from './download'
import { PHOTOS } from './photos'

sharp.cache(false)
sharp.concurrency(1)

const USER_AGENT = `TheNextHorizonWebsite/1.0 (seed script; ${process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000'})`

function inferFolder(filename?: string | null): 'treks' | 'tours' | 'destinations' | 'blog' | 'brand' | 'general' {
  const f = (filename || '').toLowerCase()
  if (/^(ebc|abc|ac|lt|man)_/.test(f)) return 'treks'
  if (/^(ktm|pok|chi|lum|mus|heli)_/.test(f)) return 'tours'
  if (/^d_/.test(f)) return 'destinations'
  if (/^post_/.test(f)) return 'blog'
  if (/^(home_|about|guides|trust|band)/.test(f)) return 'brand'
  return 'general'
}

async function resolveFallbackUrl(sourceUrl?: string | null): Promise<string | null> {
  if (!sourceUrl || !sourceUrl.includes('File:')) return null
  const filePart = sourceUrl.split('File:')[1]
  if (!filePart) return null
  const title = `File:${decodeURIComponent(filePart)}`
  const api = `https://commons.wikimedia.org/w/api.php?action=query&titles=${encodeURIComponent(title)}&prop=imageinfo&iiprop=url&iiurlwidth=1920&format=json`
  try {
    const res = await fetch(api, { headers: { 'User-Agent': USER_AGENT }, signal: AbortSignal.timeout(20_000) })
    if (!res.ok) return null
    const json = (await res.json()) as {
      query?: { pages?: Record<string, { imageinfo?: Array<{ thumburl?: string; url?: string }> }> }
    }
    const pages = Object.values(json.query?.pages ?? {})
    const info = pages[0]?.imageinfo?.[0]
    return info?.thumburl || info?.url || null
  } catch {
    return null
  }
}

async function normalizeImage(buf: Buffer): Promise<{ data: Buffer; mimetype: string; ext: string } | null> {
  try {
    const meta = await sharp(buf, { limitInputPixels: 120_000_000 }).metadata()
    if (!meta.format) return null
    const pipeline = sharp(buf, { limitInputPixels: 120_000_000 })
      .rotate()
      .resize({ width: 2400, withoutEnlargement: true })
    const out = await pipeline.webp({ quality: 85 }).toBuffer()
    return { data: out, mimetype: 'image/webp', ext: 'webp' }
  } catch {
    return null
  }
}

const payload = await getPayload({ config })
const pending = await payload.find({
  collection: 'media',
  where: { and: [{ usageRights: { equals: 'placeholder' } }, { remoteUrl: { exists: true } }] },
  limit: 1000,
  overrideAccess: true,
})
payload.logger.info(`${pending.docs.length} photos to download…`)
let ok = 0
for (const doc of pending.docs) {
  const photo = PHOTOS.find((p) => p.url === doc.remoteUrl) ?? {
    key: String(doc.id),
    url: doc.remoteUrl!,
    source: doc.sourceUrl || '',
    title: '',
    artist: '',
    license: '',
    licenseUrl: '',
    alt: doc.alt,
  }
  let raw = await downloadPhoto(photo, 2)
  let normalized = raw ? await normalizeImage(raw) : null

  if (!normalized && (photo.source || doc.sourceUrl)) {
    const fallbackUrl = await resolveFallbackUrl(photo.source || doc.sourceUrl)
    if (fallbackUrl) {
      raw = await downloadPhoto({ ...photo, url: fallbackUrl }, 2)
      normalized = raw ? await normalizeImage(raw) : null
    }
  }

  if (!normalized) {
    payload.logger.warn(`Could not download valid image for ${doc.filename} (${doc.remoteUrl})`)
    continue
  }

  try {
    const baseName = (doc.filename ?? `${photo.key}`).replace(/\.[^.]+$/, '')
    await payload.update({
      collection: 'media',
      id: doc.id,
      data: {
        usageRights: 'licensed',
        folder: inferFolder(doc.filename),
      },
      file: {
        data: normalized.data,
        mimetype: normalized.mimetype,
        name: `${baseName}.${normalized.ext}`,
        size: normalized.data.length,
      },
      overrideAccess: true,
    })
    ok++
    payload.logger.info(`Downloaded [${ok}/${pending.docs.length}]: ${doc.filename}`)
  } catch (err) {
    payload.logger.warn(`Failed updating ${doc.filename}: ${err instanceof Error ? err.message : String(err)}`)
  }
}
payload.logger.info(`Done: ${ok} downloaded, ${pending.docs.length - ok} still pending.`)
process.exit(0)
