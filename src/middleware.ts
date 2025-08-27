import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  
  // Pages publiques (pas besoin d'authentification)
  const publicPages = ['/', '/login'];
  
  // Pages protégées (nécessitent une authentification)
  const protectedPages = ['/dashboard', '/diagnostic', '/consultation', '/cart', '/account', '/admin', '/social', '/pharmacie'];
  
  // Vérifier si l'utilisateur est sur une page protégée
  const isProtectedPage = protectedPages.some(page => pathname.startsWith(page));
  
  // Vérifier si l'utilisateur est connecté (simulation avec un cookie)
  const isAuthenticated = request.cookies.has('auth-token'); // À adapter selon votre système d'auth
  
  // Si l'utilisateur n'est pas connecté et essaie d'accéder à une page protégée
  if (isProtectedPage && !isAuthenticated) {
    // Rediriger vers la page d'inscription
    return NextResponse.redirect(new URL('/', request.url));
  }
  
  // Si l'utilisateur est connecté et essaie d'accéder à la page d'inscription
  if (isAuthenticated && pathname === '/') {
    // Rediriger vers le dashboard
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }
  
  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};
