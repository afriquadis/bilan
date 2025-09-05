import { NextRequest, NextResponse } from 'next/server';
import { setSecurityHeaders, logSecurityEvent } from './security';
import { createRateLimiter, ddosProtection } from './rateLimit';

// Configuration du middleware
const MIDDLEWARE_CONFIG = {
  // Routes protégées nécessitant une authentification
  PROTECTED_ROUTES: [
    '/dashboard',
    '/account',
    '/admin',
    '/diagnostic',
    '/consultation',
    '/pharmacie'
  ],
  
  // Routes publiques (pas de restriction)
  PUBLIC_ROUTES: [
    '/',
    '/login',
    '/register',
    '/contact',
    '/about'
  ],
  
  // Routes API avec rate limiting spécifique
  API_ROUTES: {
    '/api/auth/login': 'auth',
    '/api/auth/register': 'auth',
    '/api/diagnostic': 'diagnostic',
    '/api/upload': 'upload',
    '/api/admin': 'admin'
  },
  
  // Extensions de fichiers statiques à ignorer
  STATIC_EXTENSIONS: [
    '.css', '.js', '.png', '.jpg', '.jpeg', '.gif', '.svg', 
    '.ico', '.woff', '.woff2', '.ttf', '.eot', '.webp'
  ]
};

// Rate limiters spécialisés
const rateLimiters = {
  auth: createRateLimiter({
    windowMs: 15 * 60 * 1000, // 15 minutes
    maxRequests: 5, // 5 tentatives max
  }),
  
  diagnostic: createRateLimiter({
    windowMs: 60 * 60 * 1000, // 1 heure
    maxRequests: 20, // 20 diagnostics max
  }),
  
  upload: createRateLimiter({
    windowMs: 60 * 60 * 1000, // 1 heure
    maxRequests: 10, // 10 uploads max
  }),
  
  admin: createRateLimiter({
    windowMs: 60 * 60 * 1000, // 1 heure
    maxRequests: 100, // 100 requêtes admin max
  }),
  
  general: createRateLimiter({
    windowMs: 15 * 60 * 1000, // 15 minutes
    maxRequests: 100, // 100 requêtes générales max
  })
};

// Cache pour les tokens JWT validés
const tokenCache = new Map<string, { userId: string; exp: number; ip: string }>();

export async function middleware(request: NextRequest) {
  const startTime = Date.now();
  const { pathname } = request.nextUrl;
  const ip = getClientIP(request);
  const userAgent = request.headers.get('user-agent') || 'unknown';

  try {
    // 1. Ignorer les fichiers statiques
    if (isStaticFile(pathname)) {
      return NextResponse.next();
    }

    // 2. Protection DDoS et sécurité de base
    const ddosResult = ddosProtection(request);
    if (ddosResult) {
      logSecurityEvent('DDoS protection triggered', { ip, pathname, userAgent }, 'warn');
      return ddosResult;
    }

    // 3. Rate limiting par type de route
    const rateLimitResult = await applyRateLimit(request, pathname);
    if (rateLimitResult) {
      return rateLimitResult;
    }

    // 4. Validation des tokens pour les routes protégées
    if (isProtectedRoute(pathname)) {
      const authResult = await validateAuthentication(request);
      if (authResult) {
        return authResult;
      }
    }

    // 5. Validation spéciale pour les routes admin
    if (pathname.startsWith('/admin')) {
      const adminResult = await validateAdminAccess(request);
      if (adminResult) {
        return adminResult;
      }
    }

    // 6. Validation des requêtes API
    if (pathname.startsWith('/api/')) {
      const apiResult = await validateAPIRequest(request);
      if (apiResult) {
        return apiResult;
      }
    }

    // 7. Logging des accès légitimes
    logAccessAttempt(request, 'success', Date.now() - startTime);

    // 8. Headers de sécurité et réponse
    const response = NextResponse.next();
    return setSecurityHeaders(response);

  } catch (error) {
    console.error('Erreur dans le middleware:', error);
    
    logSecurityEvent('Middleware error', { 
      error: error instanceof Error ? error.message : 'Unknown error',
      ip, 
      pathname, 
      userAgent 
    }, 'error');

    // En cas d'erreur, laisser passer mais logger
    const response = NextResponse.next();
    return setSecurityHeaders(response);
  }
}

