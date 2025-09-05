import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { prisma } from './prisma';
import { 
  SECURITY_CONFIG, 
  validatePassword, 
  sanitizeInput, 
  logSecurityEvent,
  setSecurityHeaders 
} from './security';
import { authRateLimiter, blacklistIP } from './rateLimit';

// Fonction utilitaire pour récupérer l'IP client
export function getClientIP(request: NextRequest): string {
  const forwardedFor = request.headers.get('x-forwarded-for');
  if (forwardedFor) {
    return forwardedFor.split(',')[0].trim();
  }
  
  const realIP = request.headers.get('x-real-ip');
  if (realIP) {
    return realIP;
  }
  
  return request.ip || 'unknown';
}

// Interface utilisateur étendue avec sécurité
export interface User {
  id: string;
  email: string;
  name: string | null;
  phone: string | null;
  createdAt: Date;
  lastLogin: Date;
  prefLang: string;
  prefEmail: boolean;
  prefNotif: boolean;
  loginAttempts: number;
  lockedUntil: Date | null;
  passwordChangedAt: Date;
  lastPasswordReset: Date | null;
  twoFactorEnabled: boolean;
  twoFactorSecret: string | null;
}

export interface AuthUser extends User {
  isAdmin: boolean;
}

// Stockage des sessions actives (en production, utiliser Redis)
const activeSessions = new Map<string, { userId: string; expiresAt: number; ip: string }>();

// Nettoyage des sessions expirées
setInterval(() => {
  const now = Date.now();
  for (const [token, session] of activeSessions.entries()) {
    if (now > session.expiresAt) {
      activeSessions.delete(token);
    }
  }
}, 60000); // Nettoyage toutes les minutes

export async function hashPassword(password: string): Promise<string> {
  // Validation du mot de passe avant hashage
  const validation = validatePassword(password);
  if (!validation.isValid) {
    throw new Error(`Mot de passe invalide: ${validation.errors.join(', ')}`);
  }
  
  return bcrypt.hash(password, 12);
}

export async function verifyPassword(password: string, hashedPassword: string): Promise<boolean> {
  return bcrypt.compare(password, hashedPassword);
}

export function generateToken(user: User, ip: string): string {
  const payload = {
      userId: user.id, 
      email: user.email,
    role: user.email === 'admin@afriquadis.com' ? 'admin' : 'user',
    ip: ip, // Lier le token à l'IP
    sessionId: generateSessionId(),
    iat: Math.floor(Date.now() / 1000),
    exp: Math.floor(Date.now() / 1000) + (SECURITY_CONFIG.SESSION.MAX_AGE / 1000)
  };
  
  return jwt.sign(payload, SECURITY_CONFIG.JWT_SECRET, { 
    expiresIn: SECURITY_CONFIG.SESSION.MAX_AGE / 1000,
    issuer: 'afriquadis-app',
    audience: 'afriquadis-users'
  });
}

export function verifyToken(token: string, ip: string): any {
  try {
    const decoded = jwt.verify(token, SECURITY_CONFIG.JWT_SECRET, {
      issuer: 'afriquadis-app',
      audience: 'afriquadis-users'
    }) as any;
    
    // Vérifier que le token correspond à l'IP actuelle
    if (decoded.ip !== ip) {
      logSecurityEvent('Token IP mismatch', { 
        tokenIP: decoded.ip, 
        currentIP: ip,
        userId: decoded.userId 
      }, 'warn');
      return null;
    }
    
    // Vérifier que la session est toujours active
    if (!activeSessions.has(token)) {
      logSecurityEvent('Token session not found', { 
        userId: decoded.userId,
        ip 
      }, 'warn');
      return null;
    }
    
    return decoded;
  } catch (error) {
    logSecurityEvent('Token verification failed', { error: error.message }, 'warn');
    return null;
  }
}

function generateSessionId(): string {
  return bcrypt.genSaltSync(12) + Date.now().toString(36) + Math.random().toString(36);
}

