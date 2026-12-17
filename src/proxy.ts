import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function proxy(request: NextRequest) {
  // Maintenance mode is opt-in only (set MAINTENANCE_MODE=true in cPanel env vars to enable)
  if (process.env.MAINTENANCE_MODE !== 'true') {
    return NextResponse.next()
  }

  const { pathname } = request.nextUrl

  // Allow requests to /maintenance to pass through
  if (pathname.startsWith('/maintenance')) {
    return NextResponse.next()
  }

  // Rewrite everything else to the maintenance page with HTTP 503 when MAINTENANCE_MODE=true
  return NextResponse.rewrite(new URL('/maintenance', request.url), {
    status: 503,
    headers: {
      'Retry-After': '3600',
      'X-Maintenance-Status': '503',
    },
  })
}

export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - studio (Sanity Studio routes)
     * - static file extensions (images, fonts, CSS, JS, maps, metadata, video)
     */
    '/((?!api|_next/static|_next/image|studio|.*\\.(?:svg|png|jpg|jpeg|gif|webp|avif|ico|woff2?|css|js|map|txt|xml|mp4|webm)$).*)',
  ],
}
