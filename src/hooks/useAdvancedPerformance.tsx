import { useState, useEffect, useRef, useCallback } from 'react';

interface AdvancedMetrics {
  // Métriques de rendu
  renderTime: number;
  renderCount: number;
  averageRenderTime: number;
  
  // Métriques de mémoire
  memoryUsage: number;
  memoryLimit: number;
  memoryPressure: 'low' | 'medium' | 'high';
  
  // Métriques de performance
  fps: number;
  frameDrops: number;
  longTasks: number;
  
  // Métriques réseau
  networkLatency: number;
  requestCount: number;
  errorRate: number;
  
  // Métriques utilisateur
  userInteractions: number;
  scrollEvents: number;
  clickEvents: number;
  
  timestamp: number;
}

interface PerformanceAlert {
  id: string;
  type: 'critical' | 'warning' | 'info';
  category: 'performance' | 'memory' | 'network' | 'rendering';
  message: string;
  value: number;
  threshold: number;
  timestamp: number;
}

// Hook pour le monitoring avancé des performances
export function useAdvancedPerformanceMonitor() {
  const [metrics, setMetrics] = useState<AdvancedMetrics | null>(null);
  const [alerts, setAlerts] = useState<PerformanceAlert[]>([]);
  const [isMonitoring, setIsMonitoring] = useState(false);
  
  const metricsRef = useRef<Partial<AdvancedMetrics>>({});
  const frameCountRef = useRef(0);
  const lastTimeRef = useRef(Date.now());
  const longTasksRef = useRef(0);
  const frameDropsRef = useRef(0);
  const interactionsRef = useRef(0);
  const scrollEventsRef = useRef(0);
  const clickEventsRef = useRef(0);
  const requestCountRef = useRef(0);
  const errorCountRef = useRef(0);

  const addAlert = useCallback((alert: Omit<PerformanceAlert, 'id' | 'timestamp'>) => {
    const newAlert: PerformanceAlert = {
      ...alert,
      id: Math.random().toString(36).substring(2, 15),
      timestamp: Date.now()
    };
    
    setAlerts(prev => [...prev, newAlert]);
    
    // Auto-suppression après 30 secondes
    setTimeout(() => {
      setAlerts(prev => prev.filter(a => a.id !== newAlert.id));
    }, 30000);
  }, []);

  const checkThresholds = useCallback((currentMetrics: AdvancedMetrics) => {
    // Vérifier les seuils de performance
    if (currentMetrics.fps < 30) {
      addAlert({
        type: 'critical',
        category: 'performance',
        message: `FPS critique: ${currentMetrics.fps}`,
        value: currentMetrics.fps,
        threshold: 30
      });
    }

    if (currentMetrics.memoryPressure === 'high') {
      addAlert({
        type: 'critical',
        category: 'memory',
        message: `Pression mémoire élevée: ${Math.round(currentMetrics.memoryUsage / 1024 / 1024)}MB`,
        value: currentMetrics.memoryUsage,
        threshold: currentMetrics.memoryLimit * 0.9
      });
    }

    if (currentMetrics.averageRenderTime > 100) {
      addAlert({
        type: 'warning',
        category: 'rendering',
        message: `Rendu lent: ${currentMetrics.averageRenderTime.toFixed(2)}ms`,
        value: currentMetrics.averageRenderTime,
        threshold: 100
      });
    }

    if (currentMetrics.errorRate > 0.1) {
      addAlert({
        type: 'warning',
        category: 'network',
        message: `Taux d'erreur élevé: ${(currentMetrics.errorRate * 100).toFixed(1)}%`,
        value: currentMetrics.errorRate,
        threshold: 0.1
      });
    }
  }, [addAlert]);

  const measurePerformance = useCallback(() => {
    const now = Date.now();
    const deltaTime = now - lastTimeRef.current;
    
    frameCountRef.current++;
    
    if (deltaTime >= 1000) { // Mesurer toutes les secondes
      const fps = Math.round((frameCountRef.current * 1000) / deltaTime);
      const memoryInfo = (performance as any).memory;
      const memoryUsage = memoryInfo?.usedJSHeapSize || 0;
      const memoryLimit = memoryInfo?.jsHeapSizeLimit || 0;
      
      // Calculer la pression mémoire
      let memoryPressure: 'low' | 'medium' | 'high' = 'low';
      if (memoryUsage > memoryLimit * 0.8) {
        memoryPressure = 'high';
      } else if (memoryUsage > memoryLimit * 0.6) {
        memoryPressure = 'medium';
      }

      const currentMetrics: AdvancedMetrics = {
        renderTime: deltaTime,
        renderCount: frameCountRef.current,
        averageRenderTime: deltaTime / frameCountRef.current,
        memoryUsage,
        memoryLimit,
        memoryPressure,
        fps,
        frameDrops: frameDropsRef.current,
        longTasks: longTasksRef.current,
        networkLatency: 0, // À implémenter avec les requêtes
        requestCount: requestCountRef.current,
        errorRate: requestCountRef.current > 0 ? errorCountRef.current / requestCountRef.current : 0,
        userInteractions: interactionsRef.current,
        scrollEvents: scrollEventsRef.current,
        clickEvents: clickEventsRef.current,
        timestamp: now
      };
      
      setMetrics(currentMetrics);
      checkThresholds(currentMetrics);
      
      // Reset des compteurs
      frameCountRef.current = 0;
      lastTimeRef.current = now;
      frameDropsRef.current = 0;
      longTasksRef.current = 0;
      interactionsRef.current = 0;
      scrollEventsRef.current = 0;
      clickEventsRef.current = 0;
      requestCountRef.current = 0;
      errorCountRef.current = 0;
    }
    
    if (isMonitoring) {
      requestAnimationFrame(measurePerformance);
    }
  }, [isMonitoring, checkThresholds]);

  const startMonitoring = useCallback(() => {
    if (isMonitoring) return;
    
    setIsMonitoring(true);
    frameCountRef.current = 0;
    lastTimeRef.current = Date.now();
    
    // Observer les long tasks
    if ('PerformanceObserver' in window) {
      const longTaskObserver = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        longTasksRef.current += entries.length;
      });
      
      try {
        longTaskObserver.observe({ entryTypes: ['longtask'] });
      } catch (e) {
        console.warn('Long task observer not supported');
      }
    }
    
    // Observer les interactions utilisateur
    const handleInteraction = () => {
      interactionsRef.current++;
    };
    
    const handleScroll = () => {
      scrollEventsRef.current++;
    };
    
    const handleClick = () => {
      clickEventsRef.current++;
    };
    
    document.addEventListener('keydown', handleInteraction);
    document.addEventListener('scroll', handleScroll);
    document.addEventListener('click', handleClick);
    
    requestAnimationFrame(measurePerformance);
    
    return () => {
      document.removeEventListener('keydown', handleInteraction);
      document.removeEventListener('scroll', handleScroll);
      document.removeEventListener('click', handleClick);
    };
  }, [isMonitoring, measurePerformance]);

  const stopMonitoring = useCallback(() => {
    setIsMonitoring(false);
  }, []);

  const recordRequest = useCallback((success: boolean) => {
    requestCountRef.current++;
    if (!success) {
      errorCountRef.current++;
    }
  }, []);

  return {
    metrics,
    alerts,
    isMonitoring,
    startMonitoring,
    stopMonitoring,
    recordRequest
  };
}

