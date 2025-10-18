import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';

// Configuration de sécurité
export const SECURITY_CONFIG = {
  // JWT
  JWT_SECRET: process.env.JWT_SECRET || (() => {
    if (process.env.NODE_ENV === 'production') {
      // En production, utiliser une clé par défaut temporaire
      console.warn('JWT_SECRET not set, using temporary key');
      return 'temporary-production-key-change-immediately-afriquadis-2024';
    }
    return 'dev-secret-key-change-in-production';
  })(),
  
  // Rate Limiting
  RATE_LIMIT: {
    WINDOW_MS: 15 * 60 * 1000, // 15 minutes
    MAX_REQUESTS: 100, // 100 requêtes par fenêtre
    SKIP_SUCCESSFUL_REQUESTS: false,
    SKIP_FAILED_REQUESTS: false,
  },
  
  // Password Policy
  PASSWORD_POLICY: {
    MIN_LENGTH: 8,
    REQUIRE_UPPERCASE: true,
    REQUIRE_LOWERCASE: true,
    REQUIRE_NUMBERS: true,
    REQUIRE_SPECIAL_CHARS: true,
  },
  
  // Session
  SESSION: {
    MAX_AGE: 7 * 24 * 60 * 60 * 1000, // 7 jours
    REFRESH_THRESHOLD: 24 * 60 * 60 * 1000, // 1 jour
  },
  
  // Admin
  ADMIN: {
    MAX_LOGIN_ATTEMPTS: 5,
    LOCKOUT_DURATION: 15 * 60 * 1000, // 15 minutes
    SESSION_TIMEOUT: 2 * 60 * 60 * 1000, // 2 heures
  }
};

// Validation des entrées avec Zod
export const VALIDATION_SCHEMAS = {
  // Utilisateur
  USER_CREATE: z.object({
    email: z.string().email('Email invalide'),
    name: z.string().min(2, 'Nom trop court').max(50, 'Nom trop long'),
    password: z.string().min(SECURITY_CONFIG.PASSWORD_POLICY.MIN_LENGTH, 'Mot de passe trop court'),
    phone: z.string().optional(),
  }),
  
  // Connexion
  LOGIN: z.object({
    email: z.string().email('Email invalide'),
    password: z.string().min(1, 'Mot de passe requis'),
  }),
  
  // Produit
  PRODUCT: z.object({
    name: z.string().min(1, 'Nom requis').max(100, 'Nom trop long'),
    description: z.string().max(500, 'Description trop longue'),
    price: z.number().positive('Prix invalide'),
    category: z.string().min(1, 'Catégorie requise'),
    stock: z.number().int().min(0, 'Stock invalide'),
  }),
  
  // Bilan
  BILAN: z.object({
    symptoms: z.array(z.string()).min(1, 'Symptômes requis'),
    results: z.object({
      pathology: z.string(),
      confidence: z.number().min(0).max(100),
      recommendations: z.array(z.string()),
    }),
  }),
};

