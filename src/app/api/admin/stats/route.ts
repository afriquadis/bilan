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

// Endpoint pour les statistiques du dashboard admin
export async function GET(request: NextRequest) {
  try {
    // Vérifier l'authentification admin
    const admin = await verifyAdminAuth(request);
    if (!admin) {
      return NextResponse.json(
        { error: 'Accès non autorisé' },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(request.url);
    const period = searchParams.get('period') || '24h';

    // Calculer les dates selon la période
    const now = new Date();
    let startDate: Date;

    switch (period) {
      case '24h':
        startDate = new Date(now.getTime() - 24 * 60 * 60 * 1000);
        break;
      case '7d':
        startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        break;
      case '30d':
        startDate = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
        break;
      default:
        startDate = new Date(now.getTime() - 24 * 60 * 60 * 1000);
    }

    // Récupérer les statistiques
    const [
      totalUsers,
      activeUsers,
      totalDiagnostics,
      totalOrders,
      totalRevenue,
      avgDiagnosticTime,
      errorCount,
      successCount
    ] = await Promise.all([
      // Total des utilisateurs
      prisma.user.count(),
      
      // Utilisateurs actifs (connexion dans la période)
      prisma.user.count({
        where: {
          lastLogin: {
            gte: startDate
          }
        }
      }),
      
      // Total des diagnostics
      prisma.bilan.count({
        where: {
          createdAt: {
            gte: startDate
          }
        }
      }),
      
      // Total des commandes
      prisma.order.count({
        where: {
          createdAt: {
            gte: startDate
          }
        }
      }),
      
      // Revenus totaux
      prisma.order.aggregate({
        where: {
          createdAt: {
            gte: startDate
          },
          status: 'completed'
        },
        _sum: {
          total: true
        }
      }),
      
      // Temps moyen de diagnostic (simulation)
      Promise.resolve(45), // En secondes
      
      // Nombre d'erreurs
      prisma.systemLog.count({
        where: {
          level: 'error',
          timestamp: {
            gte: startDate
          }
        }
      }),
      
      // Nombre de succès (diagnostics réussis)
      prisma.bilan.count({
        where: {
          completed: true,
          createdAt: {
            gte: startDate
          }
        }
      })
    ]);

    const totalOperations = errorCount + successCount;
    const successRate = totalOperations > 0 ? Math.round((successCount / totalOperations) * 100) : 100;
    const errorRate = totalOperations > 0 ? Math.round((errorCount / totalOperations) * 100) : 0;

    const stats = {
      totalUsers,
      activeUsers,
      totalDiagnostics,
      totalOrders,
      revenue: totalRevenue._sum.total || 0,
      avgDiagnosticTime,
      successRate,
      errorRate
    };

    return NextResponse.json({
      success: true,
      stats,
      period,
      generatedAt: new Date().toISOString()
    });

  } catch (error) {
    console.error('Erreur lors de la récupération des statistiques:', error);
    return NextResponse.json(
      { error: 'Erreur interne du serveur' },
      { status: 500 }
    );
  }
}