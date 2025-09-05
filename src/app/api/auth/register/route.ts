import { NextRequest, NextResponse } from 'next/server';
import { createUser, generateToken, setAuthCookie, getClientIP } from '@/lib/auth';
import { validatePassword, VALIDATION_SCHEMAS, sanitizeInput, logSecurityEvent } from '@/lib/security';
import { authRateLimiter } from '@/lib/rateLimit';
import { prisma } from '@/lib/prisma';

export async function POST(request: NextRequest) {
  try {
    // Application du rate limiting pour l'authentification
    const rateLimitResult = authRateLimiter(request);
    if (rateLimitResult.status === 429) {
      return rateLimitResult;
    }

    const { name, email, password, phone } = await request.json();
    const ip = getClientIP(request);

    // Sanitisation des entrées
    const sanitizedName = sanitizeInput(name);
    const sanitizedEmail = sanitizeInput(email.toLowerCase().trim());
    const sanitizedPhone = phone ? sanitizeInput(phone) : undefined;

    // Validation avec schéma Zod
    try {
      VALIDATION_SCHEMAS.USER_CREATE.parse({
        name: sanitizedName,
        email: sanitizedEmail,
        password,
        phone: sanitizedPhone
      });
    } catch (error: any) {
      logSecurityEvent('Invalid registration data', { email: sanitizedEmail, ip, errors: error.errors }, 'warn');
      return NextResponse.json(
        { error: 'Données invalides', details: error.errors },
        { status: 400 }
      );
    }

    // Validation avancée du mot de passe
    const passwordValidation = validatePassword(password);
    if (!passwordValidation.isValid) {
      return NextResponse.json(
        { error: 'Mot de passe non conforme', details: passwordValidation.errors },
        { status: 400 }
      );
    }

    // Vérifier si l'utilisateur existe déjà
    const existingUser = await prisma.user.findUnique({
      where: { email: sanitizedEmail }
    });

    if (existingUser) {
      return NextResponse.json(
        { error: 'Un compte avec cet email existe déjà' },
        { status: 400 }
      );
    }

    // Créer l'utilisateur avec les données sanitisées
    const user = await createUser({
      name: sanitizedName,
      email: sanitizedEmail,
      password,
      phone: sanitizedPhone
    });

    // Log de sécurité pour la création réussie
    logSecurityEvent('User registration successful', { 
      userId: user.id, 
      email: sanitizedEmail, 
      ip 
    }, 'info');

    // Générer le token avec l'IP
    const token = generateToken(user, ip);

    // Créer la réponse
    const response = NextResponse.json({
      success: true,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone
      }
    });

    // Définir le cookie d'authentification
    setAuthCookie(response, token);

    return response;
  } catch (error) {
    console.error('Erreur lors de l\'inscription:', error);
    return NextResponse.json(
      { error: 'Erreur interne du serveur' },
      { status: 500 }
    );
  }
}
