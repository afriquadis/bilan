import { useState, useEffect, useRef, useCallback } from 'react';

interface PerformanceMetrics {
  fps: number;
  memoryUsage: number;
  renderTime: number;
  timestamp: number;
}

interface PerformanceAlert {
  id: string;
  type: 'warning' | 'error' | 'info';
  message: string;
  timestamp: number;
  metrics?: Partial<PerformanceMetrics>;
}

// Hook pour le monitoring des performances en temps réel
export function useRealTimePerformanceMonitor() {
  const [metrics, setMetrics] = useState<PerformanceMetrics | null>(null);
  const [alerts, setAlerts] = useState<PerformanceAlert[]>([]);
  const [isMonitoring, setIsMonitoring] = useState(false);
  
  const frameCountRef = useRef(0);
  const lastTimeRef = useRef(Date.now());
  const animationFrameRef = useRef<number>();

  const addAlert = useCallback((alert: Omit<PerformanceAlert, 'id' | 'timestamp'>) => {
    const newAlert: PerformanceAlert = {
      ...alert,
      id: Math.random().toString(36).substring(2, 15),
      timestamp: Date.now()
    };
    
    setAlerts(prev => [...prev, newAlert]);
    
    // Auto-suppression après 10 secondes
    setTimeout(() => {
      setAlerts(prev => prev.filter(a => a.id !== newAlert.id));
    }, 10000);
  }, []);

  const measurePerformance = useCallback(() => {
    const now = Date.now();
    const deltaTime = now - lastTimeRef.current;
    
    frameCountRef.current++;
    
    if (deltaTime >= 1000) { // Mesurer toutes les secondes
      const fps = Math.round((frameCountRef.current * 1000) / deltaTime);
      const memoryUsage = (performance as any).memory?.usedJSHeapSize || 0;
      
      const newMetrics: PerformanceMetrics = {
        fps,
        memoryUsage,
        renderTime: deltaTime,
        timestamp: now
      };
      
      setMetrics(newMetrics);
      
      // Alertes de performance
      if (fps < 30) {
        addAlert({
          type: 'warning',
          message: `FPS faible détecté: ${fps} FPS`,
          metrics: newMetrics
        });
      }
      
      if (memoryUsage > 100 * 1024 * 1024) { // 100MB
        addAlert({
          type: 'warning',
          message: `Utilisation mémoire élevée: ${Math.round(memoryUsage / 1024 / 1024)}MB`,
          metrics: newMetrics
        });
      }
      
      frameCountRef.current = 0;
      lastTimeRef.current = now;
    }
    
    if (isMonitoring) {
      animationFrameRef.current = requestAnimationFrame(measurePerformance);
    }
  }, [isMonitoring, addAlert]);

  const startMonitoring = useCallback(() => {
    if (isMonitoring) return;
    
    setIsMonitoring(true);
    frameCountRef.current = 0;
    lastTimeRef.current = Date.now();
    animationFrameRef.current = requestAnimationFrame(measurePerformance);
  }, [isMonitoring, measurePerformance]);

  const stopMonitoring = useCallback(() => {
    setIsMonitoring(false);
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }
  }, []);

  useEffect(() => {
    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  return {
    metrics,
    alerts,
    isMonitoring,
    startMonitoring,
    stopMonitoring,
    addAlert
  };
}

// Hook pour le monitoring des performances des composants
export function useComponentPerformanceMonitor(componentName: string) {
  const [renderTimes, setRenderTimes] = useState<number[]>([]);
  const [averageRenderTime, setAverageRenderTime] = useState(0);
  const startTimeRef = useRef<number>(Date.now());

  useEffect(() => {
    const endTime = Date.now();
    const renderTime = endTime - startTimeRef.current;
    
    setRenderTimes(prev => {
      const newTimes = [...prev, renderTime].slice(-10); // Garder les 10 derniers
      const average = newTimes.reduce((sum, time) => sum + time, 0) / newTimes.length;
      setAverageRenderTime(average);
      return newTimes;
    });

    if (process.env.NODE_ENV === 'development') {
      console.log(`🚀 ${componentName} rendered in ${renderTime}ms (avg: ${averageRenderTime.toFixed(2)}ms)`);
    }

    if (renderTime > 100) {
      console.warn(`⚠️ Slow render detected: ${componentName} took ${renderTime}ms`);
    }
  });

  return {
    renderTimes,
    averageRenderTime,
    currentRenderTime: renderTimes[renderTimes.length - 1] || 0
  };
}

// Hook pour le monitoring des performances des requêtes
export function useRequestPerformanceMonitor() {
  const [requestMetrics, setRequestMetrics] = useState<{
    [key: string]: {
      startTime: number;
      endTime?: number;
      duration?: number;
      status?: 'pending' | 'success' | 'error';
    };
  }>({});

  const startRequest = useCallback((requestId: string) => {
    setRequestMetrics(prev => ({
      ...prev,
      [requestId]: {
        startTime: Date.now(),
        status: 'pending'
      }
    }));
  }, []);

  const endRequest = useCallback((requestId: string, status: 'success' | 'error' = 'success') => {
    setRequestMetrics(prev => {
      const request = prev[requestId];
      if (!request) return prev;

      const endTime = Date.now();
      const duration = endTime - request.startTime;

      if (process.env.NODE_ENV === 'development') {
        console.log(`🌐 Request ${requestId} completed in ${duration}ms (${status})`);
      }

      if (duration > 2000) {
        console.warn(`⚠️ Slow request detected: ${requestId} took ${duration}ms`);
      }

      return {
        ...prev,
        [requestId]: {
          ...request,
          endTime,
          duration,
          status
        }
      };
    });
  }, []);

  const getRequestMetrics = useCallback((requestId: string) => {
    return requestMetrics[requestId];
  }, [requestMetrics]);

  const clearRequestMetrics = useCallback((requestId: string) => {
    setRequestMetrics(prev => {
      const { [requestId]: removed, ...rest } = prev;
      return rest;
    });
  }, []);

  return {
    requestMetrics,
    startRequest,
    endRequest,
    getRequestMetrics,
    clearRequestMetrics
  };
}
