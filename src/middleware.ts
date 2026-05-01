import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl;

    if (pathname === '/dashboard/login') return NextResponse.next();

    const session = request.cookies.get('dashboard_session')?.value;
    const expected = process.env.DASHBOARD_SESSION_TOKEN;

    if (!session || !expected || session !== expected) {
        return NextResponse.redirect(new URL('/dashboard/login', request.url));
    }

    return NextResponse.next();
}

export const config = {
    matcher: ['/dashboard/:path*'],
};
