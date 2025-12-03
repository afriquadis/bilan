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
    const where: any = {};
    
    if (search) {
      where.content = { contains: search, mode: 'insensitive' };
    }

    // Calculer l'offset pour la pagination
    const offset = (page - 1) * limit;

    // Récupérer les posts avec les informations utilisateur et les interactions
    const [posts, totalCount] = await Promise.all([
      prisma.post.findMany({
        where,
      include: {
        user: {
          select: {
            id: true,
              name: true, 
              email: true, 
              profileImage: true,
              role: true,
            },
        },
        comments: {
          include: {
            user: {
              select: {
                id: true,
                  name: true, 
                  profileImage: true,
                },
              },
            },
            orderBy: { createdAt: 'desc' },
            take: 3, // Limiter à 3 commentaires récents
          },
          likes: {
            include: {
              user: {
                select: { 
                  id: true, 
                  name: true, 
                  profileImage: true,
                },
              },
            },
        },
        _count: {
          select: {
              comments: true,
            likes: true,
            },
          },
        },
        orderBy: { createdAt: 'desc' },
        skip: offset,
        take: limit,
      }),
      prisma.post.count({ where }),
    ]);

    // Calculer les informations de pagination
    const totalPages = Math.ceil(totalCount / limit);
    const hasNextPage = page < totalPages;
    const hasPrevPage = page > 1;

    // Formater les données pour inclure les informations d'interaction
    const formattedPosts = posts.map(post => ({
      ...post,
      isLikedByCurrentUser: post.likes.some(like => like.userId === decoded.userId),
      totalLikes: post._count.likes,
      totalComments: post._count.comments,
      recentComments: post.comments,
    }));

    return NextResponse.json({ 
      success: true, 
      data: {
        posts: formattedPosts,
        pagination: {
          currentPage: page,
          totalPages,
          totalCount,
          hasNextPage,
          hasPrevPage,
          limit,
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

    console.error('Erreur lors de la récupération des posts:', error);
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
    const { content, imageUrl } = await request.json();

    if (!content || content.trim().length === 0) {
      return NextResponse.json(
        { error: 'Le contenu du post est requis' },
        { status: 400 }
      );
    }

    if (content.length > 1000) {
      return NextResponse.json(
        { error: 'Le contenu du post ne peut pas dépasser 1000 caractères' },
        { status: 400 }
      );
    }

    // Vérifier que l'utilisateur existe et est actif
    const user = await prisma.user.findUnique({
      where: { id: decoded.userId },
      select: { id: true, isActive: true },
    });

    if (!user || !user.isActive) {
      return NextResponse.json(
        { error: 'Utilisateur non trouvé ou inactif' },
        { status: 404 }
      );
    }

    // Créer le post
    const post = await prisma.post.create({
      data: {
        userId: decoded.userId,
        content: content.trim(),
        imageUrl: imageUrl || null,
      },
      include: {
        user: {
          select: {
            id: true,
            name: true, 
            email: true, 
            profileImage: true,
            role: true,
          },
        },
        _count: {
          select: {
            comments: true,
            likes: true,
          },
        },
      },
    });

    // Log de la création
    await prisma.systemLog.create({
      data: {
        level: 'info',
        message: 'Nouveau post créé',
        context: { postId: post.id, contentLength: content.length },
        userId: decoded.userId,
      },
    });

    return NextResponse.json({ 
      success: true, 
      data: {
        ...post,
        isLikedByCurrentUser: false,
        totalLikes: 0,
        totalComments: 0,
        recentComments: [],
      },
      message: 'Post créé avec succès',
    });

  } catch (error) {
    if (error instanceof jwt.JsonWebTokenError) {
      return NextResponse.json(
        { error: 'Token invalide' },
        { status: 401 }
      );
    }

    console.error('Erreur lors de la création du post:', error);
    return NextResponse.json(
      { error: 'Erreur interne du serveur' },
      { status: 500 }
    );
  }
}