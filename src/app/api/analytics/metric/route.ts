import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// Interface pour les métriques de performance
interface PerformanceMetric {
  name: string;
  value: number;
  timestamp: number;
  metadata?: Record<string, any>;
}

// Endpoint pour enregistrer les métriques de performance
export async function POST(request: NextRequest) {
  try {
    const metric: PerformanceMetric = await request.json();

    // Validation des données
    if (!metric.name || typeof metric.value !== 'number') {
      return NextResponse.json(
        { error: 'Nom de la métrique et valeur numérique requis' },
        { status: 400 }
      );
    }

    // Enregistrer la métrique dans la base de données si le modèle existe
    try {
      // @ts-ignore
      if ((prisma as any).performanceMetric?.create) {
        // @ts-ignore
        await (prisma as any).performanceMetric.create({
          data: {
            name: metric.name,
            value: metric.value,
            timestamp: new Date(metric.timestamp),
            metadata: metric.metadata || {},
          },
        });
      }
    } catch {}

    return NextResponse.json({ success: true });

  } catch (error) {
    console.error('Erreur lors de l\'enregistrement de la métrique:', error);
    return NextResponse.json(
      { error: 'Erreur interne du serveur' },
      { status: 500 }
    );
  }
}

// Endpoint pour récupérer les métriques de performance
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const startDate = searchParams.get('startDate');
    const endDate = searchParams.get('endDate');
    const metricName = searchParams.get('metricName');

    // Construire les filtres
    const where: any = {};
    
    if (startDate && endDate) {
      where.timestamp = {
        gte: new Date(startDate),
        lte: new Date(endDate),
      };
    }
    
    if (metricName) {
      where.name = metricName;
    }

    // Récupérer les métriques si le modèle existe
    let metrics: any[] = [];
    try {
      // @ts-ignore
      if ((prisma as any).performanceMetric?.findMany) {
        // @ts-ignore
        metrics = await (prisma as any).performanceMetric.findMany({
          where,
          orderBy: { timestamp: 'desc' },
          take: 1000,
        });
      }
    } catch {}

    // Calculer les statistiques
    const stats = {
      totalMetrics: metrics.length,
      metricsByName: metrics.reduce((acc, metric) => {
        if (!acc[metric.name]) {
          acc[metric.name] = {
            count: 0,
            sum: 0,
            min: Infinity,
            max: -Infinity,
            values: [],
          };
        }
        
        acc[metric.name].count++;
        acc[metric.name].sum += metric.value;
        acc[metric.name].min = Math.min(acc[metric.name].min, metric.value);
        acc[metric.name].max = Math.max(acc[metric.name].max, metric.value);
        acc[metric.name].values.push(metric.value);
        
        return acc;
      }, {} as Record<string, any>),
    };

    // Calculer les moyennes
    Object.keys(stats.metricsByName).forEach(name => {
      const metric = stats.metricsByName[name];
      metric.average = metric.sum / metric.count;
      
      // Calculer la médiane
      const sortedValues = [...metric.values].sort((a, b) => a - b);
      const mid = Math.floor(sortedValues.length / 2);
      metric.median = sortedValues.length % 2 === 0
        ? (sortedValues[mid - 1] + sortedValues[mid]) / 2
        : sortedValues[mid];
    });

    return NextResponse.json({
      success: true,
      data: {
        metrics,
        stats,
      },
    });

  } catch (error) {
    console.error('Erreur lors de la récupération des métriques:', error);
    return NextResponse.json(
      { error: 'Erreur interne du serveur' },
      { status: 500 }
    );
  }
}
