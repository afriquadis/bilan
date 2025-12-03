import { NextRequest, NextResponse } from 'next/server';

/**
 * API endpoint pour recevoir les événements analytics
 * POST /api/analytics
 */
export async function POST(request: NextRequest) {
  try {
    const { events } = await request.json();

    if (!events || !Array.isArray(events)) {
      return NextResponse.json(
        { error: 'Invalid events data' },
        { status: 400 }
      );
    }

    // En production, vous pouvez envoyer ces données à un service d'analytics
    // comme Google Analytics, Mixpanel, Amplitude, etc.
    
    // Exemple d'intégration Google Analytics 4
    if (process.env.NODE_ENV === 'production') {
      // TODO: Implémenter l'intégration avec votre service d'analytics
      // Par exemple, envoyer à Google Analytics via Measurement Protocol
      console.log('[Analytics] Received events:', events.length);
    }

    // Pour l'instant, juste log les événements
    events.forEach((event: any) => {
      console.log(`[Analytics] ${event.event}:`, event.properties);
    });

    return NextResponse.json({ success: true, eventsCount: events.length });
  } catch (error) {
    console.error('[Analytics] Error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// Optionally handle GET requests for testing
export async function GET() {
  return NextResponse.json({ 
    message: 'Analytics endpoint active',
    timestamp: new Date().toISOString()
  });
}

