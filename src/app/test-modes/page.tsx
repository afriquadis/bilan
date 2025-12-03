'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { BeakerIcon, ShieldCheckIcon } from '@heroicons/react/24/outline';
import { useMode } from '@/hooks/useMode';
import ModeSelector, { ModeStatus, ModeInfo } from '@/components/ModeSelector';
import ModeIndicator from '@/components/ModeIndicator';

export default function TestModesPage() {
  const { mode, isDemoMode, isRealMode, toggleMode } = useMode();

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-blue-50">
      {/* Indicateur de mode */}
      <ModeIndicator feature="Test des Modes" />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <BeakerIcon className="w-8 h-8 text-white" />
            </div>
            
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Test du Système de Modes AFRIQUADIS
            </h1>
            
            <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-6">
              Vérifiez le bon fonctionnement du système de basculement entre modes Démo et Réel
            </p>

            {/* Mode Status */}
            <ModeStatus className="justify-center" />
          </motion.div>
        </div>

        {/* Contenu principal */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Mode Selector */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Sélecteur de Mode</h2>
              <ModeSelector variant="default" />
            </div>
          </motion.div>

          {/* Mode Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <ModeInfo />
          </motion.div>

          {/* Test de basculement */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="lg:col-span-2"
          >
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Test de Basculement</h3>
              
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <div className={`w-3 h-3 rounded-full ${isDemoMode ? 'bg-blue-500' : 'bg-orange-500'}`} />
                  <span className="text-sm font-medium text-gray-700">
                    Mode actuel: <strong>{isDemoMode ? 'Démo' : 'Réel'}</strong>
                  </span>
                </div>
                
                <div className="flex space-x-2">
                  <button
                    onClick={() => toggleMode()}
                    className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                  >
                    Basculer vers {isDemoMode ? 'Réel' : 'Démo'}
                  </button>
                </div>
                
                <div className="text-xs text-gray-500">
                  <p>• Mode Démo: Données simulées, pas d'authentification</p>
                  <p>• Mode Réel: Données réelles, authentification requise</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Instructions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-12 bg-blue-50 p-6 rounded-xl border border-blue-200"
        >
          <h3 className="text-lg font-semibold text-blue-900 mb-4">Instructions de Test</h3>
          <div className="space-y-2 text-blue-800">
            <p>1. <strong>Test du basculement</strong> : Cliquez sur le bouton de mode pour basculer entre Démo et Réel</p>
            <p>2. <strong>Test de persistance</strong> : Rechargez la page pour vérifier que le mode est sauvegardé</p>
            <p>3. <strong>Test visuel</strong> : Vérifiez que les couleurs et icônes changent selon le mode</p>
            <p>4. <strong>Test de redirection</strong> : Le changement de mode doit rediriger vers la page d'accueil</p>
            <p>5. <strong>Test de l'indicateur</strong> : Vérifiez l'indicateur en haut à droite de la page</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}