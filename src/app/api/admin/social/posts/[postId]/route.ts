import { NextRequest, NextResponse } from 'next/server';
import { verifyToken, getClientIP } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

// DELETE - Supprimer un post (admin seulement)
export async function DELETE(
  request: NextRequest,
  { params }: { params: { postId: string } }
) {
  try {
    // Vérifier l'authentification admin
    const authorization = request.headers.get('authorization');
    const tokenFromHeader = authorization?.split(' ')[1];
    const tokenFromCookie = request.cookies.get('auth-token')?.value;
    
    const token = tokenFromHeader || tokenFromCookie;
    
    if (!token) {
      return NextResponse.json({ error: 'Non autorisé' }, { status: 401 });
    }

    const decoded = verifyToken(token, getClientIP(request));
    if (!decoded || decoded.role !== 'admin') {
      return NextResponse.json({ error: 'Accès admin requis' }, { status: 403 });
    }

    const { postId } = params;

    // Vérifier si le post existe
    const post = await prisma.post.findUnique({
      where: { id: postId }
    });

    if (!post) {
      return NextResponse.json({ error: 'Post non trouvé' }, { status: 404 });
    }

    // Supprimer le post (la suppression en cascade supprimera automatiquement les likes et commentaires)
    await prisma.post.delete({
      where: { id: postId }
    });

    return NextResponse.json({ 
      success: true, 
      message: 'Post supprimé avec succès' 
    });

  } catch (error) {
    console.error('Erreur lors de la suppression du post:', error);
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 });
  }
}

// PUT - Modifier un post (admin seulement)
export async function PUT(
  request: NextRequest,
  { params }: { params: { postId: string } }
) {
  try {
    // Vérifier l'authentification admin
    const authorization = request.headers.get('authorization');
    const tokenFromHeader = authorization?.split(' ')[1];
    const tokenFromCookie = request.cookies.get('auth-token')?.value;
    
    const token = tokenFromHeader || tokenFromCookie;
    
    if (!token) {
      return NextResponse.json({ error: 'Non autorisé' }, { status: 401 });
    }

    const decoded = verifyToken(token, getClientIP(request));
    if (!decoded || decoded.role !== 'admin') {
      return NextResponse.json({ error: 'Accès admin requis' }, { status: 403 });
    }

    const { postId } = params;
    const { content, imageUrl } = await request.json();

    // Vérifier si le post existe
    const existingPost = await prisma.post.findUnique({
      where: { id: postId }
    });

    if (!existingPost) {
      return NextResponse.json({ error: 'Post non trouvé' }, { status: 404 });
    }

    // Mettre à jour le post
    const updatedPost = await prisma.post.update({
      where: { id: postId },
      data: {
        content: content || existingPost.content,
        imageUrl: imageUrl !== undefined ? imageUrl : existingPost.imageUrl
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
      post: updatedPost,
      message: 'Post modifié avec succès' 
    });

  } catch (error) {
    console.error('Erreur lors de la modification du post:', error);
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 });
  }
}
