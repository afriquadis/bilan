import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth';

// Stockage temporaire des bilans (en production, utilisez une base de données)
let bilans: any[] = [];

export async function GET(request: NextRequest) {
  try {
    const user = await getCurrentUser(request);
    
    if (!user) {
      return NextResponse.json({ error: 'Non autorisé' }, { status: 401 });
    }

    // Filtrer les bilans de l'utilisateur connecté
    const userBilans = bilans.filter(bilan => bilan.userId === user.id);
    
    return NextResponse.json({ bilans: userBilans });
  } catch (error) {
    console.error('Erreur lors de la récupération des bilans:', error);
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUser(request);
    
    if (!user) {
      return NextResponse.json({ error: 'Non autorisé' }, { status: 401 });
    }

    const body = await request.json();
    
    const newBilan = {
      id: Date.now().toString(),
      userId: user.id,
      patientInfo: body.patientInfo,
      selectedSymptoms: body.selectedSymptoms,
      results: body.results,
      timestamp: new Date(),
    };

    bilans.push(newBilan);
    
    return NextResponse.json({ 
      message: 'Bilan sauvegardé avec succès',
      bilan: newBilan 
    });
  } catch (error) {
    console.error('Erreur lors de la sauvegarde du bilan:', error);
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 });
  }
}