// Fonctions utilitaires

function isStaticFile(pathname: string): boolean {
  return MIDDLEWARE_CONFIG.STATIC_EXTENSIONS.some(ext => pathname.endsWith(ext)) ||
         pathname.startsWith('/_next/') ||
         pathname.startsWith('/favicon') ||
         pathname.startsWith('/images/') ||
         pathname.startsWith('/icons/');
}

function isProtectedRoute(pathname: string): boolean {
  return MIDDLEWARE_CONFIG.PROTECTED_ROUTES.some(route => pathname.startsWith(route));
}

function getClientIP(request: NextRequest): string {
  return request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
         request.headers.get('x-real-ip') ||
         request.ip ||
         'unknown';
}

async function applyRateLimit(request: NextRequest, pathname: string): Promise<NextResponse | null> {
  // Déterminer le type de rate limiter à utiliser
  let limiterType = 'general';
  
  for (const [route, type] of Object.entries(MIDDLEWARE_CONFIG.API_ROUTES)) {
    if (pathname.startsWith(route)) {
      limiterType = type;
      break;
    }
  }

  const limiter = rateLimiters[limiterType as keyof typeof rateLimiters];
  if (!limiter) {
    return null;
  }

  const result = limiter(request);
  
  // Si c'est une NextResponse avec un status 429, c'est une limite dépassée
  if (result instanceof NextResponse && result.status === 429) {
    logSecurityEvent('Rate limit exceeded', {
      ip: getClientIP(request),
      pathname,
      limiterType,
      userAgent: request.headers.get('user-agent')
    }, 'warn');
    
    return result;
  }

  return null;
}

async function validateAuthentication(request: NextRequest): Promise<NextResponse | null> {
  const token = extractToken(request);
  
  if (!token) {
    return redirectToLogin(request);
  }

  // Vérifier le cache d'abord
  const cached = tokenCache.get(token);
  if (cached) {
    if (cached.exp < Date.now() / 1000) {
      tokenCache.delete(token);
      return redirectToLogin(request);
    }
    
    // Vérifier que l'IP correspond (protection contre le vol de token)
    if (cached.ip !== getClientIP(request)) {
      logSecurityEvent('Token IP mismatch', {
        tokenIP: cached.ip,
        requestIP: getClientIP(request),
        userId: cached.userId
      }, 'warn');
      
      tokenCache.delete(token);
      return redirectToLogin(request);
    }
    
    return null; // Token valide
  }

  // Validation complète du token
  try {
    const payload = await validateJWTToken(token);
    if (!payload) {
      return redirectToLogin(request);
    }

    // Mettre en cache pour les prochaines requêtes
    tokenCache.set(token, {
      userId: payload.userId,
      exp: payload.exp,
      ip: getClientIP(request)
    });

    return null; // Token valide
  } catch (error) {
    logSecurityEvent('Invalid token', {
      ip: getClientIP(request),
      pathname: request.nextUrl.pathname,
      error: error instanceof Error ? error.message : 'Unknown error'
    }, 'warn');
    
    return redirectToLogin(request);
  }
}

async function validateAdminAccess(request: NextRequest): Promise<NextResponse | null> {
  const token = extractToken(request);
  
  if (!token) {
    return createUnauthorizedResponse('Token admin requis');
  }

  try {
    const payload = await validateJWTToken(token);
    
    // Vérifier les droits admin
    if (!payload?.isAdmin) {
      logSecurityEvent('Unauthorized admin access attempt', {
        ip: getClientIP(request),
        userId: payload?.userId,
        pathname: request.nextUrl.pathname
      }, 'warn');
      
      return createUnauthorizedResponse('Droits administrateur requis');
    }

    return null; // Accès autorisé
  } catch (error) {
    return createUnauthorizedResponse('Token admin invalide');
  }
}

