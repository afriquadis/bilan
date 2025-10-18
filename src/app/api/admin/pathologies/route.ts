import { NextRequest, NextResponse } from 'next/server';
import { verifyToken, getClientIP } from '@/lib/auth';

// GET - Récupérer toutes les pathologies
export async function GET(request: NextRequest) {
  try {
    // Vérifier l'authentification admin (support cookies et headers)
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

    // Récupérer les pathologies depuis la base de données JSON
    const fs = require('fs');
    const path = require('path');
    
    const pathologiesPath = path.join(process.cwd(), 'src/data/pathologies-enrichies.json');
    const pathologiesData = JSON.parse(fs.readFileSync(pathologiesPath, 'utf8'));
    
    // Adapter les données pour correspondre à l'interface attendue
    const adaptedPathologies = pathologiesData.pathologies?.map((pathology: any) => ({
      id: pathology.id,
      nom: pathology.name,
      description: pathology.advice?.alimentation || 'Description non disponible',
      symptomes: pathology.symptoms || [],
      traitement: pathology.advice ? Object.values(pathology.advice).join('; ') : '',
      gravite: pathology.severity === 'elevee' ? 'élevée' : 
               pathology.severity === 'moyenne' ? 'modérée' : 'faible',
      categorie: pathology.category || 'générale',
      dateCreation: new Date().toISOString(),
      dateModification: new Date().toISOString()
    })) || [];
    
    return NextResponse.json({ 
      success: true, 
      pathologies: adaptedPathologies,
      total: adaptedPathologies.length
    });

  } catch (error) {
    console.error('Erreur lors de la récupération des pathologies:', error);
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 });
  }
}

// POST - Ajouter une nouvelle pathologie
export async function POST(request: NextRequest) {
  try {
    // Vérifier l'authentification admin (support cookies et headers)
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

    const body = await request.json();
    const { nom, description, symptomes, traitement, gravite, categorie } = body;

    // Validation des données
    if (!nom || !description || !symptomes || !Array.isArray(symptomes)) {
      return NextResponse.json({ error: 'Données manquantes' }, { status: 400 });
    }

    // Lire le fichier des pathologies
    const fs = require('fs');
    const path = require('path');
    
    const pathologiesPath = path.join(process.cwd(), 'src/data/pathologies-enrichies.json');
    const pathologiesData = JSON.parse(fs.readFileSync(pathologiesPath, 'utf8'));

    // Créer la nouvelle pathologie
    const nouvellePathologie = {
      id: `path_${Date.now()}`,
      nom: nom.trim(),
      description: description.trim(),
      symptomes: symptomes.map((s: string) => s.trim()),
      traitement: traitement?.trim() || '',
      gravite: gravite || 'modérée',
      categorie: categorie || 'générale',
      dateCreation: new Date().toISOString(),
      dateModification: new Date().toISOString()
    };

    // Ajouter à la liste
    pathologiesData.pathologies = pathologiesData.pathologies || [];
    pathologiesData.pathologies.push(nouvellePathologie);

    // Sauvegarder le fichier
    fs.writeFileSync(pathologiesPath, JSON.stringify(pathologiesData, null, 2));

    return NextResponse.json({ 
      success: true, 
      pathologie: nouvellePathologie,
      message: 'Pathologie ajoutée avec succès'
    });

  } catch (error) {
    console.error('Erreur lors de l\'ajout de la pathologie:', error);
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 });
  }
}

// PUT - Modifier une pathologie existante
export async function PUT(request: NextRequest) {
  try {
    // Vérifier l'authentification admin (support cookies et headers)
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

    const body = await request.json();
    const { id, nom, description, symptomes, traitement, gravite, categorie } = body;

    if (!id) {
      return NextResponse.json({ error: 'ID de pathologie requis' }, { status: 400 });
    }

    // Lire le fichier des pathologies
    const fs = require('fs');
    const path = require('path');
    
    const pathologiesPath = path.join(process.cwd(), 'src/data/pathologies-enrichies.json');
    const pathologiesData = JSON.parse(fs.readFileSync(pathologiesPath, 'utf8'));

    // Trouver la pathologie à modifier
    const pathologieIndex = pathologiesData.pathologies?.findIndex((p: any) => p.id === id);
    if (pathologieIndex === -1) {
      return NextResponse.json({ error: 'Pathologie non trouvée' }, { status: 404 });
    }

    // Mettre à jour la pathologie
    pathologiesData.pathologies[pathologieIndex] = {
      ...pathologiesData.pathologies[pathologieIndex],
      nom: nom?.trim() || pathologiesData.pathologies[pathologieIndex].nom,
      description: description?.trim() || pathologiesData.pathologies[pathologieIndex].description,
      symptomes: symptomes || pathologiesData.pathologies[pathologieIndex].symptomes,
      traitement: traitement?.trim() || pathologiesData.pathologies[pathologieIndex].traitement,
      gravite: gravite || pathologiesData.pathologies[pathologieIndex].gravite,
      categorie: categorie || pathologiesData.pathologies[pathologieIndex].categorie,
      dateModification: new Date().toISOString()
    };

    // Sauvegarder le fichier
    fs.writeFileSync(pathologiesPath, JSON.stringify(pathologiesData, null, 2));

    return NextResponse.json({ 
      success: true, 
      pathologie: pathologiesData.pathologies[pathologieIndex],
      message: 'Pathologie modifiée avec succès'
    });

  } catch (error) {
    console.error('Erreur lors de la modification de la pathologie:', error);
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 });
  }
}

// DELETE - Supprimer une pathologie
export async function DELETE(request: NextRequest) {
  try {
    // Vérifier l'authentification admin (support cookies et headers)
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
      return NextResponse.json({ error: 'ID de pathologie requis' }, { status: 400 });
    }

    // Lire le fichier des pathologies
    const fs = require('fs');
    const path = require('path');
    
    const pathologiesPath = path.join(process.cwd(), 'src/data/pathologies-enrichies.json');
    const pathologiesData = JSON.parse(fs.readFileSync(pathologiesPath, 'utf8'));

    // Trouver la pathologie à supprimer
    const pathologieIndex = pathologiesData.pathologies?.findIndex((p: any) => p.id === id);
    if (pathologieIndex === -1) {
      return NextResponse.json({ error: 'Pathologie non trouvée' }, { status: 404 });
    }

    // Supprimer la pathologie
    const pathologieSupprimee = pathologiesData.pathologies[pathologieIndex];
    pathologiesData.pathologies.splice(pathologieIndex, 1);

    // Sauvegarder le fichier
    fs.writeFileSync(pathologiesPath, JSON.stringify(pathologiesData, null, 2));

    return NextResponse.json({ 
      success: true, 
      message: 'Pathologie supprimée avec succès',
      pathologie: pathologieSupprimee
    });

  } catch (error) {
    console.error('Erreur lors de la suppression de la pathologie:', error);
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 });
  }
}
