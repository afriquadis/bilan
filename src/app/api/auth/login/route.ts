import { NextRequest, NextResponse } from 'next/server';
import { authenticateUser, generateToken, setAuthCookie, getClientIP } from '@/lib/auth';

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json();
    const ip = getClientIP(request);

    // Validation
    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email et mot de passe requis' },
        { status: 400 }
      );
    }

    // Authentifier l'utilisateur (sans rate limiting pour le moment)
    const authResult = await authenticateUserWithoutRateLimit(email, password, ip);

    if (!authResult) {
      return NextResponse.json(
        { error: 'Email ou mot de passe incorrect' },
        { status: 401 }
      );
    }

    const { user, token } = authResult;

    // Créer la réponse
    const response = NextResponse.json({
      success: true,
      token: token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        isAdmin: user.email === 'admin@afriquadis.com' || user.email === 'admin@gmail.com'
      }
    });

    // Définir le cookie d'authentification
    setAuthCookie(response, token);

    return response;
  } catch (error) {
    console.error('Erreur lors de la connexion:', error);
    return NextResponse.json(
      { error: 'Erreur interne du serveur' },
      { status: 500 }
    );
  }
}

// Fonction d'authentification sans rate limiting
async function authenticateUserWithoutRateLimit(email: string, password: string, ip: string) {
  const { prisma } = await import('@/lib/prisma');
  const bcrypt = await import('bcryptjs');
  
  // Sanitisation de l'email
  const sanitizedEmail = email.toLowerCase();
  
  const user = await prisma.user.findUnique({
    where: { email: sanitizedEmail }
  });

  if (!user || !user.passwordHash) {
    return null;
  }

  // Vérifier si le compte est verrouillé
  if (user.lockedUntil && user.lockedUntil > new Date()) {
    return null;
  }

  const isValid = await bcrypt.compare(password, user.passwordHash);
  if (!isValid) {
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
  const { generateToken } = await import('@/lib/auth');
  const token = generateToken(user, ip);

  return { user, token };
}