// Validation des mots de passe
export function validatePassword(password: string): { isValid: boolean; errors: string[] } {
  const errors: string[] = [];
  
  if (password.length < SECURITY_CONFIG.PASSWORD_POLICY.MIN_LENGTH) {
    errors.push(`Le mot de passe doit contenir au moins ${SECURITY_CONFIG.PASSWORD_POLICY.MIN_LENGTH} caractères`);
  }
  
  if (SECURITY_CONFIG.PASSWORD_POLICY.REQUIRE_UPPERCASE && !/[A-Z]/.test(password)) {
    errors.push('Le mot de passe doit contenir au moins une majuscule');
  }
  
  if (SECURITY_CONFIG.PASSWORD_POLICY.REQUIRE_LOWERCASE && !/[a-z]/.test(password)) {
    errors.push('Le mot de passe doit contenir au moins une minuscule');
  }
  
  if (SECURITY_CONFIG.PASSWORD_POLICY.REQUIRE_NUMBERS && !/\d/.test(password)) {
    errors.push('Le mot de passe doit contenir au moins un chiffre');
  }
  
  if (SECURITY_CONFIG.PASSWORD_POLICY.REQUIRE_SPECIAL_CHARS && !/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
    errors.push('Le mot de passe doit contenir au moins un caractère spécial');
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
}

// Protection contre les injections
export function sanitizeInput(input: string): string {
  return input
    .replace(/[<>]/g, '') // Supprimer les balises HTML
    .replace(/javascript:/gi, '') // Bloquer javascript:
    .replace(/on\w+=/gi, '') // Bloquer les événements inline
    .trim();
}

// Validation des fichiers uploadés
export function validateFileUpload(file: File, maxSize: number = 5 * 1024 * 1024): { isValid: boolean; error?: string } {
  const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
  
  if (!allowedTypes.includes(file.type)) {
    return { isValid: false, error: 'Type de fichier non autorisé' };
  }
  
  if (file.size > maxSize) {
    return { isValid: false, error: `Fichier trop volumineux (max: ${maxSize / 1024 / 1024}MB)` };
  }
  
  return { isValid: true };
}

// Génération de token sécurisé
export function generateSecureToken(): string {
  try {
    // Prefer Web Crypto (available on Edge and modern runtimes)
    const array = new Uint8Array(32);
    if (globalThis.crypto && typeof globalThis.crypto.getRandomValues === 'function') {
      globalThis.crypto.getRandomValues(array);
      const base64 = btoa(String.fromCharCode(...Array.from(array)));
      return base64.replace(/[^a-zA-Z0-9]/g, '').slice(0, 48);
    }
  } catch {}
  // Fallback for non-crypto environments
  return (
    Date.now().toString(36) + Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2)
  ).slice(0, 48);
}

// Headers de sécurité
export function setSecurityHeaders(response: NextResponse): NextResponse {
  // Protection XSS
  response.headers.set('X-XSS-Protection', '1; mode=block');
  
  // Protection contre le clickjacking
  response.headers.set('X-Frame-Options', 'DENY');
  
  // Protection contre le MIME sniffing
  response.headers.set('X-Content-Type-Options', 'nosniff');
  
  // Référent Policy
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  
  // Content Security Policy (plus stricte en production)
  const isProd = process.env.NODE_ENV === 'production';
  const scriptSrc = isProd ? "script-src 'self' 'unsafe-inline'" : "script-src 'self' 'unsafe-inline' 'unsafe-eval'";
  response.headers.set('Content-Security-Policy', [
    "default-src 'self'",
    scriptSrc + " https://static-bundles.visme.co",
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: https:",
    "font-src 'self'",
    "connect-src 'self' https://forms.visme.co",
    "frame-ancestors 'none'"
  ].join('; '));
  
  return response;
}

// Validation des tokens admin
export function validateAdminToken(token: string): boolean {
  const validTokens = process.env.ADMIN_TOKENS?.split(',') || [];
  return validTokens.includes(token);
}

// Logs de sécurité
export function logSecurityEvent(event: string, details: any, level: 'info' | 'warn' | 'error' = 'info') {
  const timestamp = new Date().toISOString();
  const logEntry = {
    timestamp,
    level,
    event,
    details,
    userAgent: 'N/A', // À récupérer depuis la requête
    ip: 'N/A', // À récupérer depuis la requête
  };
  
  // En production, envoyer vers un service de logging
  if (process.env.NODE_ENV === 'production') {
    console.log(`[SECURITY ${level.toUpperCase()}] ${timestamp}: ${event}`, details);
  } else {
    console.log(`🔒 [${level.toUpperCase()}] ${event}:`, details);
  }
}

// Vérification de la complexité des données
export function validateDataComplexity(data: any, maxDepth: number = 5): boolean {
  function checkDepth(obj: any, depth: number = 0): boolean {
    if (depth > maxDepth) return false;
    
    if (typeof obj === 'object' && obj !== null) {
      for (const key in obj) {
        if (!checkDepth(obj[key], depth + 1)) return false;
      }
    }
    
    return true;
  }
  
  return checkDepth(data);
}
