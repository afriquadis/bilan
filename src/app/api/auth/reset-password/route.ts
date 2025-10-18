import { NextRequest, NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { prisma } from '@/lib/prisma';
import { SECURITY_CONFIG, validatePassword, logSecurityEvent } from '@/lib/security';

export async function POST(request: NextRequest) {
  try {
    const { token, password } = await request.json();
    if (!token || !password) {
      return NextResponse.json({ error: 'Paramètres manquants' }, { status: 400 });
    }

    const validation = validatePassword(password);
    if (!validation.isValid) {
      return NextResponse.json({ error: validation.errors.join(', ') }, { status: 400 });
    }

    let payload: any;
    try {
      payload = jwt.verify(token, SECURITY_CONFIG.JWT_SECRET);
    } catch {
      return NextResponse.json({ error: 'Token invalide ou expiré' }, { status: 400 });
    }

    const userId = payload?.uid as string | undefined;
    if (!userId) {
      return NextResponse.json({ error: 'Token invalide' }, { status: 400 });
    }

    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (!user) {
      return NextResponse.json({ error: 'Utilisateur introuvable' }, { status: 404 });
    }

    const hashed = await bcrypt.hash(password, 12);
    await prisma.user.update({
      where: { id: userId },
      data: {
        passwordHash: hashed,
        lastPasswordReset: new Date(),
        loginAttempts: 0,
        lockedUntil: null,
      },
    });

    logSecurityEvent('Password reset success', { userId }, 'info');
    return NextResponse.json({ message: 'Mot de passe mis à jour' });
  } catch (error) {
    logSecurityEvent('Reset password error', { error: String(error) }, 'error');
    return NextResponse.json({ error: 'Erreur interne' }, { status: 500 });
  }
}


