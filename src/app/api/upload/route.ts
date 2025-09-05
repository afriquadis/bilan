import { NextRequest, NextResponse } from 'next/server';
import { verifyToken, getClientIP } from '@/lib/auth';

export async function POST(request: NextRequest) {
  try {
    console.log('🚀 Début de l\'upload d\'image...');

    // Vérifier l'authentification
    const authorization = request.headers.get('authorization');
    const tokenFromHeader = authorization?.split(' ')[1];
    const tokenFromCookie = request.cookies.get('auth-token')?.value;
    
    const token = tokenFromHeader || tokenFromCookie;
    
    if (!token) {
      console.log('❌ Aucun token trouvé');
      return NextResponse.json({ error: 'Non autorisé - Token manquant' }, { status: 401 });
    }

    console.log('🔍 Vérification du token...');
    const decoded = verifyToken(token, getClientIP(request));
    if (!decoded) {
      console.log('❌ Token invalide');
      return NextResponse.json({ error: 'Token invalide' }, { status: 401 });
    }

    console.log('✅ Token valide pour:', decoded.email);

    const data = await request.formData();
    const file: File | null = data.get('file') as unknown as File;

    if (!file) {
      console.log('❌ Aucun fichier fourni');
      return NextResponse.json({ error: 'Aucun fichier fourni' }, { status: 400 });
    }

    console.log('📁 Fichier reçu:', file.name, 'Taille:', file.size, 'Type:', file.type);

    // Vérifier le type de fichier
    if (!file.type.startsWith('image/')) {
      console.log('❌ Type de fichier non autorisé:', file.type);
      return NextResponse.json({ error: 'Seules les images sont autorisées' }, { status: 400 });
    }

    // Vérifier la taille (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      console.log('❌ Fichier trop volumineux:', file.size);
      return NextResponse.json({ error: 'Fichier trop volumineux (max 5MB)' }, { status: 400 });
    }

    console.log('🔄 Conversion de l\'image en base64...');

    // Convertir l'image en base64 pour le stockage temporaire
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const base64 = buffer.toString('base64');
    const dataUrl = `data:${file.type};base64,${base64}`;

    // Générer un nom de fichier unique
    const timestamp = Date.now();
    const extension = file.name.split('.').pop();
    const filename = `${timestamp}-${file.name}`;

    // Pour Vercel, on retourne l'image en base64 temporairement
    // En production, il faudrait utiliser un service comme Cloudinary, AWS S3, etc.
    const imageUrl = dataUrl;

    console.log('✅ Upload réussi:', filename, 'Taille:', file.size, 'bytes');

    return NextResponse.json({ 
      success: true, 
      imageUrl,
      filename,
      message: 'Image uploadée avec succès (stockage temporaire)',
      size: file.size,
      type: file.type
    });

  } catch (error) {
    console.error('💥 Erreur lors de l\'upload:', error);
    
    // Retourner une erreur plus détaillée
    const errorMessage = error instanceof Error ? error.message : 'Erreur inconnue';
    const errorStack = error instanceof Error ? error.stack : undefined;
    
    console.error('📋 Détails de l\'erreur:', {
      message: errorMessage,
      stack: errorStack,
      timestamp: new Date().toISOString()
    });

    return NextResponse.json({ 
      error: 'Erreur lors de l\'upload de l\'image',
      details: errorMessage,
      timestamp: new Date().toISOString()
    }, { status: 500 });
  }
}
