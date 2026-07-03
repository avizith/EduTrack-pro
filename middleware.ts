import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const isLoggedIn = request.cookies.get('isLoggedIn')?.value

  // Protect dashboard routes
  if (request.nextUrl.pathname.startsWith('/dashboard') || 
      request.nextUrl.pathname.startsWith('/students') ||
      request.nextUrl.pathname.startsWith('/courses') ||
      request.nextUrl.pathname.startsWith('/grades') ||
      request.nextUrl.pathname.startsWith('/activities') ||
      request.nextUrl.pathname.startsWith('/badges') ||
      request.nextUrl.pathname.startsWith('/timeline') ||
      request.nextUrl.pathname.startsWith('/attendance') ||
      request.nextUrl.pathname.startsWith('/leaderboard') ||
      request.nextUrl.pathname.startsWith('/analytics') ||
      request.nextUrl.pathname.startsWith('/database-diagram') ||
      request.nextUrl.pathname.startsWith('/search')) {
    if (!isLoggedIn) {
      return NextResponse.redirect(new URL('/login', request.url))
    }
  }

  // Redirect login page if already logged in
  if (request.nextUrl.pathname === '/login' && isLoggedIn) {
    return NextResponse.redirect(new URL('/dashboard', request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/dashboard/:path*', '/students/:path*', '/courses/:path*', '/grades/:path*', '/activities/:path*', '/badges/:path*', '/timeline/:path*', '/attendance/:path*', '/leaderboard/:path*', '/analytics/:path*', '/database-diagram/:path*', '/search/:path*', '/login']
}
