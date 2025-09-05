'use client';

import React, { useEffect, useState, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ChartBarIcon, 
  ClockIcon, 
  CheckCircleIcon,
  XMarkIcon
} from '@heroicons/react/24/outline';

// Types pour les métriques de performance
interface PerformanceMetrics {
  pageLoadTime: number;
  resourceLoadTime: number;
  renderTime: number;
  interactiveTime: number;
  memoryUsage: number;
  connectionType: string;
  deviceType: 'mobile' | 'tablet' | 'desktop';
  errors: ErrorMetric[];
  apiCalls: ApiCallMetric[];
}

interface ErrorMetric {
  id: string;
  message: string;
  stack?: string;
  timestamp: Date;
  url: string;
  userAgent: string;
}

interface ApiCallMetric {
  url: string;
  method: string;
  duration: number;
  status: number;
  timestamp: Date;
}

interface PerformanceAlert {
  id: string;
  type: 'warning' | 'error' | 'info';
  title: string;
  message: string;
  timestamp: Date;
  metrics?: any;
}

// Hook pour surveiller les performances
export function usePerformanceMonitor() {
  const [metrics, setMetrics] = useState<PerformanceMetrics | null>(null);
  const [alerts, setAlerts] = useState<PerformanceAlert[]>([]);
  const [isMonitoring, setIsMonitoring] = useState(false);
  const metricsRef = useRef<PerformanceMetrics | null>(null);

  // Démarrer la surveillance
  const startMonitoring = useCallback(() => {
    if (typeof window === 'undefined' || isMonitoring) return;

    setIsMonitoring(true);
    
    // Observer les performances
    const performanceObserver = new PerformanceObserver((list) => {
      const entries = list.getEntries();
      analyzePerformanceEntries(entries);
    });

    // Surveiller différents types de métriques
    performanceObserver.observe({ entryTypes: ['navigation', 'resource', 'paint', 'largest-contentful-paint'] });

    // Surveiller les erreurs JavaScript
    const errorHandler = (event: ErrorEvent) => {
      addError({
        id: Math.random().toString(36).substring(2, 15),
        message: event.message,
        stack: event.error?.stack,
        timestamp: new Date(),
        url: window.location.href,
        userAgent: navigator.userAgent
      });
    };

    window.addEventListener('error', errorHandler);

    // Surveiller les promesses rejetées
    const unhandledRejectionHandler = (event: PromiseRejectionEvent) => {
      addError({
        id: Math.random().toString(36).substring(2, 15),
        message: `Unhandled Promise Rejection: ${event.reason}`,
        timestamp: new Date(),
        url: window.location.href,
        userAgent: navigator.userAgent
      });
    };

    window.addEventListener('unhandledrejection', unhandledRejectionHandler);

    // Surveiller l'utilisation mémoire
    const monitorMemory = () => {
      if ('memory' in performance) {
        const memory = (performance as any).memory;
        updateMetrics({
          memoryUsage: memory.usedJSHeapSize / 1024 / 1024 // MB
        });

        // Alerte si utilisation mémoire élevée
        if (memory.usedJSHeapSize > 50 * 1024 * 1024) { // 50MB
          addAlert({
            id: 'memory-high',
            type: 'warning',
            title: 'Utilisation mémoire élevée',
            message: `${Math.round(memory.usedJSHeapSize / 1024 / 1024)}MB utilisés`,
            timestamp: new Date(),
            metrics: { memory }
          });
        }
      }
    };

    // Surveiller toutes les 30 secondes
    const memoryInterval = setInterval(monitorMemory, 30000);

    // Nettoyer lors du démontage
    return () => {
      performanceObserver.disconnect();
      window.removeEventListener('error', errorHandler);
      window.removeEventListener('unhandledrejection', unhandledRejectionHandler);
      clearInterval(memoryInterval);
      setIsMonitoring(false);
    };
  }, [isMonitoring]);

  // Analyser les entrées de performance
  const analyzePerformanceEntries = useCallback((entries: PerformanceEntry[]) => {
    entries.forEach((entry) => {
      if (entry.entryType === 'navigation') {
        const navEntry = entry as PerformanceNavigationTiming;
        updateMetrics({
          pageLoadTime: navEntry.loadEventEnd - navEntry.fetchStart,
          renderTime: navEntry.domContentLoadedEventEnd - navEntry.fetchStart,
          interactiveTime: navEntry.domInteractive - navEntry.fetchStart
        });

        // Alerte si temps de chargement trop long
        const loadTime = navEntry.loadEventEnd - navEntry.fetchStart;
        if (loadTime > 3000) { // 3 secondes
          addAlert({
            id: 'slow-page-load',
            type: 'warning',
            title: 'Chargement lent',
            message: `Page chargée en ${Math.round(loadTime)}ms`,
            timestamp: new Date(),
            metrics: { loadTime }
          });
        }
      }

      if (entry.entryType === 'resource') {
        const resourceEntry = entry as PerformanceResourceTiming;
        updateMetrics({
          resourceLoadTime: resourceEntry.duration
        });

        // Alerte si ressource lente
        if (resourceEntry.duration > 1000) { // 1 seconde
          addAlert({
            id: `slow-resource-${resourceEntry.name}`,
            type: 'info',
            title: 'Ressource lente',
            message: `${resourceEntry.name} chargée en ${Math.round(resourceEntry.duration)}ms`,
            timestamp: new Date(),
            metrics: { resource: resourceEntry.name, duration: resourceEntry.duration }
          });
        }
      }
    });
  }, []);

  // Mettre à jour les métriques
  const updateMetrics = useCallback((newMetrics: Partial<PerformanceMetrics>) => {
    setMetrics(prev => {
      const updated = { ...prev, ...newMetrics } as PerformanceMetrics;
      metricsRef.current = updated;
      return updated;
    });
  }, []);

  // Ajouter une erreur
  const addError = useCallback((error: ErrorMetric) => {
    setMetrics(prev => ({
      ...prev!,
      errors: [...(prev?.errors || []), error].slice(-10) // Garder les 10 dernières
    }));

    // Créer une alerte pour l'erreur
    addAlert({
      id: error.id,
      type: 'error',
      title: 'Erreur JavaScript',
      message: error.message,
      timestamp: error.timestamp,
      metrics: { error }
    });
  }, []);

  // Ajouter une alerte
  const addAlert = useCallback((alert: PerformanceAlert) => {
    setAlerts(prev => [alert, ...prev].slice(0, 20)); // Garder les 20 dernières
  }, []);

  // Effacer une alerte
  const clearAlert = useCallback((id: string) => {
    setAlerts(prev => prev.filter(alert => alert.id !== id));
  }, []);

  // Enregistrer un appel API
  const recordApiCall = useCallback((call: ApiCallMetric) => {
    setMetrics(prev => ({
      ...prev!,
      apiCalls: [...(prev?.apiCalls || []), call].slice(-50) // Garder les 50 derniers
    }));

    // Alerte si appel API lent
    if (call.duration > 2000) { // 2 secondes
      addAlert({
        id: `slow-api-${call.url}`,
        type: 'warning',
        title: 'API lente',
        message: `${call.url} a pris ${Math.round(call.duration)}ms`,
        timestamp: new Date(),
        metrics: { apiCall: call }
      });
    }

    // Alerte si erreur API
    if (call.status >= 400) {
      addAlert({
        id: `api-error-${call.url}`,
        type: 'error',
        title: 'Erreur API',
        message: `${call.url} a retourné ${call.status}`,
        timestamp: new Date(),
        metrics: { apiCall: call }
      });
    }
  }, [addAlert]);

  // Obtenir les statistiques de performance
  const getPerformanceStats = useCallback(() => {
    if (!metrics) return null;

    return {
      overall: getOverallScore(metrics),
      loading: {
        score: getLoadingScore(metrics.pageLoadTime),
        time: metrics.pageLoadTime
      },
      interactivity: {
        score: getInteractivityScore(metrics.interactiveTime),
        time: metrics.interactiveTime
      },
      reliability: {
        score: getReliabilityScore(metrics.errors?.length || 0),
        errors: metrics.errors?.length || 0
      }
    };
  }, [metrics]);

  useEffect(() => {
    // Démarrer automatiquement la surveillance
    const cleanup = startMonitoring();
    
    // Collecter les métriques initiales
    if (typeof window !== 'undefined') {
      updateMetrics({
        pageLoadTime: 0,
        resourceLoadTime: 0,
        renderTime: 0,
        interactiveTime: 0,
        memoryUsage: 0,
        connectionType: getConnectionType(),
        deviceType: getDeviceType(),
        errors: [],
        apiCalls: []
      });
    }

    return cleanup;
  }, [startMonitoring, updateMetrics]);

  return {
    metrics,
    alerts,
    isMonitoring,
    clearAlert,
    recordApiCall,
    getPerformanceStats,
    startMonitoring
  };
}

