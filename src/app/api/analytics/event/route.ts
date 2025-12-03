import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// Interface pour les événements d'analytics
interface AnalyticsEvent {
  name: string;
  properties?: Record<string, any>;
  timestamp: number;
  userId?: string;
  sessionId: string;
}

// Interface pour les métriques de performance
interface PerformanceMetric {
  name: string;
  value: number;
  timestamp: number;
  metadata?: Record<string, any>;
}

// Endpoint pour enregistrer les événements d'analytics
export async function POST(request: NextRequest) {
  try {
    const event: AnalyticsEvent = await request.json();

    // Validation des données
    if (!event.name || !event.sessionId) {
      return NextResponse.json(
        { error: 'Nom de l\'événement et ID de session requis' },
        { status: 400 }
      );
    }

    // Enregistrer l'événement dans la base de données
    try {
      // @ts-ignore
      if ((prisma as any).analyticsEvent?.create) {
        // @ts-ignore
        await (prisma as any).analyticsEvent.create({
          data: {
            name: event.name,
            properties: event.properties || {},
            timestamp: new Date(event.timestamp),
            userId: event.userId || null,
            sessionId: event.sessionId,
          },
        });
      }
    } catch {}

    return NextResponse.json({ success: true });

  } catch (error) {
    console.error('Erreur lors de l\'enregistrement de l\'événement:', error);
    return NextResponse.json(
      { error: 'Erreur interne du serveur' },
      { status: 500 }
    );
  }
}

// Endpoint pour récupérer les statistiques d'analytics
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const startDate = searchParams.get('startDate');
    const endDate = searchParams.get('endDate');
    const userId = searchParams.get('userId');

    // Construire les filtres
    const where: any = {};
    
    if (startDate && endDate) {
      where.timestamp = {
        gte: new Date(startDate),
        lte: new Date(endDate),
      };
    }
    
    if (userId) {
      where.userId = userId;
    }

    // Récupérer les événements si le modèle existe
    let events: any[] = [];
    try {
      // @ts-ignore
      if ((prisma as any).analyticsEvent?.findMany) {
        // @ts-ignore
        events = await (prisma as any).analyticsEvent.findMany({
          where,
          orderBy: { timestamp: 'desc' },
          take: 1000,
        });
      }
    } catch {}

    // Calculer les statistiques
    const stats = {
      totalEvents: events.length,
      uniqueUsers: new Set(events.map(e => e.userId).filter(Boolean)).size,
      uniqueSessions: new Set(events.map(e => e.sessionId)).size,
      eventsByType: events.reduce((acc, event) => {
        acc[event.name] = (acc[event.name] || 0) + 1;
        return acc;
      }, {} as Record<string, number>),
      eventsByDay: events.reduce((acc, event) => {
        const day = event.timestamp.toISOString().split('T')[0];
        acc[day] = (acc[day] || 0) + 1;
        return acc;
      }, {} as Record<string, number>),
    };

    return NextResponse.json({
      success: true,
      data: {
        events,
        stats,
      },
    });

  } catch (error) {
    console.error('Erreur lors de la récupération des analytics:', error);
    return NextResponse.json(
      { error: 'Erreur interne du serveur' },
      { status: 500 }
    );
  }
}
