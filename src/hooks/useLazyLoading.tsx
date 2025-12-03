import { lazy, Suspense, ComponentType, useState, useEffect, ReactNode } from 'react';
import { motion } from 'framer-motion';

// Composant de chargement optimisé
const LoadingSpinner = () => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    className="flex items-center justify-center p-8"
  >
    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-500"></div>
  </motion.div>
);

// HOC pour le lazy loading avec fallback
export function withLazyLoading<T extends object>(
  importFunc: () => Promise<{ default: ComponentType<T> }>,
  fallback?: ReactNode
) {
  const LazyComponent = lazy(importFunc);
  
  return function LazyWrapper(props: T) {
    return (
      <Suspense fallback={fallback || <LoadingSpinner />}>
        <LazyComponent {...(props as any)} />
      </Suspense>
    );
  };
}

// Hook pour le lazy loading conditionnel
export function useLazyComponent<T extends object>(
  importFunc: () => Promise<{ default: ComponentType<T> }>,
  shouldLoad: boolean = true
) {
  const [Component, setComponent] = useState<ComponentType<T> | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!shouldLoad || Component) return;

    setLoading(true);
    setError(null);

    importFunc()
      .then((module) => {
        setComponent(() => module.default);
      })
      .catch((err) => {
        setError(err);
        console.error('Failed to load component:', err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [shouldLoad, Component, importFunc]);

  return { Component, loading, error };
}

// Composant de lazy loading avec retry
export function LazyComponentWithRetry<T extends object>({
  importFunc,
  fallback,
  maxRetries = 3,
  ...props
}: {
  importFunc: () => Promise<{ default: ComponentType<T> }>;
  fallback?: ReactNode;
  maxRetries?: number;
} & T) {
  const [retryCount, setRetryCount] = useState(0);
  const [Component, setComponent] = useState<ComponentType<T> | null>(null);

  useEffect(() => {
    let isMounted = true;

    const loadComponent = async () => {
      try {
        const module = await importFunc();
        if (isMounted) {
          setComponent(() => module.default);
        }
      } catch (error) {
        if (isMounted && retryCount < maxRetries) {
          setTimeout(() => {
            setRetryCount(prev => prev + 1);
          }, 1000 * Math.pow(2, retryCount)); // Exponential backoff
        }
      }
    };

    loadComponent();

    return () => {
      isMounted = false;
    };
  }, [importFunc, retryCount, maxRetries]);

  if (Component) {
    return <Component {...(props as any)} />;
  }

  if (retryCount >= maxRetries) {
    return (
      <div className="flex items-center justify-center p-8 text-red-500">
        <p>Erreur de chargement du composant</p>
      </div>
    );
  }

  return fallback ? <>{fallback}</> : <LoadingSpinner />;
}
