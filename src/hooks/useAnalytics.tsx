'use client';

import { useEffect, useRef, useState } from 'react';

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

// Classe de gestion des analytics
class AnalyticsManager {
  private events: AnalyticsEvent[] = [];
  private metrics: PerformanceMetric[] = [];
  private sessionId: string;
  private userId?: string;
  private isEnabled: boolean;

  constructor() {
    this.sessionId = this.generateSessionId();
    this.isEnabled = process.env.NODE_ENV === 'production' || 
                    localStorage.getItem('analytics_enabled') === 'true';
    
    // Charger l'ID utilisateur depuis le localStorage
    const userData = localStorage.getItem('user');
    if (userData) {
      try {
        const user = JSON.parse(userData);
        this.userId = user.id;
      } catch (error) {
        console.warn('Erreur lors du parsing des données utilisateur:', error);
      }
    }
  }

  private generateSessionId(): string {
    return `session-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }

  // Activer/désactiver les analytics
  setEnabled(enabled: boolean) {
    this.isEnabled = enabled;
    localStorage.setItem('analytics_enabled', enabled.toString());
  }

  // Mettre à jour l'ID utilisateur
  setUserId(userId: string) {
    this.userId = userId;
  }

  // Enregistrer un événement
  track(eventName: string, properties?: Record<string, any>) {
    if (!this.isEnabled) return;

    const event: AnalyticsEvent = {
      name: eventName,
      properties,
      timestamp: Date.now(),
      userId: this.userId,
      sessionId: this.sessionId
    };

    this.events.push(event);
    this.sendEvent(event);
  }

  // Enregistrer une métrique de performance
  recordMetric(name: string, value: number, metadata?: Record<string, any>) {
    if (!this.isEnabled) return;

    const metric: PerformanceMetric = {
      name,
      value,
      timestamp: Date.now(),
      metadata
    };

    this.metrics.push(metric);
    this.sendMetric(metric);
  }

  // Envoyer un événement au serveur
  private async sendEvent(event: AnalyticsEvent) {
    try {
      await fetch('/api/analytics/event', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(event),
      });
    } catch (error) {
      console.warn('Erreur lors de l\'envoi de l\'événement:', error);
    }
  }

  // Envoyer une métrique au serveur
  private async sendMetric(metric: PerformanceMetric) {
    try {
      await fetch('/api/analytics/metric', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(metric),
      });
    } catch (error) {
      console.warn('Erreur lors de l\'envoi de la métrique:', error);
    }
  }

  // Obtenir les statistiques de session
  getSessionStats() {
    const now = Date.now();
    const sessionStart = this.sessionId.split('-')[1] ?? '0';
    const sessionDuration = now - parseInt(sessionStart);

    return {
      sessionId: this.sessionId,
      userId: this.userId,
      duration: sessionDuration,
      eventsCount: this.events.length,
      metricsCount: this.metrics.length,
      isEnabled: this.isEnabled
    };
  }
}

// Instance globale des analytics
const analytics = new AnalyticsManager();

// Hook pour utiliser les analytics
export function useAnalytics() {
  const track = (eventName: string, properties?: Record<string, any>) => {
    analytics.track(eventName, properties);
  };

  const recordMetric = (name: string, value: number, metadata?: Record<string, any>) => {
    analytics.recordMetric(name, value, metadata);
  };

  const setUserId = (userId: string) => {
    analytics.setUserId(userId);
  };

  const setEnabled = (enabled: boolean) => {
    analytics.setEnabled(enabled);
  };

  const getStats = () => {
    return analytics.getSessionStats();
  };

  return {
    track,
    recordMetric,
    setUserId,
    setEnabled,
    getStats
  };
}

// Hook pour tracker les performances des composants
export function usePerformanceTracking(componentName: string) {
  const startTime = useRef<number>(Date.now());
  const { recordMetric } = useAnalytics();

  useEffect(() => {
    const endTime = Date.now();
    const renderTime = endTime - startTime.current;

    recordMetric(`${componentName}_render_time`, renderTime, {
      component: componentName,
      timestamp: endTime
    });
  }, [componentName, recordMetric]);

  return {
    markStart: () => {
      startTime.current = Date.now();
    },
    markEnd: (label?: string) => {
      const endTime = Date.now();
      const duration = endTime - startTime.current;
      
      recordMetric(`${componentName}_${label || 'operation'}_time`, duration, {
        component: componentName,
        operation: label || 'operation'
      });
    }
  };
}

// Hook pour tracker les erreurs
export function useErrorTracking() {
  const { track } = useAnalytics();

  useEffect(() => {
    const handleError = (event: ErrorEvent) => {
      track('javascript_error', {
        message: event.message,
        filename: event.filename,
        lineno: event.lineno,
        colno: event.colno,
        stack: event.error?.stack
      });
    };

    const handleUnhandledRejection = (event: PromiseRejectionEvent) => {
      track('unhandled_promise_rejection', {
        reason: event.reason?.toString(),
        stack: event.reason?.stack
      });
    };

    window.addEventListener('error', handleError);
    window.addEventListener('unhandledrejection', handleUnhandledRejection);

    return () => {
      window.removeEventListener('error', handleError);
      window.removeEventListener('unhandledrejection', handleUnhandledRejection);
    };
  }, [track]);

  return {
    trackError: (error: Error, context?: string) => {
      track('manual_error', {
        message: error.message,
        stack: error.stack,
        context
      });
    }
  };
}

// Hook pour tracker les interactions utilisateur
export function useInteractionTracking() {
  const { track } = useAnalytics();

  const trackClick = (element: string, properties?: Record<string, any>) => {
    track('click', {
      element,
      ...properties
    });
  };

  const trackView = (page: string, properties?: Record<string, any>) => {
    track('page_view', {
      page,
      ...properties
    });
  };

  const trackFormSubmit = (formName: string, success: boolean, properties?: Record<string, any>) => {
    track('form_submit', {
      form: formName,
      success,
      ...properties
    });
  };

  const trackSearch = (query: string, resultsCount: number, properties?: Record<string, any>) => {
    track('search', {
      query,
      resultsCount,
      ...properties
    });
  };

  return {
    trackClick,
    trackView,
    trackFormSubmit,
    trackSearch
  };
}

// Hook pour tracker les métriques de performance web
export function useWebVitals() {
  const { recordMetric } = useAnalytics();

  useEffect(() => {
    // Mesurer le temps de chargement de la page
    const measurePageLoad = () => {
      if (typeof window !== 'undefined' && window.performance) {
        const navigation = window.performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
        
        if (navigation) {
          recordMetric('page_load_time', navigation.loadEventEnd - navigation.fetchStart);
          recordMetric('dom_content_loaded', navigation.domContentLoadedEventEnd - navigation.fetchStart);
          recordMetric('first_paint', navigation.loadEventEnd - navigation.fetchStart);
        }
      }
    };

    // Mesurer le temps de réponse des API
    const originalFetch = window.fetch;
    window.fetch = async (...args) => {
      const startTime = Date.now();
      try {
        const response = await originalFetch(...args);
        const duration = Date.now() - startTime;
        
        recordMetric('api_response_time', duration, {
          url: args[0]?.toString(),
          status: response.status
        });
        
        return response;
      } catch (error) {
        const duration = Date.now() - startTime;
        
        recordMetric('api_error_time', duration, {
          url: args[0]?.toString(),
          error: String(error)
        });
        
        throw error;
      }
    };

    // Mesurer les métriques après le chargement
    if (document.readyState === 'complete') {
      measurePageLoad();
    } else {
      window.addEventListener('load', measurePageLoad);
    }

    return () => {
      window.removeEventListener('load', measurePageLoad);
      window.fetch = originalFetch;
    };
  }, [recordMetric]);
}

// Composant pour afficher les statistiques d'analytics (développement uniquement)
export function AnalyticsDebugPanel() {
  const { getStats } = useAnalytics();
  const [stats, setStats] = useState(getStats());
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setStats(getStats());
    }, 1000);

    return () => clearInterval(interval);
  }, [getStats]);

  if (process.env.NODE_ENV !== 'development') {
    return null;
  }

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <button
        onClick={() => setIsVisible(!isVisible)}
        className="bg-blue-600 text-white p-2 rounded-full shadow-lg hover:bg-blue-700 transition-colors"
        title="Analytics Debug Panel"
      >
        📊
      </button>

      {isVisible && (
        <div className="absolute bottom-12 right-0 bg-white rounded-lg shadow-xl p-4 w-80 max-h-96 overflow-y-auto">
          <h3 className="font-semibold text-gray-900 mb-3">Analytics Debug</h3>
          
          <div className="space-y-2 text-sm">
            <div>
              <span className="font-medium">Session ID:</span>
              <span className="ml-2 text-gray-600">{stats.sessionId}</span>
            </div>
            
            <div>
              <span className="font-medium">User ID:</span>
              <span className="ml-2 text-gray-600">{stats.userId || 'Non connecté'}</span>
            </div>
            
            <div>
              <span className="font-medium">Durée:</span>
              <span className="ml-2 text-gray-600">{Math.round(stats.duration / 1000)}s</span>
            </div>
            
            <div>
              <span className="font-medium">Événements:</span>
              <span className="ml-2 text-gray-600">{stats.eventsCount}</span>
            </div>
            
            <div>
              <span className="font-medium">Métriques:</span>
              <span className="ml-2 text-gray-600">{stats.metricsCount}</span>
            </div>
            
            <div>
              <span className="font-medium">Activé:</span>
              <span className={`ml-2 ${stats.isEnabled ? 'text-green-600' : 'text-red-600'}`}>
                {stats.isEnabled ? 'Oui' : 'Non'}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Export de l'instance analytics pour utilisation directe
export { analytics };
