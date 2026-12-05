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

  // Rewrite everything else to the maintenance page when MAINTENANCE_MODE=true
  return NextResponse.rewrite(new URL('/maintenance', request.url))
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico, icon.svg, logo.svg, sitemap.xml, robots.txt (metadata/static files)
     * - studio (Sanity Studio routes)
     */
    '/((?!api|_next/static|_next/image|favicon.ico|icon.svg|logo.svg|sitemap.xml|robots.txt|studio).*)',
  ],
}
