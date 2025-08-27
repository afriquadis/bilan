import { NextRequest, NextResponse } from 'next/server';
import { verifyToken } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

// POST - Like/Unlike un post
export async function POST(
  request: NextRequest,
  { params }: { params: { postId: string } }
) {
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

    const { postId } = params;

    // Vérifier si le post existe
    const post = await prisma.post.findUnique({
      where: { id: postId }
    });

    if (!post) {
      return NextResponse.json({ error: 'Post non trouvé' }, { status: 404 });
    }

    // Vérifier si l'utilisateur a déjà liké ce post
    const existingLike = await prisma.like.findUnique({
      where: {
        postId_userId: {
          postId,
          userId: decoded.userId
        }
      }
    });

    if (existingLike) {
      // Supprimer le like (unlike)
      await prisma.like.delete({
        where: {
          id: existingLike.id
        }
      });

      return NextResponse.json({ 
        success: true, 
        liked: false,
        message: 'Like supprimé'
      });
    } else {
      // Ajouter le like
      await prisma.like.create({
        data: {
          postId,
          userId: decoded.userId
        }
      });

      return NextResponse.json({ 
        success: true, 
        liked: true,
        message: 'Post liké'
      });
    }

  } catch (error) {
    console.error('Erreur lors du like:', error);
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 });
  }
}
