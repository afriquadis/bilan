import { useMemo } from 'react';
import { useEffect, useState } from 'react';

// Cache simple pour les données statiques
const dataCache = new Map<string, any>();

export function useCachedData<T>(
  key: string,
  factory: () => T,
  dependencies: any[] = []
): T {
  return useMemo(() => {
    if (dataCache.has(key)) {
      return dataCache.get(key);
    }
    
    const data = factory();
    dataCache.set(key, data);
    return data;
  }, dependencies);
}

// Hook pour les données avec expiration
export function useCachedDataWithExpiry<T>(
  key: string,
  factory: () => T,
  expiryMs: number = 5 * 60 * 1000, // 5 minutes par défaut
  dependencies: any[] = []
): T {
  return useMemo(() => {
    const cached = dataCache.get(key);
    const now = Date.now();
    
    if (cached && cached.timestamp && (now - cached.timestamp) < expiryMs) {
      return cached.data;
    }
    
    const data = factory();
    dataCache.set(key, {
      data,
      timestamp: now
    });
    
    return data;
  }, dependencies);
}

// Nettoyage du cache
export function clearCache(key?: string) {
  if (key) {
    dataCache.delete(key);
  } else {
    dataCache.clear();
  }
}

// Statistiques du cache
export function getCacheStats() {
  return {
    size: dataCache.size,
    keys: Array.from(dataCache.keys())
  };
}

// Debounce hook utilisé par la page de recherche
export function useDebounce<T>(value: T, delayMs: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => setDebouncedValue(value), delayMs);
    return () => clearTimeout(handler);
  }, [value, delayMs]);

  return debouncedValue;
}