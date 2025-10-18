import { NextRequest, NextResponse } from 'next/server';
import { verifyToken, getClientIP } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

// GET - Récupérer tous les produits (admin)
export async function GET(request: NextRequest) {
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

    const products = await prisma.product.findMany({
      orderBy: {
        createdAt: 'desc'
      }
    });

    return NextResponse.json({ 
      success: true, 
      products 
    });

  } catch (error) {
    console.error('Erreur lors de la récupération des produits:', error);
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 });
  }
}

// POST - Créer un nouveau produit
export async function POST(request: NextRequest) {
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

    const contentType = request.headers.get('content-type');
    
    if (contentType?.includes('application/json')) {
      // Import de produits AFRIQUADIS via JSON
      const productData = await request.json();
      
      if (!productData.name || !productData.description || productData.price === undefined || !productData.category || productData.stock === undefined) {
        return NextResponse.json({ error: 'Tous les champs sont requis' }, { status: 400 });
      }

      const product = await prisma.product.create({
        data: {
          name: productData.name.trim(),
          description: productData.description.trim(),
          price: productData.price,
          category: productData.category.trim(),
          stock: productData.stock,
          imageUrl: productData.imageUrl || null
        }
      });

      return NextResponse.json({ 
        success: true, 
        product,
        message: 'Produit AFRIQUADIS créé avec succès'
      });
    } else {
      // Création normale via FormData
    const formData = await request.formData();
    const name = formData.get('name') as string;
    const description = formData.get('description') as string;
    const price = parseFloat(formData.get('price') as string);
    const category = formData.get('category') as string;
    const stock = parseInt(formData.get('stock') as string);
    const imageFile = formData.get('image') as File;

    if (!name || !description || !price || !category || stock === undefined) {
      return NextResponse.json({ error: 'Tous les champs sont requis' }, { status: 400 });
    }

    // Traitement de l'image (optionnel)
    let imageUrl = null;
    if (imageFile && imageFile.size > 0) {
      // Pour l'instant, on stocke juste le nom du fichier
      // Dans un vrai projet, vous voudriez uploader vers un service comme AWS S3
      imageUrl = `/uploads/products/${Date.now()}-${imageFile.name}`;
    }

    const product = await prisma.product.create({
      data: {
        name: name.trim(),
        description: description.trim(),
        price,
        category: category.trim(),
        stock,
        imageUrl
      }
    });

    return NextResponse.json({ 
      success: true, 
      product,
      message: 'Produit créé avec succès'
    });
    }

  } catch (error) {
    console.error('Erreur lors de la création du produit:', error);
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 });
  }
}

// PUT - Modifier un produit
export async function PUT(request: NextRequest) {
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

    const formData = await request.formData();
    const id = formData.get('id') as string;
    const name = formData.get('name') as string;
    const description = formData.get('description') as string;
    const price = parseFloat(formData.get('price') as string);
    const category = formData.get('category') as string;
    const stock = parseInt(formData.get('stock') as string);
    const isActive = formData.get('isActive') === 'true';
    const imageFile = formData.get('image') as File;

    if (!id || !name || !description || !price || !category || stock === undefined) {
      return NextResponse.json({ error: 'Tous les champs sont requis' }, { status: 400 });
    }

    // Vérifier si le produit existe
    const existingProduct = await prisma.product.findUnique({
      where: { id }
    });

    if (!existingProduct) {
      return NextResponse.json({ error: 'Produit non trouvé' }, { status: 404 });
    }

    // Traitement de l'image (optionnel)
    let imageUrl = existingProduct.imageUrl;
    if (imageFile && imageFile.size > 0) {
      imageUrl = `/uploads/products/${Date.now()}-${imageFile.name}`;
    }

    const product = await prisma.product.update({
      where: { id },
      data: {
        name: name.trim(),
        description: description.trim(),
        price,
        category: category.trim(),
        stock,
        isActive,
        imageUrl
      }
    });

    return NextResponse.json({ 
      success: true, 
      product,
      message: 'Produit modifié avec succès'
    });

  } catch (error) {
    console.error('Erreur lors de la modification du produit:', error);
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 });
  }
}

// DELETE - Supprimer un produit
export async function DELETE(request: NextRequest) {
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

    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'ID du produit requis' }, { status: 400 });
    }

    // Vérifier si le produit existe
    const existingProduct = await prisma.product.findUnique({
      where: { id }
    });

    if (!existingProduct) {
      return NextResponse.json({ error: 'Produit non trouvé' }, { status: 404 });
    }

    // Supprimer le produit
    await prisma.product.delete({
      where: { id }
    });

    return NextResponse.json({ 
      success: true,
      message: 'Produit supprimé avec succès'
    });

  } catch (error) {
    console.error('Erreur lors de la suppression du produit:', error);
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 });
  }
}
