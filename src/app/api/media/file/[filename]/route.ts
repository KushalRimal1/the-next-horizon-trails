import { readFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import path from 'node:path'
import { GetObjectCommand, S3Client } from '@aws-sdk/client-s3'

const MEDIA_DIR = process.env.MEDIA_DIR
  ? path.resolve(process.env.MEDIA_DIR)
  : path.join(process.cwd(), 'media')

const MIME_TYPES: Record<string, string> = {
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.gif': 'image/gif',
  '.mp4': 'video/mp4',
  '.pdf': 'application/pdf',
}

function getS3Client() {
  const bucket = process.env.S3_BUCKET
  const endpoint = process.env.S3_ENDPOINT
  const accessKeyId = process.env.S3_ACCESS_KEY_ID
  const secretAccessKey = process.env.S3_SECRET_ACCESS_KEY
  if (!bucket || !endpoint || !accessKeyId || !secretAccessKey) return null
  return {
    bucket,
    client: new S3Client({
      region: process.env.S3_REGION || 'auto',
      endpoint,
      credentials: { accessKeyId, secretAccessKey },
    }),
  }
}

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ filename: string }> },
) {
  const { filename } = await params
  if (!filename) {
    return new Response('Not found', { status: 404 })
  }

  // Prevent path traversal
  const safeFilename = path.basename(decodeURIComponent(filename))
  const ext = path.extname(safeFilename).toLowerCase()
  const contentType = MIME_TYPES[ext] || 'application/octet-stream'

  // 1. On Vercel / production with R2/S3 configured, fetch directly from Cloudflare R2
  const s3 = getS3Client()
  if (s3) {
    try {
      const obj = await s3.client.send(
        new GetObjectCommand({
          Bucket: s3.bucket,
          Key: safeFilename,
        }),
      )
      if (obj.Body) {
        const bytes = await obj.Body.transformToByteArray()
        return new Response(Buffer.from(bytes), {
          status: 200,
          headers: {
            'Content-Type': obj.ContentType || contentType,
            'Cache-Control': 'public, max-age=31536000, immutable',
          },
        })
      }
    } catch {
      // Fall through to local disk if present
    }
  }

  // 2. Local filesystem fallback (development / self-hosted)
  const filePath = path.join(MEDIA_DIR, safeFilename)
  try {
    if (!existsSync(filePath)) {
      return new Response('Not found', { status: 404 })
    }

    const file = await readFile(filePath)
    return new Response(file, {
      status: 200,
      headers: {
        'Content-Type': contentType,
        'Cache-Control': 'public, max-age=31536000, immutable',
      },
    })
  } catch {
    return new Response('Internal Server Error', { status: 500 })
  }
}
