'use client';

import React, { useState, useEffect, createContext, useContext, ReactNode } from 'react';
import { useRouter } from 'next/navigation';

export type AppMode = 'demo' | 'real';

interface ModeContextType {
  mode: AppMode;
  setMode: (mode: AppMode) => void;
  toggleMode: () => void;
  isDemoMode: boolean;
  isRealMode: boolean;
}

const ModeContext = createContext<ModeContextType | undefined>(undefined);

export function ModeProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<AppMode>('demo');
  const [isInitialized, setIsInitialized] = useState(false);
  const router = useRouter();

  // Charger le mode depuis localStorage au montage
  useEffect(() => {
    if (typeof window !== 'undefined') {
      try {
        const savedMode = localStorage.getItem('afriquadis-app-mode') as AppMode;
        if (savedMode && ['demo', 'real'].includes(savedMode)) {
          setMode(savedMode);
        }
      } catch (error) {
        console.warn('Erreur lors du chargement du mode:', error);
      }
      setIsInitialized(true);
    }
  }, []);

  // Sauvegarder le mode dans localStorage
  useEffect(() => {
    if (isInitialized && typeof window !== 'undefined') {
      try {
        localStorage.setItem('afriquadis-app-mode', mode);
      } catch (error) {
        console.warn('Erreur lors de la sauvegarde du mode:', error);
      }
    }
  }, [mode, isInitialized]);

  const toggleMode = () => {
    const newMode = mode === 'demo' ? 'real' : 'demo';
    setMode(newMode);
    
    // Rediriger vers la page d'accueil lors du changement de mode
    setTimeout(() => {
      router.push('/');
    }, 100);
  };

  const value = {
    mode,
    setMode,
    toggleMode,
    isDemoMode: mode === 'demo',
    isRealMode: mode === 'real',
  };

  return (
    <ModeContext.Provider value={value}>
      {children}
    </ModeContext.Provider>
  );
}

export function useMode() {
  const context = useContext(ModeContext);
  if (context === undefined) {
    throw new Error('useMode must be used within a ModeProvider');
  }
  return context;
}