import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { 
  setSecurityHeaders, 
  validateAdminToken, 
  logSecurityEvent,
  SECURITY_CONFIG 
} from './src/lib/security';
import { 
  ddosProtection, 
  authRateLimiter, 
  publicAPIRateLimiter,
  getClientIP 
} from './src/lib/rateLimit';

export function middleware(request: NextRequest) {
  const url = new URL(request.url);
  const pathname = url.pathname;
  const ip = getClientIP(request);

  // Laisser passer sans traitement les assets Next.js et fichiers publics
  if (pathname.startsWith('/_next') || pathname === '/favicon.ico' || pathname.startsWith('/public/')) {
    return NextResponse.next();
  }

  // Log de sécurité pour toutes les requêtes
  logSecurityEvent('Request received', {
    ip,
    pathname,
    method: request.method,
    userAgent: request.headers.get('user-agent'),
    timestamp: new Date().toISOString()
  }, 'info');

  // 1. Protection DDoS
  const ddosResponse = ddosProtection(request);
  if (ddosResponse) {
    return ddosResponse;
  }

  // 2. Bloquer certaines ressources sensibles (laisser passer les assets Next.js)
  if (pathname.includes('__nextjs_original-stack-frames') ||
      pathname === '/sw.js' ||
      pathname.includes('.env') ||
      pathname.includes('package.json') ||
      pathname.includes('README')) {
    logSecurityEvent('Blocked access to sensitive files', { ip, pathname }, 'warn');
    return new NextResponse(null, { status: 404 });
  }

  // 3. Protection des routes sensibles
  const sensitiveRoutes = ['/api/admin', '/admin', '/dashboard', '/api/auth'];
  if (sensitiveRoutes.some(route => pathname.startsWith(route))) {
    // Vérifier l'authentification pour les routes sensibles
    const authToken = request.cookies.get('auth-token')?.value;
    const adminAuth = request.cookies.get('admin_auth')?.value;
    
    if (!authToken && !adminAuth) {
      logSecurityEvent('Unauthorized access attempt', { ip, pathname }, 'warn');
      return NextResponse.redirect(new URL('/login', request.url));
    }
  }

  // 4. Gestion admin sécurisée
  if (pathname.startsWith('/admin')) {
    const providedToken = url.searchParams.get('t');
    const hasCookie = request.cookies.get('admin_auth')?.value === '1';

    // Validation du token admin
    if (providedToken && validateAdminToken(providedToken)) {
      url.searchParams.delete('t');
      const response = NextResponse.redirect(url);
      
      // Cookie admin sécurisé
      response.cookies.set('admin_auth', '1', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        path: '/admin',
        maxAge: SECURITY_CONFIG.ADMIN.SESSION_TIMEOUT / 1000,
        domain: process.env.NODE_ENV === 'production' ? process.env.DOMAIN : undefined
      });
      
      logSecurityEvent('Admin access granted', { ip, pathname }, 'info');
      return response;
    }

    if (hasCookie) {
      return NextResponse.next();
    }

    logSecurityEvent('Admin access denied', { ip, pathname }, 'warn');
    return NextResponse.redirect(new URL('/', request.url));
  }

  // 5. Rate limiting pour les API
  if (pathname.startsWith('/api/auth')) {
    return authRateLimiter(request);
  }
  
  if (pathname.startsWith('/api/')) {
    return publicAPIRateLimiter(request);
  }

  // 6. Protection contre les attaques par injection
  const queryParams = url.searchParams.toString();
  const suspiciousPatterns = [
    /<script/i,
    /javascript:/i,
    /on\w+=/i,
    /union\s+select/i,
    /drop\s+table/i,
    /insert\s+into/i,
    /delete\s+from/i
  ];
  
  if (suspiciousPatterns.some(pattern => pattern.test(queryParams))) {
    logSecurityEvent('Suspicious query parameters detected', { 
      ip, 
      pathname, 
      queryParams 
    }, 'error');
    return new NextResponse(null, { status: 400 });
  }

  // 7. Protection contre les attaques par traversée de répertoire
  if (pathname.includes('..') || pathname.includes('%2e%2e')) {
    logSecurityEvent('Directory traversal attempt', { ip, pathname }, 'error');
    return new NextResponse(null, { status: 400 });
  }

  // 8. Headers de sécurité pour toutes les réponses
  const response = NextResponse.next();
  setSecurityHeaders(response);
  
  // 9. Headers supplémentaires spécifiques
  response.headers.set('Permissions-Policy', 'geolocation=(), microphone=(), camera=()');
  response.headers.set('X-Permitted-Cross-Domain-Policies', 'none');
  
  // 10. Log de succès
  logSecurityEvent('Request processed successfully', {
    ip,
    pathname,
    method: request.method,
    timestamp: new Date().toISOString()
  }, 'info');

  return response;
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
    '/((?!_next/static|_next/image|favicon.ico|public/).*)',
  ],
};