export async function getCurrentUser(request: NextRequest): Promise<AuthUser | null> {
  try {
    const token = request.cookies.get('auth-token')?.value;
    const ip = getClientIP(request);
    
    if (!token) {
      return null;
    }

    const decoded = verifyToken(token, ip);
    if (!decoded) {
      return null;
    }

    // Vérifier que l'utilisateur existe et n'est pas verrouillé
    const user = await prisma.user.findUnique({
      where: { id: decoded.userId }
    });

    if (!user) {
      return null;
    }

    // Vérifier si le compte est verrouillé
    if (user.lockedUntil && user.lockedUntil > new Date()) {
      logSecurityEvent('Account locked', { 
        userId: user.id, 
        email: user.email,
        lockedUntil: user.lockedUntil,
        ip 
      }, 'warn');
      return null;
    }

    // Vérifier si le mot de passe a été changé après la création du token
    if (user.passwordChangedAt && decoded.iat < user.passwordChangedAt.getTime() / 1000) {
      logSecurityEvent('Token invalidated by password change', { 
        userId: user.id,
        ip 
      }, 'info');
      return null;
    }

    return {
      ...user,
      isAdmin: decoded.role === 'admin'
    };
  } catch (error) {
    logSecurityEvent('Error getting current user', { error: error.message }, 'error');
    return null;
  }
}

export async function createUser(userData: {
  email: string;
  name: string;
  password: string;
  phone?: string;
}): Promise<User> {
  // Sanitisation des entrées
  const sanitizedData = {
    email: sanitizeInput(userData.email.toLowerCase()),
    name: sanitizeInput(userData.name),
    password: userData.password, // Pas de sanitisation pour le mot de passe
    phone: userData.phone ? sanitizeInput(userData.phone) : null,
  };
  
  // Validation avec Zod
  const { VALIDATION_SCHEMAS } = await import('./security');
  const validation = VALIDATION_SCHEMAS.USER_CREATE.safeParse(sanitizedData);
  
  if (!validation.success) {
    throw new Error(`Données invalides: ${validation.error.errors.map(e => e.message).join(', ')}`);
  }
  
  const hashedPassword = await hashPassword(sanitizedData.password);
  
  const user = await prisma.user.create({
    data: {
      email: sanitizedData.email,
      name: sanitizedData.name,
      phone: sanitizedData.phone,
      passwordHash: hashedPassword,
      passwordChangedAt: new Date(),
      loginAttempts: 0,
      lockedUntil: null,
      twoFactorEnabled: false,
      twoFactorSecret: null,
    }
  });

  logSecurityEvent('User created', { 
    userId: user.id, 
    email: user.email 
  }, 'info');

  return user;
}

export async function authenticateUser(email: string, password: string, ip: string): Promise<{ user: User; token: string } | null> {
  // Rate limiting pour l'authentification
  const rateLimitResponse = authRateLimiter({ 
    nextUrl: { pathname: '/api/auth/login' },
    headers: new Headers({ 'x-forwarded-for': ip }),
    method: 'POST'
  } as NextRequest);
  
  if (rateLimitResponse) {
    return null;
  }

  // Sanitisation de l'email
  const sanitizedEmail = sanitizeInput(email.toLowerCase());
  
  const user = await prisma.user.findUnique({
    where: { email: sanitizedEmail }
  });

  if (!user || !user.passwordHash) {
    await incrementLoginAttempts(user?.id, ip);
    return null;
  }

  // Vérifier si le compte est verrouillé
  if (user.lockedUntil && user.lockedUntil > new Date()) {
    logSecurityEvent('Login attempt on locked account', { 
      email: sanitizedEmail, 
      ip,
      lockedUntil: user.lockedUntil 
    }, 'warn');
    return null;
  }

  const isValid = await verifyPassword(password, user.passwordHash);
  if (!isValid) {
    await incrementLoginAttempts(user.id, ip);
    return null;
  }

  // Réinitialiser les tentatives de connexion
  await prisma.user.update({
    where: { id: user.id },
    data: { 
      loginAttempts: 0,
      lockedUntil: null,
      lastLogin: new Date()
    }
  });

  // Générer le token
  const token = generateToken(user, ip);
  
  // Stocker la session
  activeSessions.set(token, {
    userId: user.id,
    expiresAt: Date.now() + SECURITY_CONFIG.SESSION.MAX_AGE,
    ip: ip
  });

  logSecurityEvent('User authenticated successfully', { 
    userId: user.id, 
    email: user.email,
    ip 
  }, 'info');

  return { user, token };
}

