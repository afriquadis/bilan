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

// GET /api/admin/dashboard - Récupérer les statistiques du tableau de bord
export async function GET(request: NextRequest) {
  try {
    const admin = await verifyAdminAuth(request);
    if (!admin) {
      return NextResponse.json(
        { error: 'Accès refusé. Administrateur requis.' },
        { status: 403 }
      );
    }

    // Récupérer les statistiques principales
    const [
      totalUsers,
      totalProducts,
      totalOrders,
      activeUsers,
      pendingOrders,
      totalRevenue
    ] = await Promise.all([
      prisma.user.count(),
      prisma.product.count(),
      prisma.order.count(),
      prisma.user.count({ where: { isActive: true } }),
      prisma.order.count({ where: { status: 'PENDING' } }),
      prisma.order.aggregate({
        _sum: { total: true },
        where: { status: { in: ['CONFIRMED', 'SHIPPED', 'DELIVERED'] } }
      })
    ]);

    // Récupérer les commandes récentes (5 dernières)
    const recentOrders = await prisma.order.findMany({
      take: 5,
      orderBy: { createdAt: 'desc' },
      include: {
        user: {
          select: {
            name: true,
            email: true
          }
        }
      }
    });

    // Récupérer les utilisateurs récents (5 derniers)
    const recentUsers = await prisma.user.findMany({
      take: 5,
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        name: true,
        email: true,
        isActive: true,
        createdAt: true
      }
    });

    // Statistiques par statut de commande
    const ordersByStatus = await prisma.order.groupBy({
      by: ['status'],
      _count: { status: true }
    });

    // Statistiques par catégorie de produit
    const productsByCategory = await prisma.product.groupBy({
      by: ['category'],
      _count: { category: true }
    });

    // Statistiques des utilisateurs par rôle
    const usersByRole = await prisma.user.groupBy({
      by: ['role'],
      _count: { role: true }
    });

    // Commandes des 30 derniers jours
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const recentOrdersCount = await prisma.order.count({
      where: {
        createdAt: {
          gte: thirtyDaysAgo
        }
      }
    });

    // Utilisateurs des 30 derniers jours
    const recentUsersCount = await prisma.user.count({
      where: {
        createdAt: {
          gte: thirtyDaysAgo
        }
      }
    });

    // Chiffre d'affaires des 30 derniers jours
    const recentRevenue = await prisma.order.aggregate({
      _sum: { total: true },
      where: {
        createdAt: {
          gte: thirtyDaysAgo
        },
        status: { in: ['CONFIRMED', 'SHIPPED', 'DELIVERED'] }
      }
    });

    const stats = {
      totalUsers,
      totalProducts,
      totalOrders,
      activeUsers,
      pendingOrders,
      totalRevenue: totalRevenue._sum.total || 0,
      recentOrders: recentOrders.map(order => ({
        ...order,
        createdAt: order.createdAt.toISOString(),
        updatedAt: order.updatedAt.toISOString()
      })),
      recentUsers: recentUsers.map(user => ({
        ...user,
        createdAt: user.createdAt.toISOString()
      })),
      ordersByStatus: ordersByStatus.map(item => ({
        status: item.status,
        count: item._count.status
      })),
      productsByCategory: productsByCategory.map(item => ({
        category: item.category,
        count: item._count.category
      })),
      usersByRole: usersByRole.map(item => ({
        role: item.role,
        count: item._count.role
      })),
      recentStats: {
        orders: recentOrdersCount,
        users: recentUsersCount,
        revenue: recentRevenue._sum.total || 0
      }
    };

    return NextResponse.json({
      success: true,
      stats
    });

  } catch (error) {
    console.error('Erreur lors de la récupération des statistiques:', error);
    return NextResponse.json(
      { error: 'Erreur interne du serveur' },
      { status: 500 }
    );
  }
}
