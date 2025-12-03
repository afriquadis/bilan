import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

// Vérifier l'authentification admin
async function verifyAdminAuth(request: NextRequest) {
  const token = request.cookies.get('auth-token')?.value || 
                request.headers.get('authorization')?.replace('Bearer ', '');

  if (!token) {
    return null;
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET) as any;
    const user = await prisma.user.findUnique({
      where: { id: decoded.userId },
      select: { id: true, role: true, email: true }
    });

    if (!user || user.role !== 'ADMIN') {
      return null;
    }

    return user;
  } catch (error) {
    return null;
  }
}

// PATCH /api/admin/users/[id]/unlock - Débloquer un utilisateur
export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const admin = await verifyAdminAuth(request);
    if (!admin) {
      return NextResponse.json(
        { error: 'Accès refusé. Administrateur requis.' },
        { status: 403 }
      );
    }

    // Vérifier si l'utilisateur existe
    const existingUser = await prisma.user.findUnique({
      where: { id: params.id },
      select: { 
        id: true, 
        name: true, 
        email: true, 
        lockedUntil: true,
        loginAttempts: true 
      }
    });

    if (!existingUser) {
      return NextResponse.json(
        { error: 'Utilisateur non trouvé' },
        { status: 404 }
      );
    }

    // Vérifier si l'utilisateur est effectivement bloqué
    const isLocked = existingUser.lockedUntil && new Date(existingUser.lockedUntil) > new Date();
    if (!isLocked) {
      return NextResponse.json(
        { error: 'Cet utilisateur n\'est pas bloqué' },
        { status: 400 }
      );
    }

    // Débloquer l'utilisateur
    const updatedUser = await prisma.user.update({
      where: { id: params.id },
      data: { 
        lockedUntil: null,
        loginAttempts: 0
      },
      select: {
        id: true,
        name: true,
        email: true,
        lockedUntil: true,
        loginAttempts: true
      }
    });

    return NextResponse.json({
      success: true,
      user: {
        ...updatedUser,
        lockedUntil: updatedUser.lockedUntil?.toISOString()
      },
      message: 'Utilisateur débloqué avec succès'
    });

  } catch (error) {
    console.error('Erreur lors du déblocage:', error);
    return NextResponse.json(
      { error: 'Erreur interne du serveur' },
      { status: 500 }
    );
  }
}