async function incrementLoginAttempts(userId: string | undefined, ip: string): Promise<void> {
  if (!userId) return;
  
  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) return;
  
  const newAttempts = (user.loginAttempts || 0) + 1;
  let lockedUntil: Date | null = null;
  
  // Verrouiller le compte après trop de tentatives
  if (newAttempts >= SECURITY_CONFIG.ADMIN.MAX_LOGIN_ATTEMPTS) {
    lockedUntil = new Date(Date.now() + SECURITY_CONFIG.ADMIN.LOCKOUT_DURATION);
    
    logSecurityEvent('Account locked due to too many login attempts', {
      userId,
      email: user.email,
      attempts: newAttempts,
      ip,
      lockedUntil
    }, 'error');
    
    // Blacklister l'IP si suspecte
    if (newAttempts >= SECURITY_CONFIG.ADMIN.MAX_LOGIN_ATTEMPTS * 2) {
      blacklistIP(ip, SECURITY_CONFIG.ADMIN.LOCKOUT_DURATION);
    }
  }
  
  await prisma.user.update({
    where: { id: userId },
    data: { 
      loginAttempts: newAttempts,
      lockedUntil
    }
  });
}

export function setAuthCookie(response: NextResponse, token: string): void {
  response.cookies.set('auth-token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: SECURITY_CONFIG.SESSION.MAX_AGE / 1000,
    domain: process.env.NODE_ENV === 'production' ? process.env.DOMAIN : undefined,
    path: '/'
  });
}

export function clearAuthCookie(response: NextResponse): void {
  response.cookies.delete('auth-token');
}

// Fonction de déconnexion sécurisée
export async function logoutUser(token: string, ip: string): Promise<void> {
  // Supprimer la session
  activeSessions.delete(token);
  
  // Log de déconnexion
  logSecurityEvent('User logged out', { token, ip }, 'info');
}

// Fonction de changement de mot de passe sécurisée
export async function changePassword(userId: string, currentPassword: string, newPassword: string): Promise<boolean> {
  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user || !user.passwordHash) return false;
  
  // Vérifier l'ancien mot de passe
  const isCurrentValid = await verifyPassword(currentPassword, user.passwordHash);
  if (!isCurrentValid) return false;
  
  // Valider le nouveau mot de passe
  const validation = validatePassword(newPassword);
  if (!validation.isValid) {
    throw new Error(`Nouveau mot de passe invalide: ${validation.errors.join(', ')}`);
  }
  
  // Hasher et sauvegarder le nouveau mot de passe
  const newHashedPassword = await hashPassword(newPassword);
  await prisma.user.update({
    where: { id: userId },
    data: {
      passwordHash: newHashedPassword,
      passwordChangedAt: new Date(),
      loginAttempts: 0, // Réinitialiser les tentatives
      lockedUntil: null
    }
  });
  
  // Invalider toutes les sessions existantes
  for (const [token, session] of activeSessions.entries()) {
    if (session.userId === userId) {
      activeSessions.delete(token);
    }
  }
  
  logSecurityEvent('Password changed', { userId }, 'info');
  return true;
}

// Fonction de réinitialisation de mot de passe
export async function resetPassword(email: string): Promise<boolean> {
  const user = await prisma.user.findUnique({ where: { email: email.toLowerCase() } });
  if (!user) return false;
  
  // Générer un token de réinitialisation temporaire
  const resetToken = jwt.sign(
    { userId: user.id, type: 'password-reset' },
    SECURITY_CONFIG.JWT_SECRET,
    { expiresIn: '1h' }
  );
  
  // Sauvegarder le token et la date
  await prisma.user.update({
    where: { id: user.id },
    data: {
      lastPasswordReset: new Date()
    }
  });
  
  // TODO: Envoyer l'email de réinitialisation
  logSecurityEvent('Password reset requested', { userId: user.id, email }, 'info');
  
  return true;
}