import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function proxy(request: NextRequest) {
    const loggedIn = request.cookies.has('tracker_auth')
    const isAuthPage = request.nextUrl.pathname.startsWith('/auth')

    if (!loggedIn && !isAuthPage) {
        return NextResponse.redirect(new URL('/auth/login', request.url))
    }
    if (loggedIn && isAuthPage) {
        return NextResponse.redirect(new URL('/dashboard', request.url))
    }
    return NextResponse.next()
}

export const config = {
    matcher: ['/dashboard/:path*', '/auth/:path*'],
}