// Composant d'affichage des performances
interface PerformanceMonitorProps {
  showAlerts?: boolean;
  showMetrics?: boolean;
  position?: 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left';
}

export default function PerformanceMonitor({ 
  showAlerts = true, 
  showMetrics = false,
  position = 'bottom-right'
}: PerformanceMonitorProps) {
  const { metrics, alerts, clearAlert, getPerformanceStats } = usePerformanceMonitor();
  const [isExpanded, setIsExpanded] = useState(false);
  const stats = getPerformanceStats();

  if (!metrics) return null;

  const getPositionClasses = () => {
    const base = 'fixed z-50';
    switch (position) {
      case 'bottom-right':
        return `${base} bottom-4 right-4`;
      case 'bottom-left':
        return `${base} bottom-4 left-4`;
      case 'top-right':
        return `${base} top-4 right-4`;
      case 'top-left':
        return `${base} top-4 left-4`;
      default:
        return `${base} bottom-4 right-4`;
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 70) return 'text-orange-600';
    return 'text-red-600';
  };

  return (
    <div className={getPositionClasses()}>
      {/* Indicateur de performance compact */}
      {!isExpanded && stats && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-full shadow-lg border border-gray-200 p-3 cursor-pointer hover:shadow-xl transition-shadow"
          onClick={() => setIsExpanded(true)}
        >
          <div className="flex items-center space-x-2">
            <ChartBarIcon className={`w-5 h-5 ${getScoreColor(stats.overall)}`} />
            <span className={`text-sm font-semibold ${getScoreColor(stats.overall)}`}>
              {stats.overall}
            </span>
          </div>
        </motion.div>
      )}

      {/* Panel détaillé */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="bg-white rounded-2xl shadow-2xl border border-gray-200 p-6 w-80 max-h-96 overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                <ChartBarIcon className="w-5 h-5 mr-2 text-blue-600" />
                Performance
              </h3>
              <button
                onClick={() => setIsExpanded(false)}
                className="p-1 rounded-lg hover:bg-gray-100 transition-colors"
                title="Fermer le moniteur de performance"
                aria-label="Fermer le moniteur de performance"
              >
                <XMarkIcon className="w-4 h-4 text-gray-500" />
              </button>
            </div>

            {/* Métriques */}
            {showMetrics && stats && (
              <div className="space-y-3 mb-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Score global</span>
                  <span className={`text-lg font-bold ${getScoreColor(stats.overall)}`}>
                    {stats.overall}
                  </span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Chargement</span>
                  <div className="flex items-center space-x-2">
                    <ClockIcon className="w-4 h-4 text-gray-400" />
                    <span className="text-sm">{Math.round(stats.loading.time)}ms</span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Erreurs</span>
                  <span className={`text-sm ${stats.reliability.errors > 0 ? 'text-red-600' : 'text-green-600'}`}>
                    {stats.reliability.errors}
                  </span>
                </div>
              </div>
            )}

            {/* Alertes */}
            {showAlerts && alerts.length > 0 && (
              <div className="space-y-2 max-h-48 overflow-y-auto">
                <h4 className="text-sm font-medium text-gray-700 mb-2">Alertes récentes</h4>
                {alerts.slice(0, 5).map((alert) => (
                  <motion.div
                    key={alert.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className={`p-3 rounded-lg border text-xs ${
                      alert.type === 'error' 
                        ? 'bg-red-50 border-red-200 text-red-700'
                        : alert.type === 'warning'
                        ? 'bg-orange-50 border-orange-200 text-orange-700'
                        : 'bg-blue-50 border-blue-200 text-blue-700'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="font-medium">{alert.title}</div>
                        <div className="mt-1 opacity-90">{alert.message}</div>
                        <div className="mt-1 opacity-70">
                          {alert.timestamp.toLocaleTimeString()}
                        </div>
                      </div>
                      <button
                        onClick={() => clearAlert(alert.id)}
                        className="ml-2 p-1 rounded hover:bg-black/10 transition-colors"
                        title="Fermer cette alerte"
                        aria-label="Fermer cette alerte"
                      >
                        <XMarkIcon className="w-3 h-3" />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}

            {alerts.length === 0 && showAlerts && (
              <div className="text-center py-4">
                <CheckCircleIcon className="w-8 h-8 text-green-600 mx-auto mb-2" />
                <p className="text-sm text-gray-600">Aucune alerte</p>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Fonctions utilitaires
function getConnectionType(): string {
  if (typeof navigator !== 'undefined' && 'connection' in navigator) {
    const connection = (navigator as any).connection;
    return connection?.effectiveType || 'unknown';
  }
  return 'unknown';
}

function getDeviceType(): 'mobile' | 'tablet' | 'desktop' {
  if (typeof window !== 'undefined') {
    const width = window.innerWidth;
    if (width < 768) return 'mobile';
    if (width < 1024) return 'tablet';
    return 'desktop';
  }
  return 'desktop';
}

function getOverallScore(metrics: PerformanceMetrics): number {
  const loadingScore = getLoadingScore(metrics.pageLoadTime);
  const interactivityScore = getInteractivityScore(metrics.interactiveTime);
  const reliabilityScore = getReliabilityScore(metrics.errors?.length || 0);
  
  return Math.round((loadingScore + interactivityScore + reliabilityScore) / 3);
}

function getLoadingScore(loadTime: number): number {
  if (loadTime < 1000) return 100;
  if (loadTime < 2000) return 90;
  if (loadTime < 3000) return 75;
  if (loadTime < 5000) return 60;
  return 40;
}

function getInteractivityScore(interactiveTime: number): number {
  if (interactiveTime < 500) return 100;
  if (interactiveTime < 1000) return 90;
  if (interactiveTime < 2000) return 75;
  if (interactiveTime < 3000) return 60;
  return 40;
}

function getReliabilityScore(errorCount: number): number {
  if (errorCount === 0) return 100;
  if (errorCount < 3) return 80;
  if (errorCount < 5) return 60;
  return 40;
}
