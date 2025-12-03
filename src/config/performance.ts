// Configuration de performance pour AFRIQUADIS
export const PERFORMANCE_CONFIG = {
  // Limites de mémoire
  MEMORY_LIMITS: {
    MAX_HEAP_SIZE: '4GB',
    MAX_OLD_SPACE_SIZE: 4096
  },
  
  // Configuration du cache
  CACHE_CONFIG: {
    TTL: 5 * 60 * 1000, // 5 minutes
    MAX_SIZE: 100,
    CLEANUP_INTERVAL: 60000 // 1 minute
  },
  
  // Configuration des composants
  COMPONENT_CONFIG: {
    LAZY_LOAD_THRESHOLD: 1000, // 1 seconde
    MEMO_THRESHOLD: 500, // 500ms
    DEBOUNCE_DELAY: 300 // 300ms
  },
  
  // Configuration des requêtes
  REQUEST_CONFIG: {
    TIMEOUT: 10000, // 10 secondes
    RETRY_ATTEMPTS: 3,
    RETRY_DELAY: 1000 // 1 seconde
  },
  
  // Configuration du monitoring
  MONITORING_CONFIG: {
    ENABLED: true,
    ALERT_THRESHOLDS: {
      FPS: 30,
      MEMORY_USAGE: 0.8, // 80%
      RESPONSE_TIME: 2000 // 2 secondes
    }
  }
};

export default PERFORMANCE_CONFIG;