// Hook pour le monitoring des performances des composants
export function useComponentPerformanceMonitor(componentName: string) {
  const [renderMetrics, setRenderMetrics] = useState<{
    renderCount: number;
    totalRenderTime: number;
    averageRenderTime: number;
    maxRenderTime: number;
    minRenderTime: number;
  }>({
    renderCount: 0,
    totalRenderTime: 0,
    averageRenderTime: 0,
    maxRenderTime: 0,
    minRenderTime: Infinity
  });

  const startTimeRef = useRef<number>(Date.now());

  useEffect(() => {
    const endTime = Date.now();
    const renderTime = endTime - startTimeRef.current;
    
    setRenderMetrics(prev => {
      const newRenderCount = prev.renderCount + 1;
      const newTotalRenderTime = prev.totalRenderTime + renderTime;
      const newAverageRenderTime = newTotalRenderTime / newRenderCount;
      const newMaxRenderTime = Math.max(prev.maxRenderTime, renderTime);
      const newMinRenderTime = Math.min(prev.minRenderTime, renderTime);
      
      return {
        renderCount: newRenderCount,
        totalRenderTime: newTotalRenderTime,
        averageRenderTime: newAverageRenderTime,
        maxRenderTime: newMaxRenderTime,
        minRenderTime: newMinRenderTime
      };
    });

    if (process.env.NODE_ENV === 'development') {
      console.log(`🚀 ${componentName} rendered in ${renderTime}ms (avg: ${renderMetrics.averageRenderTime.toFixed(2)}ms)`);
    }
  });

  return renderMetrics;
}
