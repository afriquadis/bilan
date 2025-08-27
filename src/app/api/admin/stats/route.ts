import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export async function GET(request: NextRequest) {
  try {
    // Vérifier l'authentification admin
    const user = await getCurrentUser(request);
    
    if (!user || !user.isAdmin) {
      return NextResponse.json(
        { error: 'Accès non autorisé' },
        { status: 403 }
      );
    }

    // Calculer les statistiques
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const [
      totalUsers,
      newUsersToday,
      totalDiagnostics,
      totalOrders
    ] = await Promise.all([
      prisma.user.count(),
      prisma.user.count({
        where: {
          createdAt: {
            gte: today
          }
        }
      }),
      prisma.diagnosticDraft.count(),
      prisma.order.count()
    ]);

    return NextResponse.json({
      success: true,
      stats: {
        totalUsers,
        newUsersToday,
        totalDiagnostics,
        totalOrders
      }
    });
  } catch (error) {
    console.error('Erreur lors du chargement des statistiques:', error);
    return NextResponse.json(
      { error: 'Erreur interne du serveur' },
      { status: 500 }
    );
  }
}
