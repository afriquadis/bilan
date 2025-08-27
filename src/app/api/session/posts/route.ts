import { NextRequest, NextResponse } from 'next/server';
import { verifyToken } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

// GET - Récupérer tous les posts
export async function GET(request: NextRequest) {
  try {
    // Vérifier l'authentification
    const authorization = request.headers.get('authorization');
    const tokenFromHeader = authorization?.split(' ')[1];
    const tokenFromCookie = request.cookies.get('auth-token')?.value;
    
    const token = tokenFromHeader || tokenFromCookie;
    
    if (!token) {
      return NextResponse.json({ error: 'Non autorisé' }, { status: 401 });
    }

    const decoded = verifyToken(token);
    if (!decoded) {
      return NextResponse.json({ error: 'Token invalide' }, { status: 401 });
    }

    // Récupérer les posts avec les relations
    const posts = await prisma.post.findMany({
      include: {
        user: {
          select: {
            id: true,
            name: true
          }
        },
        likes: {
          select: {
            id: true,
            userId: true
          }
        },
        comments: {
          include: {
            user: {
              select: {
                id: true,
                name: true
              }
            }
          },
          orderBy: {
            createdAt: 'desc'
          }
        },
        _count: {
          select: {
            likes: true,
            comments: true
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      }
    });

    return NextResponse.json({ 
      success: true, 
      posts 
    });

  } catch (error) {
    console.error('Erreur lors de la récupération des posts:', error);
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 });
  }
}

// POST - Créer un nouveau post
export async function POST(request: NextRequest) {
  try {
    // Vérifier l'authentification
    const authorization = request.headers.get('authorization');
    const tokenFromHeader = authorization?.split(' ')[1];
    const tokenFromCookie = request.cookies.get('auth-token')?.value;
    
    const token = tokenFromHeader || tokenFromCookie;
    
    if (!token) {
      return NextResponse.json({ error: 'Non autorisé' }, { status: 401 });
    }

    const decoded = verifyToken(token);
    if (!decoded) {
      return NextResponse.json({ error: 'Token invalide' }, { status: 401 });
    }

    // Récupérer les données du formulaire
    const formData = await request.formData();
    const content = formData.get('content') as string;
    const imageFile = formData.get('image') as File;

    if (!content || !content.trim()) {
      return NextResponse.json({ error: 'Le contenu est requis' }, { status: 400 });
    }

    // Traitement de l'image (optionnel)
    let imageUrl = null;
    if (imageFile && imageFile.size > 0) {
      // Pour l'instant, on stocke juste le nom du fichier
      // Dans un vrai projet, vous voudriez uploader vers un service comme AWS S3
      imageUrl = `/uploads/${Date.now()}-${imageFile.name}`;
    }

    // Créer le post
    const post = await prisma.post.create({
      data: {
        content: content.trim(),
        imageUrl,
        userId: decoded.userId
      },
      include: {
        user: {
          select: {
            id: true,
            name: true
          }
        },
        likes: {
          select: {
            id: true,
            userId: true
          }
        },
        comments: {
          include: {
            user: {
              select: {
                id: true,
                name: true
              }
            }
          }
        },
        _count: {
          select: {
            likes: true,
            comments: true
          }
        }
      }
    });

    return NextResponse.json({ 
      success: true, 
      post,
      message: 'Post créé avec succès'
    });

  } catch (error) {
    console.error('Erreur lors de la création du post:', error);
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 });
  }
}
