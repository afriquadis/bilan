import { useState, useEffect, useRef, useCallback } from 'react';

interface CacheEntry<T> {
  data: T;
  timestamp: number;
  ttl: number;
  accessCount: number;
  lastAccessed: number;
}

interface CacheStats {
  size: number;
  hitRate: number;
  missRate: number;
  totalHits: number;
  totalMisses: number;
}

// Cache intelligent avec TTL et LRU
class IntelligentCache<T> {
  private cache = new Map<string, CacheEntry<T>>();
  private stats = {
    hits: 0,
    misses: 0,
    totalRequests: 0
  };

  set(key: string, data: T, ttl: number = 5 * 60 * 1000): void {
    this.cache.set(key, {
      data,
      timestamp: Date.now(),
      ttl,
      accessCount: 0,
      lastAccessed: Date.now()
    });
  }

  get(key: string): T | null {
    this.stats.totalRequests++;
    
    const entry = this.cache.get(key);
    if (!entry) {
      this.stats.misses++;
      return null;
    }

    // Vérifier l'expiration
    if (Date.now() - entry.timestamp > entry.ttl) {
      this.cache.delete(key);
      this.stats.misses++;
      return null;
    }

    // Mettre à jour les statistiques d'accès
    entry.accessCount++;
    entry.lastAccessed = Date.now();
    this.stats.hits++;

    return entry.data;
  }

  has(key: string): boolean {
    const entry = this.cache.get(key);
    if (!entry) return false;
    
    if (Date.now() - entry.timestamp > entry.ttl) {
      this.cache.delete(key);
      return false;
    }
    
    return true;
  }

  delete(key: string): boolean {
    return this.cache.delete(key);
  }

  clear(): void {
    this.cache.clear();
    this.stats = { hits: 0, misses: 0, totalRequests: 0 };
  }

  getStats(): CacheStats {
    const hitRate = this.stats.totalRequests > 0 
      ? this.stats.hits / this.stats.totalRequests 
      : 0;
    
    return {
      size: this.cache.size,
      hitRate,
      missRate: 1 - hitRate,
      totalHits: this.stats.hits,
      totalMisses: this.stats.misses
    };
  }

  // Nettoyage automatique des entrées expirées
  cleanup(): void {
    const now = Date.now();
    for (const [key, entry] of this.cache.entries()) {
      if (now - entry.timestamp > entry.ttl) {
        this.cache.delete(key);
      }
    }
  }

  // Éviction LRU
  evictLRU(maxSize: number): void {
    if (this.cache.size <= maxSize) return;

    const entries = Array.from(this.cache.entries());
    entries.sort((a, b) => a[1].lastAccessed - b[1].lastAccessed);
    
    const toEvict = entries.slice(0, this.cache.size - maxSize);
    toEvict.forEach(([key]) => this.cache.delete(key));
  }
}

// Instance globale du cache
const globalCache = new IntelligentCache();

// Hook pour utiliser le cache intelligent
export function useIntelligentCache<T>(
  key: string,
  fetcher: () => Promise<T>,
  options: {
    ttl?: number;
    enabled?: boolean;
    refetchOnWindowFocus?: boolean;
  } = {}
) {
  const {
    ttl = 5 * 60 * 1000, // 5 minutes par défaut
    enabled = true,
    refetchOnWindowFocus = true
  } = options;

  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const [lastFetch, setLastFetch] = useState<number>(0);

  const fetchData = useCallback(async (forceRefresh = false) => {
    if (!enabled) return;

    // Vérifier le cache d'abord
    if (!forceRefresh) {
      const cachedData = globalCache.get(key) as T | null;
      if (cachedData) {
        setData(cachedData);
        return;
      }
    }

    setLoading(true);
    setError(null);

    try {
      const result = await fetcher();
      setData(result);
      setLastFetch(Date.now());
      
      // Mettre en cache
      globalCache.set(key, result, ttl);
    } catch (err) {
      setError(err as Error);
    } finally {
      setLoading(false);
    }
  }, [key, fetcher, enabled, ttl]);

  // Chargement initial
  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // Refetch sur focus de la fenêtre
  useEffect(() => {
    if (!refetchOnWindowFocus) return;

    const handleFocus = () => {
      const timeSinceLastFetch = Date.now() - lastFetch;
      if (timeSinceLastFetch > ttl) {
        fetchData(true);
      }
    };

    window.addEventListener('focus', handleFocus);
    return () => window.removeEventListener('focus', handleFocus);
  }, [refetchOnWindowFocus, lastFetch, ttl, fetchData]);

  // Nettoyage automatique du cache
  useEffect(() => {
    const interval = setInterval(() => {
      globalCache.cleanup();
    }, 60000); // Nettoyage toutes les minutes

    return () => clearInterval(interval);
  }, []);

  const refetch = useCallback(() => fetchData(true), [fetchData]);
  const invalidate = useCallback(() => {
    globalCache.delete(key);
    setData(null);
  }, [key]);

  return {
    data,
    loading,
    error,
    refetch,
    invalidate,
    lastFetch
  };
}

// Hook pour les statistiques du cache
export function useCacheStats() {
  const [stats, setStats] = useState<CacheStats>(globalCache.getStats());

  useEffect(() => {
    const interval = setInterval(() => {
      setStats(globalCache.getStats());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const clearCache = useCallback(() => {
    globalCache.clear();
    setStats(globalCache.getStats());
  }, []);

  return { stats, clearCache };
}
