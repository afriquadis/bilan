import { NextRequest, NextResponse } from 'next/server';
import { SECURITY_CONFIG, logSecurityEvent } from './security';

// Stockage en mémoire des tentatives.
// NOTE: Dans l'environnement Edge, timers et longs processus sont déconseillés.
// Nous évitons setInterval et nous purgerons paresseusement lors des accès.
const rateLimitStore = new Map<string, { count: number; resetTime: number }>();

export interface RateLimitConfig {
  windowMs: number;
  maxRequests: number;
  skipSuccessfulRequests?: boolean;
  skipFailedRequests?: boolean;
  keyGenerator?: (request: NextRequest) => string;
  handler?: (request: NextRequest) => NextResponse;
}

export function createRateLimiter(config: Partial<RateLimitConfig> = {}) {
  const {
    windowMs = SECURITY_CONFIG.RATE_LIMIT.WINDOW_MS,
    maxRequests = SECURITY_CONFIG.RATE_LIMIT.MAX_REQUESTS,
    skipSuccessfulRequests = SECURITY_CONFIG.RATE_LIMIT.SKIP_SUCCESSFUL_REQUESTS,
    skipFailedRequests = SECURITY_CONFIG.RATE_LIMIT.SKIP_FAILED_REQUESTS,
    keyGenerator = defaultKeyGenerator,
    handler = defaultHandler
  } = config;

  return function rateLimitMiddleware(request: NextRequest) {
    const key = keyGenerator(request);
    const now = Date.now();
    
    // Purge paresseuse d'une poignée d'entrées expirées pour éviter la croissance illimitée
    let scanned = 0;
    for (const [k, v] of rateLimitStore) {
      if (v.resetTime <= now) rateLimitStore.delete(k);
      if (++scanned > 25) break; // petit plafond par invocation
    }

    // Récupérer ou créer l'entrée pour cette clé
    const entry = rateLimitStore.get(key) || { count: 0, resetTime: now + windowMs };
    
    // Vérifier si la fenêtre de temps a expiré
    if (now > entry.resetTime) {
      entry.count = 0;
      entry.resetTime = now + windowMs;
    }
    
    // Incrémenter le compteur
    entry.count++;
    rateLimitStore.set(key, entry);
    
    // Vérifier si la limite est dépassée
    if (entry.count > maxRequests) {
      logSecurityEvent('Rate limit exceeded', {
        key,
        count: entry.count,
        maxRequests,
        windowMs,
        ip: getClientIP(request),
        userAgent: request.headers.get('user-agent'),
        path: request.nextUrl.pathname
      }, 'warn');
      
      return handler(request);
    }
    
    // Ajouter les headers de rate limiting
    const response = NextResponse.next();
    response.headers.set('X-RateLimit-Limit', maxRequests.toString());
    response.headers.set('X-RateLimit-Remaining', Math.max(0, maxRequests - entry.count).toString());
    response.headers.set('X-RateLimit-Reset', new Date(entry.resetTime).toISOString());
    
    return response;
  };
}

// Générateur de clé par défaut (IP + User-Agent)
function defaultKeyGenerator(request: NextRequest): string {
  const ip = getClientIP(request);
  const userAgent = request.headers.get('user-agent') || 'unknown';
  return `${ip}:${userAgent}`;
}

// Gestionnaire par défaut pour les limites dépassées
function defaultHandler(request: NextRequest): NextResponse {
  return NextResponse.json(
    {
      error: 'Trop de requêtes',
      message: 'Vous avez dépassé la limite de requêtes. Veuillez réessayer plus tard.',
      retryAfter: Math.ceil(SECURITY_CONFIG.RATE_LIMIT.WINDOW_MS / 1000)
    },
    {
      status: 429,
      headers: {
        'Retry-After': Math.ceil(SECURITY_CONFIG.RATE_LIMIT.WINDOW_MS / 1000).toString()
      }
    }
  );
}

