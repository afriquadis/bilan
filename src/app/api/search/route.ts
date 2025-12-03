import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

// Vérifier l'authentification
async function verifyAuth(request: NextRequest) {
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

    return user;
  } catch (error) {
    return null;
  }
}

// Fonction de recherche dans les diagnostics
async function searchDiagnostics(query: string, userId?: string) {
  const whereClause: any = {
    OR: [
      { notes: { contains: query } },
      { diagnosticSessionId: { contains: query } }
    ]
  };

  if (userId) {
    whereClause.userId = userId;
  }

  const diagnostics = await prisma.bilan.findMany({
    where: whereClause,
    include: {
      user: {
        select: { name: true, email: true }
      }
    },
    take: 10,
    orderBy: { createdAt: 'desc' }
  });

  return diagnostics.map(diagnostic => ({
    id: diagnostic.id,
    type: 'diagnostic',
    title: `Diagnostic - ${diagnostic.user.name || diagnostic.user.email}`,
    description: diagnostic.notes || 'Diagnostic médical',
    metadata: {
      userId: diagnostic.userId,
      completed: diagnostic.completed,
      pathologyId: diagnostic.pathologyId
    },
    timestamp: diagnostic.createdAt.toISOString(),
    relevance: 0.8
  }));
}

// Fonction de recherche dans les utilisateurs
async function searchUsers(query: string, userRole?: string) {
  const whereClause: any = {
    OR: [
      { name: { contains: query } },
      { email: { contains: query } },
      { phone: { contains: query } }
    ]
  };

  // Les utilisateurs normaux ne peuvent pas rechercher d'autres utilisateurs
  if (userRole !== 'ADMIN') {
    return [];
  }

  const users = await prisma.user.findMany({
    where: whereClause,
    select: {
      id: true,
      name: true,
      email: true,
      phone: true,
      role: true,
      createdAt: true,
      lastLogin: true
    },
    take: 10,
    orderBy: { createdAt: 'desc' }
  });

  return users.map(user => ({
    id: user.id,
    type: 'user',
    title: user.name || user.email,
    description: `Utilisateur ${user.role.toLowerCase()} - ${user.email}`,
    metadata: {
      role: user.role,
      phone: user.phone,
      lastLogin: user.lastLogin
    },
    timestamp: user.createdAt.toISOString(),
    relevance: 0.9
  }));
}

// Fonction de recherche dans les produits
async function searchProducts(query: string) {
  const products = await prisma.product.findMany({
    where: {
      AND: [
        { isActive: true },
        {
          OR: [
            { name: { contains: query } },
            { description: { contains: query } },
            { category: { contains: query } }
          ]
        }
      ]
    },
    take: 10,
    orderBy: { name: 'asc' }
  });

  return products.map(product => ({
    id: product.id,
    type: 'product',
    title: product.name,
    description: product.description,
    metadata: {
      price: product.price,
      category: product.category,
      stock: product.stock,
      imageUrl: product.imageUrl
    },
    relevance: 0.85
  }));
}

// Fonction de recherche dans les commandes
async function searchOrders(query: string, userId?: string) {
  const whereClause: any = {
    OR: [
      { id: { contains: query, mode: 'insensitive' } },
      { trackingCode: { contains: query, mode: 'insensitive' } },
      { status: { contains: query, mode: 'insensitive' } }
    ]
  };

  if (userId) {
    whereClause.userId = userId;
  }

  const orders = await prisma.order.findMany({
    where: whereClause,
    include: {
      user: {
        select: { name: true, email: true }
      },
      items: {
        include: {
          product: {
            select: { name: true }
          }
        }
      }
    },
    take: 10,
    orderBy: { createdAt: 'desc' }
  });

  return orders.map(order => ({
    id: order.id,
    type: 'order',
    title: `Commande ${order.id}`,
    description: `Commande de ${order.total?.toLocaleString()} FCFA - ${order.status}`,
    metadata: {
      userId: order.userId,
      total: order.total,
      status: order.status,
      trackingCode: order.trackingCode,
      itemsCount: order.items.length
    },
    timestamp: order.createdAt.toISOString(),
    relevance: 0.75
  }));
}

// Fonction de recherche dans les pathologies
async function searchPathologies(query: string) {
  const pathologies = await prisma.pathology.findMany({
    where: {
      AND: [
        { isActive: true },
        {
          OR: [
            { name: { contains: query } },
            { description: { contains: query } },
            { category: { contains: query } }
          ]
        }
      ]
    },
    take: 10,
    orderBy: { name: 'asc' }
  });

  return pathologies.map(pathology => ({
    id: pathology.id,
    type: 'pathology',
    title: pathology.name,
    description: pathology.description || 'Pathologie médicale',
    metadata: {
      category: pathology.category,
      severity: pathology.severity,
      symptoms: pathology.symptoms,
      advice: pathology.advice
    },
    relevance: 0.8
  }));
}

// Endpoint principal de recherche
export async function GET(request: NextRequest) {
  try {
    const user = await verifyAuth(request);
    if (!user) {
      return NextResponse.json(
        { error: 'Authentification requise' },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(request.url);
    const query = searchParams.get('q');
    const type = searchParams.get('type') || 'all';
    const dateRange = searchParams.get('dateRange') || 'all';
    const category = searchParams.get('category') || 'all';

    if (!query || query.trim().length < 2) {
      return NextResponse.json({
        success: true,
        results: [],
        message: 'Requête de recherche trop courte'
      });
    }

    const searchQuery = query.trim();
    const results = [];

    // Recherche selon le type
    if (type === 'all' || type === 'diagnostic') {
      const diagnostics = await searchDiagnostics(searchQuery, user.id);
      results.push(...diagnostics);
    }

    if (type === 'all' || type === 'user') {
      const users = await searchUsers(searchQuery, user.role);
      results.push(...users);
    }

    if (type === 'all' || type === 'product') {
      const products = await searchProducts(searchQuery);
      results.push(...products);
    }

    if (type === 'all' || type === 'order') {
      const orders = await searchOrders(searchQuery, user.id);
      results.push(...orders);
    }

    if (type === 'all' || type === 'pathology') {
      const pathologies = await searchPathologies(searchQuery);
      results.push(...pathologies);
    }

    // Trier par pertinence
    results.sort((a, b) => b.relevance - a.relevance);

    // Appliquer les filtres de date si nécessaire
    let filteredResults = results;
    if (dateRange !== 'all') {
      const now = new Date();
    let startDate: Date;

      switch (dateRange) {
        case 'today':
          startDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
          break;
        case 'week':
          startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
          break;
        case 'month':
          startDate = new Date(now.getFullYear(), now.getMonth(), 1);
          break;
        case 'year':
          startDate = new Date(now.getFullYear(), 0, 1);
          break;
        default:
          startDate = new Date(0);
      }

      filteredResults = results.filter((result: any) => {
        if (!result.timestamp) return true;
        return new Date(result.timestamp) >= startDate;
      });
    }

    return NextResponse.json({
      success: true,
      results: filteredResults.slice(0, 50), // Limiter à 50 résultats
      total: filteredResults.length,
      query: searchQuery,
      filters: { type, dateRange, category }
    });

  } catch (error) {
    console.error('Erreur lors de la recherche:', error);
    return NextResponse.json(
      { error: 'Erreur interne du serveur' },
      { status: 500 }
    );
  }
}
