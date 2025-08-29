import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth';

// Stockage temporaire des bilans (en production, utilisez une base de données)
let bilans: any[] = [];

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const user = await getCurrentUser(request);
    
    if (!user) {
      return NextResponse.json({ error: 'Non autorisé' }, { status: 401 });
    }

    const bilanId = params.id;
    
    // Vérifier que le bilan appartient à l'utilisateur
    const bilanIndex = bilans.findIndex(bilan => 
      bilan.id === bilanId && bilan.userId === user.id
    );
    
    if (bilanIndex === -1) {
      return NextResponse.json({ error: 'Bilan non trouvé' }, { status: 404 });
    }

    // Supprimer le bilan
    bilans.splice(bilanIndex, 1);
    
    return NextResponse.json({ message: 'Bilan supprimé avec succès' });
  } catch (error) {
    console.error('Erreur lors de la suppression du bilan:', error);
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 });
  }
}