// Récupération de l'IP client
export function getClientIP(request: NextRequest): string {
  // Vérifier les headers de proxy
  const forwardedFor = request.headers.get('x-forwarded-for');
  if (forwardedFor) {
    const first = forwardedFor.split(',')[0];
    if (first) {
      return first.trim();
    }
  }
  
  const realIP = request.headers.get('x-real-ip');
  if (realIP) {
    return realIP;
  }
  
  // Fallback vers l'IP de la connexion
  return request.ip || 'unknown';
}

// Rate limiter spécifique pour l'authentification
export const authRateLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000, // 15 minutes
  maxRequests: 5, // 5 tentatives de connexion
  handler: (request: NextRequest) => {
    logSecurityEvent('Authentication rate limit exceeded', {
      ip: getClientIP(request),
      userAgent: request.headers.get('user-agent'),
      path: request.nextUrl.pathname
    }, 'error');
    
    return NextResponse.json(
      {
        error: 'Trop de tentatives de connexion',
        message: 'Votre compte a été temporairement bloqué. Veuillez réessayer dans 15 minutes.',
        retryAfter: 900
      },
      {
        status: 429,
        headers: {
          'Retry-After': '900'
        }
      }
    );
  }
});

// Rate limiter pour les API publiques
export const publicAPIRateLimiter = createRateLimiter({
  windowMs: 60 * 1000, // 1 minute
  maxRequests: 30, // 30 requêtes par minute
});

// Rate limiter pour les uploads
export const uploadRateLimiter = createRateLimiter({
  windowMs: 60 * 60 * 1000, // 1 heure
  maxRequests: 10, // 10 uploads par heure
});

// Rate limiter pour les diagnostics
export const diagnosticRateLimiter = createRateLimiter({
  windowMs: 60 * 60 * 1000, // 1 heure
  maxRequests: 20, // 20 diagnostics par heure
});

// Vérification de la réputation IP (liste noire simple)
const blacklistedIPs = new Set<string>();

export function isIPBlacklisted(ip: string): boolean {
  return blacklistedIPs.has(ip);
}

export function blacklistIP(ip: string, duration: number = 24 * 60 * 60 * 1000): void {
  blacklistedIPs.add(ip);
  
  // Retirer automatiquement après la durée spécifiée
  setTimeout(() => {
    blacklistedIPs.delete(ip);
  }, duration);
  
  logSecurityEvent('IP blacklisted', { ip, duration }, 'warn');
}

// Fonction rateLimit simple pour compatibilité
export function rateLimit(request: NextRequest): NextResponse | null {
  return authRateLimiter(request);
}

// Middleware de protection contre les attaques par déni de service
export function ddosProtection(request: NextRequest): NextResponse | null {
  const ip = getClientIP(request);
  
  // Vérifier si l'IP est blacklistée
  if (isIPBlacklisted(ip)) {
    logSecurityEvent('Blocked request from blacklisted IP', { ip }, 'warn');
    return NextResponse.json(
      { error: 'Accès refusé' },
      { status: 403 }
    );
  }
  
  // Vérifier la taille de la requête
  const contentLength = parseInt(request.headers.get('content-length') || '0');
  if (contentLength > 10 * 1024 * 1024) { // 10MB max
    logSecurityEvent('Request too large', { ip, contentLength }, 'warn');
    return NextResponse.json(
      { error: 'Requête trop volumineuse' },
      { status: 413 }
    );
  }
  
  // Vérifier le User-Agent suspect
  const userAgent = request.headers.get('user-agent') || '';
  const suspiciousPatterns = [
    /bot/i,
    /crawler/i,
    /spider/i,
    /scraper/i,
    /curl/i,
    /wget/i,
    /python/i,
    /java/i,
    /perl/i
  ];
  
  if (suspiciousPatterns.some(pattern => pattern.test(userAgent))) {
    logSecurityEvent('Suspicious User-Agent', { ip, userAgent }, 'warn');
    // Ne pas bloquer complètement, mais logger
  }
  
  return null; // Continuer le traitement
}
