'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { 
  BeakerIcon, 
  ShieldCheckIcon
} from '@heroicons/react/24/outline';
import { useMode } from '@/hooks/useMode';

interface ModeSelectorProps {
  className?: string;
  showLabel?: boolean;
  variant?: 'default' | 'compact' | 'minimal';
}

export default function ModeSelector({ 
  className = '', 
  showLabel = true,
  variant = 'default' 
}: ModeSelectorProps) {
  const { mode, toggleMode, isDemoMode } = useMode();

  const variants = {
    default: {
      container: "flex items-center space-x-3 px-4 py-2 rounded-xl transition-all duration-300",
      button: "flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-300 min-touch-target focus-visible:ring-2 focus-visible:ring-blue-500",
      icon: "w-4 h-4",
      label: "text-sm font-medium"
    },
    compact: {
      container: "flex items-center space-x-2 px-3 py-2 rounded-lg transition-all duration-300",
      button: "flex items-center space-x-1 px-2 py-1 rounded-md text-xs font-medium transition-all duration-300 min-touch-target focus-visible:ring-2 focus-visible:ring-blue-500",
      icon: "w-3 h-3",
      label: "text-xs font-medium"
    },
    minimal: {
      container: "flex items-center",
      button: "p-2 rounded-lg transition-all duration-300 min-touch-target focus-visible:ring-2 focus-visible:ring-blue-500",
      icon: "w-5 h-5",
      label: "sr-only"
    }
  };

  const currentVariant = variants[variant];

  return (
    <div className={`${currentVariant.container} ${className}`}>
      {showLabel && variant !== 'minimal' && (
        <span className={`${currentVariant.label} text-gray-600 dark:text-gray-400`}>
          Mode:
        </span>
      )}
      
      <button
        onClick={toggleMode}
        className={`${currentVariant.button} ${
          isDemoMode
            ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 hover:bg-blue-200 dark:hover:bg-blue-900/50'
            : 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300 hover:bg-orange-200 dark:hover:bg-orange-900/50'
        }`}
        aria-label={`Basculer vers le mode ${isDemoMode ? 'réel' : 'démo'}`}
        title={`Mode actuel: ${isDemoMode ? 'Démo' : 'Réel'}`}
      >
        <motion.div
          animate={{ rotate: isDemoMode ? 0 : 180 }}
          transition={{ duration: 0.3 }}
        >
          {isDemoMode ? (
            <BeakerIcon className={currentVariant.icon} />
          ) : (
            <ShieldCheckIcon className={currentVariant.icon} />
          )}
        </motion.div>
        
        {variant !== 'minimal' && (
          <span>
            {isDemoMode ? 'Démo' : 'Réel'}
          </span>
        )}
      </button>
    </div>
  );
}

// Composant pour afficher le statut du mode
export function ModeStatus({ className = '' }: { className?: string }) {
  const { mode, isDemoMode } = useMode();

  return (
    <div className={`flex items-center space-x-2 ${className}`}>
      <div className={`w-2 h-2 rounded-full ${
        isDemoMode ? 'bg-blue-500' : 'bg-orange-500'
      }`} />
      <span className="text-xs font-medium text-gray-600 dark:text-gray-400">
        {isDemoMode ? 'Mode Démonstration' : 'Mode Production'}
      </span>
    </div>
  );
}

// Composant pour les informations sur le mode
export function ModeInfo({ className = '' }: { className?: string }) {
  const { mode, isDemoMode } = useMode();

  const demoInfo = {
    title: 'Mode Démonstration',
    description: 'Explorez les fonctionnalités avec des données de test',
    features: [
      'Données simulées',
      'Fonctionnalités complètes',
      'Aucune authentification requise',
      'Parfait pour découvrir l\'application'
    ],
    color: 'blue'
  };

  const realInfo = {
    title: 'Mode Production',
    description: 'Utilisez l\'application avec vos vraies données',
    features: [
      'Données réelles',
      'Authentification requise',
      'Sauvegarde sécurisée',
      'Accès aux professionnels'
    ],
    color: 'orange'
  };

  const info = isDemoMode ? demoInfo : realInfo;

  return (
    <div className={`bg-${info.color}-50 dark:bg-${info.color}-900/20 p-4 rounded-xl border border-${info.color}-200 dark:border-${info.color}-800 ${className}`}>
      <div className="flex items-center space-x-2 mb-2">
        <div className={`w-3 h-3 rounded-full bg-${info.color}-500`} />
        <h3 className={`text-sm font-semibold text-${info.color}-700 dark:text-${info.color}-300`}>
          {info.title}
        </h3>
      </div>
      <p className={`text-xs text-${info.color}-600 dark:text-${info.color}-400 mb-3`}>
        {info.description}
      </p>
      <ul className="space-y-1">
        {info.features.map((feature, index) => (
          <li key={index} className={`text-xs text-${info.color}-600 dark:text-${info.color}-400 flex items-center space-x-1`}>
            <div className={`w-1 h-1 rounded-full bg-${info.color}-500`} />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}