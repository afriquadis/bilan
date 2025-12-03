import { useEffect, useRef, useState } from 'react';

interface PerformanceMetrics {
  renderTime: number;
  memoryUsage?: number;
  componentName: string;
  timestamp: number;
}

// Hook pour mesurer les performances des composants
export function usePerformanceMonitor(componentName: string) {
  const startTime = useRef<number>(Date.now());
  const [metrics, setMetrics] = useState<PerformanceMetrics | null>(null);

  useEffect(() => {
    const endTime = Date.now();
    const renderTime = endTime - startTime.current;

    const newMetrics: PerformanceMetrics = {
      renderTime,
      componentName,
      timestamp: Date.now(),
      memoryUsage: (performance as any).memory?.usedJSHeapSize
    };

    setMetrics(newMetrics);

    // Log en développement
    if (process.env.NODE_ENV === 'development') {
      console.log(`🚀 ${componentName} rendered in ${renderTime}ms`);
    }

    // Alerte si le rendu est trop lent
    if (renderTime > 100) {
      console.warn(`⚠️ Slow render detected: ${componentName} took ${renderTime}ms`);
    }
  }, [componentName]);

  return metrics;
}

// Hook pour mesurer les performances des fonctions
export function useFunctionPerformance<T extends (...args: any[]) => any>(
  fn: T,
  functionName: string
): T {
  return ((...args: Parameters<T>) => {
    const startTime = performance.now();
    const result = fn(...args);
    const endTime = performance.now();
    const executionTime = endTime - startTime;

    if (process.env.NODE_ENV === 'development') {
      console.log(`⚡ ${functionName} executed in ${executionTime.toFixed(2)}ms`);
    }

    if (executionTime > 50) {
      console.warn(`⚠️ Slow function detected: ${functionName} took ${executionTime.toFixed(2)}ms`);
    }

    return result;
  }) as T;
}

// Hook pour mesurer les performances des effets
export function useEffectPerformance(effectName: string) {
  const startTime = useRef<number>(Date.now());

  useEffect(() => {
    const endTime = Date.now();
    const executionTime = endTime - startTime.current;

    if (process.env.NODE_ENV === 'development') {
      console.log(`🔄 ${effectName} effect executed in ${executionTime}ms`);
    }

    if (executionTime > 100) {
      console.warn(`⚠️ Slow effect detected: ${effectName} took ${executionTime}ms`);
    }
  });
}

// Hook pour mesurer les performances des requêtes
export function useRequestPerformance() {
  const [requestMetrics, setRequestMetrics] = useState<{
    [key: string]: {
      startTime: number;
      endTime?: number;
      duration?: number;
    };
  }>({});

  const startRequest = (requestId: string) => {
    setRequestMetrics(prev => ({
      ...prev,
      [requestId]: {
        startTime: Date.now()
      }
    }));
  };

  const endRequest = (requestId: string) => {
    setRequestMetrics(prev => {
      const request = prev[requestId];
      if (!request) return prev;

      const endTime = Date.now();
      const duration = endTime - request.startTime;

      if (process.env.NODE_ENV === 'development') {
        console.log(`🌐 Request ${requestId} completed in ${duration}ms`);
      }

      if (duration > 2000) {
        console.warn(`⚠️ Slow request detected: ${requestId} took ${duration}ms`);
      }

      return {
        ...prev,
        [requestId]: {
          ...request,
          endTime,
          duration
        }
      };
    });
  };

  return { startRequest, endRequest, requestMetrics };
}
