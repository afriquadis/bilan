import { useState, useCallback, useRef, useEffect } from 'react';

// Hook pour la gestion d'état avec historique
export function useStateWithHistory<T>(
  initialValue: T,
  maxHistory: number = 10
) {
  const [currentValue, setCurrentValue] = useState<T>(initialValue);
  const historyRef = useRef<T[]>([initialValue]);
  const currentIndexRef = useRef(0);

  const setValue = useCallback((newValue: T | ((prev: T) => T)) => {
    const value = typeof newValue === 'function' 
      ? (newValue as (prev: T) => T)(currentValue)
      : newValue;

    setCurrentValue(value);
    
    // Ajouter à l'historique
    const newHistory = [...historyRef.current.slice(0, currentIndexRef.current + 1), value];
    
    if (newHistory.length > maxHistory) {
      newHistory.shift();
    } else {
      currentIndexRef.current++;
    }
    
    historyRef.current = newHistory;
  }, [currentValue, maxHistory]);

  const undo = useCallback(() => {
    if (currentIndexRef.current > 0) {
      currentIndexRef.current--;
      const prev = historyRef.current[currentIndexRef.current];
      if (prev !== undefined) {
        setCurrentValue(prev as T);
      }
    }
  }, []);

  const redo = useCallback(() => {
    if (currentIndexRef.current < historyRef.current.length - 1) {
      currentIndexRef.current++;
      const next = historyRef.current[currentIndexRef.current];
      if (next !== undefined) {
        setCurrentValue(next as T);
      }
    }
  }, []);

  const canUndo = currentIndexRef.current > 0;
  const canRedo = currentIndexRef.current < historyRef.current.length - 1;

  return {
    value: currentValue,
    setValue,
    undo,
    redo,
    canUndo,
    canRedo,
    history: historyRef.current
  };
}

// Hook pour la gestion d'état avec validation
export function useStateWithValidation<T>(
  initialValue: T,
  validator: (value: T) => boolean
) {
  const [value, setValue] = useState<T>(initialValue);
  const [isValid, setIsValid] = useState<boolean>(validator(initialValue));
  const [error, setError] = useState<string | null>(null);

  const setValueWithValidation = useCallback((newValue: T) => {
    setValue(newValue);
    
    const valid = validator(newValue);
    setIsValid(valid);
    
    if (!valid) {
      setError('Validation failed');
    } else {
      setError(null);
    }
  }, [validator]);

  return {
    value,
    setValue: setValueWithValidation,
    isValid,
    error
  };
}

// Hook pour la gestion d'état avec persistance
export function useStateWithPersistence<T>(
  key: string,
  initialValue: T,
  storage: Storage = localStorage
) {
  const [value, setValue] = useState<T>(() => {
    try {
      const item = storage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.warn(`Failed to load persisted state for key "${key}":`, error);
      return initialValue;
    }
  });

  const setPersistedValue = useCallback((newValue: T | ((prev: T) => T)) => {
    try {
      const computedValue = typeof newValue === 'function' 
        ? (newValue as (prev: T) => T)(value)
        : newValue;

      setValue(computedValue);
      storage.setItem(key, JSON.stringify(computedValue));
    } catch (error) {
      console.warn(`Failed to persist state for key "${key}":`, error);
    }
  }, [key, storage]);

  // Écouter les changements dans d'autres onglets
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === key && e.newValue) {
        try {
          setValue(JSON.parse(e.newValue));
        } catch (error) {
          console.warn(`Failed to parse persisted state for key "${key}":`, error);
        }
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, [key]);

  return [value, setPersistedValue] as const;
}

// Hook pour la gestion d'état avec debouncing
export function useStateWithDebounce<T>(
  initialValue: T,
  delay: number = 300
) {
  const [value, setValue] = useState<T>(initialValue);
  const [debouncedValue, setDebouncedValue] = useState<T>(initialValue);
  const timeoutRef = useRef<NodeJS.Timeout>();

  const setValueWithDebounce = useCallback((newValue: T) => {
    setValue(newValue);
    
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    
    timeoutRef.current = setTimeout(() => {
      setDebouncedValue(newValue);
    }, delay);
  }, [delay]);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return {
    value,
    debouncedValue,
    setValue: setValueWithDebounce
  };
}
