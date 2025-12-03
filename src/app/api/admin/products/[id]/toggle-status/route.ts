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

// PATCH /api/admin/products/[id]/toggle-status - Basculer le statut actif/inactif
export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const admin = await verifyAdminAuth(request);
    if (!admin) {
      return NextResponse.json(
        { error: 'Accès refusé. Administrateur requis.' },
        { status: 403 }
      );
    }

    // Vérifier si le produit existe
    const existingProduct = await prisma.product.findUnique({
      where: { id: params.id },
      select: { id: true, name: true, isActive: true }
    });

    if (!existingProduct) {
      return NextResponse.json(
        { error: 'Produit non trouvé' },
        { status: 404 }
      );
    }

    // Basculer le statut
    const updatedProduct = await prisma.product.update({
      where: { id: params.id },
      data: { isActive: !existingProduct.isActive },
      select: {
        id: true,
        name: true,
        isActive: true
      }
    });

    return NextResponse.json({
      success: true,
      product: updatedProduct,
      message: `Produit ${updatedProduct.isActive ? 'activé' : 'désactivé'} avec succès`
    });

  } catch (error) {
    console.error('Erreur lors du changement de statut:', error);
    return NextResponse.json(
      { error: 'Erreur interne du serveur' },
      { status: 500 }
    );
  }
}
