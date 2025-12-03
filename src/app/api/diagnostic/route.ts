import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

// Algorithme de diagnostic IA simplifié
function calculateDiagnostic(symptoms: string[], pathologies: any[]) {
  const results = [];

  for (const pathology of pathologies) {
    const pathologySymptoms = pathology.symptoms || [];
    const matchingSymptoms = symptoms.filter(symptom => 
      pathologySymptoms.some((ps: string) => 
        ps.toLowerCase().includes(symptom.toLowerCase()) ||
        symptom.toLowerCase().includes(ps.toLowerCase())
      )
    );

    if (matchingSymptoms.length > 0) {
      const confidence = Math.min(95, (matchingSymptoms.length / pathologySymptoms.length) * 100);
      results.push({
        pathology: pathology.name,
        pathologyId: pathology.id,
        confidence: Math.round(confidence),
        matchingSymptoms,
        description: pathology.description,
        advice: pathology.advice,
        severity: pathology.severity,
      });
    }
  }

  // Trier par confiance décroissante
  return results.sort((a, b) => b.confidence - a.confidence);
}

export async function POST(request: NextRequest) {
  try {
    // Vérifier le mode (demo ou réel)
    const mode = request.headers.get('x-mode') || 'demo';
    
    // En mode démo, permettre l'accès sans authentification
    if (mode === 'demo') {
      const { 
        patientNom, 
        patientPrenom, 
        patientAge, 
        patientGenre, 
        selectedSymptoms 
      } = await request.json();

      if (!patientNom || !patientPrenom || !patientAge || !patientGenre || !selectedSymptoms) {
        return NextResponse.json(
          { error: 'Toutes les informations patient et symptômes sont requises' },
          { status: 400 }
        );
      }

      if (!Array.isArray(selectedSymptoms) || selectedSymptoms.length === 0) {
        return NextResponse.json(
          { error: 'Au moins un symptôme doit être sélectionné' },
          { status: 400 }
        );
      }

      // Récupérer toutes les pathologies actives
      const pathologies = await prisma.pathology.findMany({
        where: { isActive: true },
        select: {
          id: true,
          name: true,
          description: true,
          symptoms: true,
          severity: true,
          advice: true,
          category: true,
        },
      });

      // Effectuer le diagnostic IA
      const diagnosticResults = calculateDiagnostic(selectedSymptoms, pathologies);

      // Créer un ID de session unique pour le mode démo
      const diagnosticSessionId = `demo-session-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

      return NextResponse.json({
        success: true,
        data: {
          diagnosticSessionId,
          patientInfo: {
            nom: patientNom,
            prenom: patientPrenom,
            age: patientAge,
            genre: patientGenre,
          },
          symptoms: selectedSymptoms,
          results: diagnosticResults,
          topResult: diagnosticResults[0] || null,
          timestamp: new Date().toISOString(),
          recommendations: diagnosticResults[0]?.advice || null,
          mode: 'demo'
        },
        message: 'Diagnostic effectué avec succès (Mode Démo)',
      });
    }

    // Mode réel - vérifier l'authentification
    const token = request.cookies.get('auth-token')?.value || 
                  request.headers.get('authorization')?.replace('Bearer ', '');

    if (!token) {
      return NextResponse.json(
        { error: 'Token d\'authentification requis' },
        { status: 401 }
      );
    }

    const decoded = jwt.verify(token, JWT_SECRET) as any;
    const user = await prisma.user.findUnique({
      where: { id: decoded.userId },
      select: { id: true, name: true, email: true },
    });

    if (!user) {
      return NextResponse.json(
        { error: 'Utilisateur non trouvé' },
        { status: 404 }
      );
    }

    const { 
      patientNom, 
      patientPrenom, 
      patientAge, 
      patientGenre, 
      selectedSymptoms 
    } = await request.json();

    if (!patientNom || !patientPrenom || !patientAge || !patientGenre || !selectedSymptoms) {
      return NextResponse.json(
        { error: 'Toutes les informations patient et symptômes sont requises' },
        { status: 400 }
      );
    }

    if (!Array.isArray(selectedSymptoms) || selectedSymptoms.length === 0) {
      return NextResponse.json(
        { error: 'Au moins un symptôme doit être sélectionné' },
        { status: 400 }
      );
    }

    // Récupérer toutes les pathologies actives
    const pathologies = await prisma.pathology.findMany({
      where: { isActive: true },
      select: {
        id: true,
        name: true,
        description: true,
        symptoms: true,
        severity: true,
        advice: true,
        category: true,
      },
    });

    // Effectuer le diagnostic IA
    const diagnosticResults = calculateDiagnostic(selectedSymptoms, pathologies);

    // Créer un ID de session unique
    const diagnosticSessionId = `session-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

    // Sauvegarder le brouillon de diagnostic
    await prisma.diagnosticDraft.upsert({
      where: { userId: user.id },
      update: {
        patientNom,
        patientPrenom,
        patientAge,
        patientGenre,
        selectedSymptoms,
        diagnosticDate: new Date(),
      },
      create: {
        userId: user.id,
        patientNom,
        patientPrenom,
        patientAge,
        patientGenre,
        selectedSymptoms,
        diagnosticDate: new Date(),
      },
    });

    // Si un diagnostic a une confiance élevée, créer un bilan
    const topResult = diagnosticResults[0];
    if (topResult && topResult.confidence >= 70) {
      await prisma.bilan.create({
        data: {
          userId: user.id,
          diagnosticSessionId,
          pathologyId: topResult.pathologyId,
          completed: true,
          notes: `Diagnostic automatique avec ${topResult.confidence}% de confiance. Symptômes correspondants: ${topResult.matchingSymptoms.join(', ')}.`,
        },
      });
    }

    // Log du diagnostic
    await prisma.systemLog.create({
      data: {
        level: 'info',
        message: 'Diagnostic IA effectué',
        context: { 
          userId: user.id, 
          symptomsCount: selectedSymptoms.length,
          resultsCount: diagnosticResults.length,
          topConfidence: topResult?.confidence || 0,
        },
        userId: user.id,
      },
    });

    return NextResponse.json({
      success: true,
      data: {
        diagnosticSessionId,
        patientInfo: {
          nom: patientNom,
          prenom: patientPrenom,
          age: patientAge,
          genre: patientGenre,
        },
        symptoms: selectedSymptoms,
        results: diagnosticResults,
        topResult: topResult || null,
        timestamp: new Date().toISOString(),
        recommendations: topResult ? topResult.advice : null,
        mode: 'real'
      },
      message: 'Diagnostic effectué avec succès',
    });

  } catch (error) {
    if (error instanceof jwt.JsonWebTokenError) {
      return NextResponse.json(
        { error: 'Token invalide' },
        { status: 401 }
      );
    }

    console.error('Erreur lors du diagnostic:', error);
    return NextResponse.json(
      { error: 'Erreur interne du serveur' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    // Vérifier l'authentification
    const token = request.cookies.get('auth-token')?.value || 
                  request.headers.get('authorization')?.replace('Bearer ', '');

    if (!token) {
      return NextResponse.json(
        { error: 'Token d\'authentification requis' },
        { status: 401 }
      );
    }

    const decoded = jwt.verify(token, JWT_SECRET) as any;

    // Récupérer l'historique des diagnostics de l'utilisateur
    const bilans = await prisma.bilan.findMany({
      where: { userId: decoded.userId },
      include: {
        user: {
          select: { name: true, email: true },
        },
      },
      orderBy: { createdAt: 'desc' },
      take: 20,
    });

    return NextResponse.json({
      success: true,
      data: bilans,
    });

  } catch (error) {
    if (error instanceof jwt.JsonWebTokenError) {
      return NextResponse.json(
        { error: 'Token invalide' },
        { status: 401 }
      );
    }

    console.error('Erreur lors de la récupération des diagnostics:', error);
    return NextResponse.json(
      { error: 'Erreur interne du serveur' },
      { status: 500 }
    );
  }
}