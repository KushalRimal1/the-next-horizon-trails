import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export const dynamic = 'force-dynamic'

export function GET(req: NextRequest) {
  const country =
    req.headers.get('x-vercel-ip-country') ||
    req.headers.get('cf-ipcountry') ||
    'US'
  return NextResponse.json(
    { country: country.toUpperCase() },
    { headers: { 'Cache-Control': 'private, max-age=3600' } },
  )
}
