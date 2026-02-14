
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { verifyToken } from './lib/auth';

/**
 * SECURITY: Middleware / Gatekeeper
 * This function runs before every request to protected pages.
 * It checks if the user has a valid "ID Card" (JWT) and if they are allowed in.
 */
export async function middleware(req: NextRequest) {
    const token = req.cookies.get('token')?.value;
    const { pathname } = req.nextUrl;

    // 1. Allow access to Auth Pages (/login, /register) for everyone
    // Users can intentionally visit these pages even if already logged in
    if (pathname === '/login' || pathname === '/register') {
        return NextResponse.next();
    }

    // 2. Handle Protected Routes
    if (pathname.startsWith('/student') || pathname.startsWith('/mentor')) {

        // A. Check if token exists
        if (!token) {
            return NextResponse.redirect(new URL('/login', req.url));
        }

        // B. Verify validity
        const payload = await verifyToken(token);
        if (!payload) {
            return NextResponse.redirect(new URL('/login', req.url));
        }

        // C. RBAC enforcement
        const userRole = (payload as any).role;

        if (pathname.startsWith('/student') && userRole !== 'student') {
            return NextResponse.redirect(new URL('/mentor', req.url));
        }

        if (pathname.startsWith('/mentor') && userRole !== 'mentor') {
            return NextResponse.redirect(new URL('/student', req.url));
        }
    }

    return NextResponse.next();
}

// Only run middleware on these paths
export const config = {
    matcher: ['/student/:path*', '/mentor/:path*', '/login', '/register'],
};
