import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const SESSION_COOKIE = 'tracker_auth'

export function proxy(request: NextRequest) {
    const isAuthPage = request.nextUrl.pathname.startsWith('/auth')

    // The API rejected the cookie (see the 401 interceptor in app/lib/api.ts). It's HttpOnly, so
    // only a server response can delete it; without this, /auth would bounce back to /dashboard.
    if (isAuthPage && request.nextUrl.searchParams.get('session') === 'expired') {
        const response = NextResponse.next()
        response.cookies.delete(SESSION_COOKIE)
        return response
    }

    const loggedIn = request.cookies.has(SESSION_COOKIE)

    // The landing is public; with a session it goes straight to the dashboard
    if (request.nextUrl.pathname === '/') {
        return loggedIn ? NextResponse.redirect(new URL('/dashboard', request.url)) : NextResponse.next()
    }

    if (!loggedIn && !isAuthPage) {
        return NextResponse.redirect(new URL('/auth/login', request.url))
    }
    if (loggedIn && isAuthPage) {
        return NextResponse.redirect(new URL('/dashboard', request.url))
    }
    return NextResponse.next()
}

export const config = {
    matcher: ['/', '/dashboard/:path*', '/configurations/:path*', '/auth/:path*'],
}
