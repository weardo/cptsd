import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { getToken } from 'next-auth/jwt';

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Serve robots.txt publicly (Disallow: /) so crawlers never index internal CMS auth pages
  if (pathname === '/robots.txt') {
    return new NextResponse('User-agent: *\nDisallow: /\n', {
      status: 200,
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'X-Robots-Tag': 'noindex, nofollow',
      },
    });
  }

  const withNoIndex = (res: NextResponse) => {
    res.headers.set('X-Robots-Tag', 'noindex, nofollow');
    return res;
  };

  // Allow access to login page and API auth routes
  if (pathname === '/login' || pathname.startsWith('/api/auth')) {
    return withNoIndex(NextResponse.next());
  }

  // Allow access to static files, API init route, and public read/submit endpoints for cptsd.in
  if (
    pathname.startsWith('/_next/') ||
    pathname.startsWith('/api/init') ||
    pathname.startsWith('/api/public/') ||
    pathname.match(/\.(svg|png|jpg|jpeg|gif|webp|ico)$/)
  ) {
    return withNoIndex(NextResponse.next());
  }

  // Check for authentication token
  // In NextAuth v5, we need to use the secret from environment
  const secret = process.env.NEXTAUTH_SECRET;
  
  if (!secret) {
    console.error('NEXTAUTH_SECRET is not set');
    // Allow access if secret is not set (development)
    return withNoIndex(NextResponse.next());
  }

  try {
    const token = await getToken({
      req: request,
      secret: secret,
    });

    // If no token and not on login page, redirect to login
    if (!token) {
      const loginUrl = new URL('/login', request.url);
      loginUrl.searchParams.set('callbackUrl', pathname);
      return withNoIndex(NextResponse.redirect(loginUrl));
    }

    return withNoIndex(NextResponse.next());
  } catch (error) {
    console.error('Middleware error:', error);
    // On error, allow access (fallback for development)
    return withNoIndex(NextResponse.next());
  }
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};
