'use client';

import React from 'react';
import { useMode } from '@/hooks/useMode';
import { BeakerIcon, ShieldCheckIcon } from '@heroicons/react/24/outline';

interface ModeAdaptiveContentProps {
  children: React.ReactNode;
  demoContent?: React.ReactNode;
  realContent?: React.ReactNode;
  className?: string;
}

export default function ModeAdaptiveContent({ 
  children, 
  demoContent, 
  realContent, 
  className = '' 
}: ModeAdaptiveContentProps) {
  const { isDemoMode } = useMode();

  // Si du contenu spécifique est fourni pour chaque mode, l'utiliser
  if (demoContent && realContent) {
    return (
      <div className={className}>
        {isDemoMode ? demoContent : realContent}
      </div>
    );
  }

  // Sinon, utiliser le contenu par défaut avec des adaptations
  return (
    <div className={className}>
      {children}
    </div>
  );
}

// Composant pour afficher des messages selon le mode
export function ModeMessage({ 
  demoMessage, 
  realMessage, 
  className = '' 
}: { 
  demoMessage: string; 
  realMessage: string; 
  className?: string; 
}) {
  const { isDemoMode } = useMode();

  return (
    <div className={`flex items-center space-x-2 ${className}`}>
      {isDemoMode ? (
        <BeakerIcon className="w-4 h-4 text-blue-600" />
      ) : (
        <ShieldCheckIcon className="w-4 h-4 text-orange-600" />
      )}
      <span className="text-sm text-gray-600">
        {isDemoMode ? demoMessage : realMessage}
      </span>
    </div>
  );
}

// Composant pour les boutons adaptatifs
export function ModeAdaptiveButton({ 
  children, 
  demoProps = {}, 
  realProps = {}, 
  className = '' 
}: { 
  children: React.ReactNode; 
  demoProps?: any; 
  realProps?: any; 
  className?: string; 
}) {
  const { isDemoMode } = useMode();

  const props = isDemoMode ? demoProps : realProps;

  return (
    <button 
      className={className}
      {...props}
    >
      {children}
    </button>
  );
}

// Composant pour les données adaptatives
export function ModeAdaptiveData({ 
  demoData, 
  realData 
}: { 
  demoData: any; 
  realData: any; 
}) {
  const { isDemoMode } = useMode();

  return isDemoMode ? demoData : realData;
}
