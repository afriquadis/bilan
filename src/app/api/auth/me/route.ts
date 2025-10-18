import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    // Vérification simple du token depuis les cookies
    const token = request.cookies.get('auth-token')?.value;
    const adminCookie = request.cookies.get('admin_auth')?.value;
    
    if (!token) {
      return NextResponse.json(
        { error: 'Non authentifié' },
        { status: 401 }
      );
    }

    // Pour l'instant, retourner un utilisateur de test
    // En production, vous devriez vérifier le token JWT et le rôle en base
    const user = {
      id: 'test-user-123',
      name: 'Utilisateur Test',
      email: 'test@afriquadis.com',
      phone: '+33 1 23 45 67 89',
      profileImage: null,
      isAdmin: adminCookie === '1',
      createdAt: new Date(),
      lastLogin: new Date()
    };

    return NextResponse.json({
      success: true,
      user
    });
  } catch (error) {
    console.error('Erreur lors de la récupération de l\'utilisateur:', error);
    return NextResponse.json(
      { error: 'Erreur interne du serveur' },
      { status: 500 }
    );
  }
}
