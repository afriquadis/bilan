'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '@/hooks/useAuth';
import { 
  BeakerIcon, 
  ShieldCheckIcon, 
  ExclamationTriangleIcon,
  InformationCircleIcon
} from '@heroicons/react/24/outline';

interface ModeToggleProps {
  className?: string;
  onModeChange?: (mode: 'demo' | 'real') => void;
}

export default function ModeToggle({ className = '', onModeChange }: ModeToggleProps) {
  const { isDemoMode, toggleDemoMode } = useAuth();
  const [showInfo, setShowInfo] = useState(false);

  const handleModeToggle = () => {
    toggleDemoMode();
    onModeChange?.(isDemoMode ? 'real' : 'demo');
  };

  const ModeInfo = () => (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="absolute top-full left-0 mt-2 w-80 bg-white rounded-lg shadow-xl border border-gray-200 p-4 z-50"
    >
      <div className="space-y-3">
        <div className="flex items-start space-x-3">
          <BeakerIcon className="w-5 h-5 text-blue-500 mt-0.5" />
          <div>
            <h4 className="font-semibold text-gray-900">Mode Démonstration</h4>
            <p className="text-sm text-gray-600">
              Accès libre aux fonctionnalités avec des données simulées. 
              Idéal pour découvrir l'application sans créer de compte.
            </p>
          </div>
        </div>
        
        <div className="flex items-start space-x-3">
          <ShieldCheckIcon className="w-5 h-5 text-green-500 mt-0.5" />
          <div>
            <h4 className="font-semibold text-gray-900">Mode Réel</h4>
            <p className="text-sm text-gray-600">
              Accès complet avec authentification requise. 
              Vos données sont sauvegardées et sécurisées.
            </p>
          </div>
        </div>
      </div>
      
      <div className="mt-3 pt-3 border-t border-gray-200">
        <p className="text-xs text-gray-500">
          Vous pouvez basculer entre les modes à tout moment.
        </p>
      </div>
    </motion.div>
  );

  return (
    <div className={`relative ${className}`}>
      <div className="flex items-center space-x-3">
        {/* Indicateur de mode actuel */}
        <div className="flex items-center space-x-2">
          {isDemoMode ? (
            <BeakerIcon className="w-5 h-5 text-blue-500" />
          ) : (
            <ShieldCheckIcon className="w-5 h-5 text-green-500" />
          )}
          <span className="text-sm font-medium text-gray-700">
            {isDemoMode ? 'Mode Démo' : 'Mode Réel'}
          </span>
        </div>

        {/* Bouton de basculement */}
        <button
          onClick={handleModeToggle}
          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 ${
            isDemoMode ? 'bg-blue-600' : 'bg-green-600'
          }`}
          aria-label={`Basculer vers le mode ${isDemoMode ? 'réel' : 'démo'}`}
        >
          <motion.span
            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
              isDemoMode ? 'translate-x-1' : 'translate-x-6'
            }`}
            animate={{ x: isDemoMode ? 4 : 24 }}
            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
          />
        </button>

        {/* Bouton d'information */}
        <button
          onClick={() => setShowInfo(!showInfo)}
          className="p-1 text-gray-400 hover:text-gray-600 transition-colors"
          aria-label="Informations sur les modes"
        >
          <InformationCircleIcon className="w-4 h-4" />
        </button>
      </div>

      {/* Message d'alerte pour le mode réel */}
      {!isDemoMode && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mt-2 flex items-center space-x-2 text-sm text-amber-600 bg-amber-50 px-3 py-2 rounded-lg"
        >
          <ExclamationTriangleIcon className="w-4 h-4" />
          <span>Authentification requise pour accéder aux fonctionnalités complètes</span>
        </motion.div>
      )}

      {/* Informations détaillées */}
      {showInfo && (
        <>
          <div 
            className="fixed inset-0 z-40" 
            onClick={() => setShowInfo(false)}
          />
          <ModeInfo />
        </>
      )}
    </div>
  );
}
