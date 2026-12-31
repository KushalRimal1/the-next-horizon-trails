import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const GATE_COOKIE = 'tnh_admin_gate'
const PORTAL_SLUG = (process.env.ADMIN_PORTAL_SLUG || 'nht-portal').replace(/^\/+|\/+$/g, '')

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  // 1. Secret portal entry: unlocks the admin gate cookie and opens /admin
  if (pathname === `/${PORTAL_SLUG}` || pathname === `/${PORTAL_SLUG}/`) {
    const res = NextResponse.redirect(new URL('/admin', request.url))
    res.cookies.set(GATE_COOKIE, '1', {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: 60 * 60 * 24 * 30, // 30 days
    })
    return res
  }

  // 2. Direct /admin access: show 404 unless unlocked via portal slug or already signed in
  if (pathname === '/admin' || pathname.startsWith('/admin/')) {
    const hasGate = request.cookies.get(GATE_COOKIE)?.value === '1'
    const hasSession = Boolean(request.cookies.get('payload-token')?.value)
    if (!hasGate && !hasSession) {
      return NextResponse.rewrite(new URL('/_not-found', request.url), { status: 404 })
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/admin/:path*', '/admin', '/nht-portal', '/nht-portal/'],
}
