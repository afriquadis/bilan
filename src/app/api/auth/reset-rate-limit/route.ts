import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(request: NextRequest) {
  try {
    // Réinitialiser les tentatives de connexion pour tous les utilisateurs
    await prisma.user.updateMany({
      data: {
        loginAttempts: 0,
        lockedUntil: null
      }
    });

    return NextResponse.json({
      success: true,
      message: 'Rate limiting réinitialisé avec succès'
    });

  } catch (error) {
    console.error('Erreur lors de la réinitialisation du rate limiting:', error);
    return NextResponse.json(
      { error: 'Erreur interne du serveur' },
      { status: 500 }
    );
  }
}
