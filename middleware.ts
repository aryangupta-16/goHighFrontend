import { NextResponse, type NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl

  // Handle /verify-email redirect to /auth/verify-email at the request level
  // This prevents any rendering of the page and just redirects immediately
  if (pathname === '/verify-email') {
    // Redirect to /auth/verify-email with all query params preserved
    const url = new URL(`/auth/verify-email${search}`, request.url)
    console.log('Middleware redirecting:', pathname + search, '→', url.pathname + url.search)
    return NextResponse.redirect(url)
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!_next/static|_next/image|favicon.ico).*)',
  ],
}
