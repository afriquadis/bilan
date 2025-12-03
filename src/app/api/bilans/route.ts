import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

export async function GET(request: NextRequest) {
  try {
    // Vérifier l'authentification
    const token = request.cookies.get('auth-token')?.value || 
                  request.headers.get('authorization')?.replace('Bearer ', '');

    if (!token) {
      return NextResponse.json(
        { error: 'Token d\'authentification requis' },
        { status: 401 }
      );
    }

    const decoded = jwt.verify(token, JWT_SECRET) as any;
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');
    const search = searchParams.get('search');

    // Construire les filtres
    const where: any = { userId: decoded.userId };
    
    if (search) {
      where.OR = [
        { notes: { contains: search, mode: 'insensitive' } },
        { diagnosticSessionId: { contains: search, mode: 'insensitive' } },
      ];
    }

    // Calculer l'offset pour la pagination
    const offset = (page - 1) * limit;

    // Récupérer les bilans
    const [bilans, totalCount] = await Promise.all([
      prisma.bilan.findMany({
        where,
        include: {
          user: {
            select: { name: true, email: true },
          },
        },
        orderBy: { createdAt: 'desc' },
        skip: offset,
        take: limit,
      }),
      prisma.bilan.count({ where }),
    ]);

    // Calculer les informations de pagination
    const totalPages = Math.ceil(totalCount / limit);
    const hasNextPage = page < totalPages;
    const hasPrevPage = page > 1;

    // Récupérer les statistiques
    const stats = await prisma.bilan.aggregate({
      where: { userId: decoded.userId },
      _count: { id: true },
    });

    const recentBilans = await prisma.bilan.count({
      where: {
        userId: decoded.userId,
        createdAt: {
          gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), // 30 derniers jours
        },
      },
    });

    return NextResponse.json({
      success: true,
      data: {
        bilans,
        pagination: {
          currentPage: page,
          totalPages,
          totalCount,
          hasNextPage,
          hasPrevPage,
          limit,
        },
        stats: {
          total: stats._count.id,
          recent: recentBilans,
        },
      },
    });

  } catch (error) {
    if (error instanceof jwt.JsonWebTokenError) {
      return NextResponse.json(
        { error: 'Token invalide' },
        { status: 401 }
      );
    }

    console.error('Erreur lors de la récupération des bilans:', error);
    return NextResponse.json(
      { error: 'Erreur interne du serveur' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    // Vérifier l'authentification
    const token = request.cookies.get('auth-token')?.value || 
                  request.headers.get('authorization')?.replace('Bearer ', '');

    if (!token) {
      return NextResponse.json(
        { error: 'Token d\'authentification requis' },
        { status: 401 }
      );
    }

    const decoded = jwt.verify(token, JWT_SECRET) as any;
    const { diagnosticSessionId, pathologyId, notes, followUpDate } = await request.json();

    if (!diagnosticSessionId || !pathologyId) {
      return NextResponse.json(
        { error: 'ID de session de diagnostic et ID de pathologie requis' },
        { status: 400 }
      );
    }

    // Vérifier que la pathologie existe
    const pathology = await prisma.pathology.findUnique({
      where: { id: pathologyId },
    });

    if (!pathology) {
      return NextResponse.json(
        { error: 'Pathologie non trouvée' },
        { status: 404 }
      );
    }

    // Créer le bilan
    const bilan = await prisma.bilan.create({
      data: {
        userId: decoded.userId,
        diagnosticSessionId,
        pathologyId,
        notes: notes || null,
        followUpDate: followUpDate ? new Date(followUpDate) : null,
        completed: true,
      },
      include: {
        user: {
          select: { name: true, email: true },
        },
      },
    });

    // Log de la création
    await prisma.systemLog.create({
      data: {
        level: 'info',
        message: 'Nouveau bilan créé',
        context: { bilanId: bilan.id, pathologyId },
        userId: decoded.userId,
      },
    });
    
    return NextResponse.json({ 
      success: true,
      data: bilan,
      message: 'Bilan créé avec succès',
    });

  } catch (error) {
    if (error instanceof jwt.JsonWebTokenError) {
      return NextResponse.json(
        { error: 'Token invalide' },
        { status: 401 }
      );
    }

    console.error('Erreur lors de la création du bilan:', error);
    return NextResponse.json(
      { error: 'Erreur interne du serveur' },
      { status: 500 }
    );
  }
}