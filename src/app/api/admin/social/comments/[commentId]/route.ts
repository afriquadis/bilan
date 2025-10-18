import { NextRequest, NextResponse } from 'next/server';
import { verifyToken, getClientIP } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

// DELETE - Supprimer un commentaire (admin seulement)
export async function DELETE(
  request: NextRequest,
  { params }: { params: { commentId: string } }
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

    const { commentId } = params;

    // Vérifier si le commentaire existe
    const comment = await prisma.comment.findUnique({
      where: { id: commentId }
    });

    if (!comment) {
      return NextResponse.json({ error: 'Commentaire non trouvé' }, { status: 404 });
    }

    // Supprimer le commentaire
    await prisma.comment.delete({
      where: { id: commentId }
    });

    return NextResponse.json({ 
      success: true, 
      message: 'Commentaire supprimé avec succès' 
    });

  } catch (error) {
    console.error('Erreur lors de la suppression du commentaire:', error);
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 });
  }
}

// PUT - Modifier un commentaire (admin seulement)
export async function PUT(
  request: NextRequest,
  { params }: { params: { commentId: string } }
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

    const { commentId } = params;
    const { content } = await request.json();

    // Vérifier si le commentaire existe
    const existingComment = await prisma.comment.findUnique({
      where: { id: commentId }
    });

    if (!existingComment) {
      return NextResponse.json({ error: 'Commentaire non trouvé' }, { status: 404 });
    }

    // Mettre à jour le commentaire
    const updatedComment = await prisma.comment.update({
      where: { id: commentId },
      data: {
        content: content || existingComment.content
      },
      include: {
        user: {
          select: {
            id: true,
            name: true
          }
        }
      }
    });

    return NextResponse.json({ 
      success: true, 
      comment: updatedComment,
      message: 'Commentaire modifié avec succès' 
    });

  } catch (error) {
    console.error('Erreur lors de la modification du commentaire:', error);
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 });
  }
}