async function validateAPIRequest(request: NextRequest): Promise<NextResponse | null> {
  const { pathname } = request.nextUrl;
  
  // Vérifier les headers requis pour les API
  const contentType = request.headers.get('content-type');
  const acceptHeader = request.headers.get('accept');
  
  // Pour les requêtes POST/PUT/PATCH, vérifier le Content-Type
  if (['POST', 'PUT', 'PATCH'].includes(request.method)) {
    if (!contentType || !contentType.includes('application/json')) {
      return NextResponse.json(
        { error: 'Content-Type application/json requis' },
        { status: 400 }
      );
    }
  }

  // Vérification CSRF pour certaines API critiques
  const criticalAPIs = ['/api/admin', '/api/auth', '/api/user'];
  if (criticalAPIs.some(api => pathname.startsWith(api))) {
    const csrfResult = await validateCSRF(request);
    if (csrfResult) {
      return csrfResult;
    }
  }

  return null;
}

async function validateCSRF(request: NextRequest): Promise<NextResponse | null> {
  // Pour les requêtes GET, pas de validation CSRF nécessaire
  if (request.method === 'GET') {
    return null;
  }

  const origin = request.headers.get('origin');
  const host = request.headers.get('host');
  
  // Vérifier que l'origin correspond au host (protection CSRF de base)
  if (origin) {
    const originUrl = new URL(origin);
    if (originUrl.host !== host) {
      logSecurityEvent('CSRF attempt detected', {
        origin,
        host,
        ip: getClientIP(request),
        pathname: request.nextUrl.pathname
      }, 'warn');
      
      return NextResponse.json(
        { error: 'Requête cross-origin non autorisée' },
        { status: 403 }
      );
    }
  }

  return null;
}

function extractToken(request: NextRequest): string | null {
  // Essayer le header Authorization
  const authHeader = request.headers.get('authorization');
  if (authHeader && authHeader.startsWith('Bearer ')) {
    return authHeader.substring(7);
  }

  // Essayer les cookies
  const tokenCookie = request.cookies.get('auth-token');
  if (tokenCookie) {
    return tokenCookie.value;
  }

  return null;
}

async function validateJWTToken(token: string): Promise<any | null> {
  try {
    // Ici, vous devrez implémenter la validation JWT réelle
    // Pour l'exemple, on simule une validation
    const jwt = require('jsonwebtoken');
    const secret = process.env.JWT_SECRET || 'your-secret-key';
    
    const payload = jwt.verify(token, secret);
    
    // Vérifier que le token n'est pas expiré
    if (payload.exp && payload.exp < Date.now() / 1000) {
      return null;
    }
    
    return payload;
  } catch (error) {
    return null;
  }
}

function redirectToLogin(request: NextRequest): NextResponse {
  const url = new URL('/login', request.url);
  url.searchParams.set('redirect', request.nextUrl.pathname);
  
  return NextResponse.redirect(url);
}

function createUnauthorizedResponse(message: string): NextResponse {
  return NextResponse.json(
    { error: message },
    { status: 401, headers: { 'WWW-Authenticate': 'Bearer' } }
  );
}

function logAccessAttempt(request: NextRequest, status: 'success' | 'failed', duration: number) {
  if (process.env.NODE_ENV === 'production') {
    // En production, envoyer vers un service de monitoring
    const logData = {
      timestamp: new Date().toISOString(),
      ip: getClientIP(request),
      pathname: request.nextUrl.pathname,
      method: request.method,
      userAgent: request.headers.get('user-agent'),
      status,
      duration,
      referer: request.headers.get('referer')
    };
    
    // Envoyer vers votre service de logs
    console.log('Access Log:', logData);
  }
}

// Configuration Next.js pour le middleware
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

// Nettoyage périodique du cache des tokens
setInterval(() => {
  const now = Date.now() / 1000;
  for (const [token, data] of tokenCache.entries()) {
    if (data.exp < now) {
      tokenCache.delete(token);
    }
  }
}, 5 * 60 * 1000); // Nettoyage toutes les 5 minutes

export default middleware;
