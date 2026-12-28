import sharp from 'sharp'
import { APIError, type Field, type PayloadRequest } from 'payload'

export async function validateImage(req: PayloadRequest) {
  const file = req.file
  if (!file) return
  if (file.size > 12 * 1024 * 1024) throw new APIError('Choose an image smaller than 12 MB.', 400)
  try {
    const image = sharp(file.data, { limitInputPixels: 40_000_000, failOn: 'warning' })
    const metadata = await image.metadata()
    const formats: Record<string, string> = {
      jpeg: 'image/jpeg',
      png: 'image/png',
      webp: 'image/webp',
      heif: 'image/avif',
      avif: 'image/avif',
    }
    if (
      !metadata.format ||
      !formats[metadata.format] ||
      formats[metadata.format] !== file.mimetype ||
      (metadata.pages || 1) > 1
    )
      throw new Error('Unsupported image')
    // Decode every pixel and re-encode, stripping metadata and embedded payloads.
    file.data = await image.rotate().webp({ quality: 85 }).toBuffer()
    file.size = file.data.length
    file.mimetype = 'image/webp'
    file.name = `${file.name
      .replace(/\.[^.]+$/, '')
      .replace(/[^a-zA-Z0-9_-]/g, '-')
      .slice(0, 100)}.webp`
  } catch {
    throw new APIError(
      'Upload a valid, non-animated JPEG, PNG, WebP or AVIF image (maximum 40 megapixels).',
      400,
    )
  }
}

function references(
  fields: Field[],
  data: Record<string, unknown> | null | undefined,
  id: number | string,
): boolean {
  if (!data) return false
  return fields.some((field) => {
    if (field.type === 'tabs')
      return field.tabs.some((tab) =>
        references(
          tab.fields,
          'name' in tab && tab.name ? (data[tab.name] as Record<string, unknown>) : data,
          id,
        ),
      )
    if (!('name' in field) || !field.name)
      return 'fields' in field && references(field.fields, data, id)
    const value = data[field.name]
    if (field.type === 'richText') return richTextReference(value, id)
    if (field.type === 'upload' && field.relationTo === 'media') return String(value) === String(id)
    if (field.type === 'array')
      return Array.isArray(value) && value.some((row) => references(field.fields, row, id))
    if (field.type === 'group')
      return references(field.fields, value as Record<string, unknown>, id)
    return false
  })
}

function richTextReference(value: unknown, id: number | string): boolean {
  if (Array.isArray(value)) return value.some((item) => richTextReference(item, id))
  if (!value || typeof value !== 'object') return false
  const node = value as Record<string, unknown>
  if (node.relationTo === 'media') {
    const image =
      node.value && typeof node.value === 'object'
        ? (node.value as { id?: unknown }).id
        : node.value
    if (String(image) === String(id)) return true
  }
  return Object.values(node).some((child) => richTextReference(child, id))
}

export async function preventUsedImageDeletion(id: number | string, req: PayloadRequest) {
  if (req.context.disableRevalidate) return // trusted offline seed/reset
  const used: string[] = []
  for (const collection of req.payload.config.collections) {
    if (
      ['media', 'users', 'activity', 'redirects', 'submission-limits'].includes(collection.slug) ||
      collection.slug.startsWith('payload-')
    )
      continue
    let page = 1
    let more = true
    while (more) {
      const result = await req.payload.find({
        collection: collection.slug as 'treks',
        limit: 100,
        page,
        depth: 0,
        draft: true,
        trash: true,
        req,
      })
      for (const doc of result.docs)
        if (references(collection.fields, doc as unknown as Record<string, unknown>, id))
          used.push(`${collection.slug}: ${doc.title || doc.id}`)
      more = result.hasNextPage
      page++
    }
    if (collection.versions) {
      const versions = await req.payload.findVersions({
        collection: collection.slug as 'treks',
        pagination: false,
        depth: 0,
        req,
      })
      if (
        versions.docs.some((v) =>
          references(collection.fields, v.version as unknown as Record<string, unknown>, id),
        )
      )
        used.push(`${collection.slug}: revision history`)
    }
  }
  for (const global of req.payload.config.globals) {
    for (const draft of [false, true]) {
      const doc = await req.payload.findGlobal({
        slug: global.slug as 'homepage',
        draft,
        depth: 0,
        req,
      })
      if (references(global.fields, doc as unknown as Record<string, unknown>, id))
        used.push(global.slug)
    }
    if (global.versions) {
      const versions = await req.payload.findGlobalVersions({
        slug: global.slug as 'homepage',
        pagination: false,
        depth: 0,
        req,
      })
      if (
        versions.docs.some((v) =>
          references(global.fields, v.version as unknown as Record<string, unknown>, id),
        )
      )
        used.push(`${global.slug}: revision history`)
    }
  }
  if (used.length)
    throw new APIError(
      `This image is still used by ${used.slice(0, 6).join(', ')}. Replace those references before deleting it.`,
      409,
    )
}
