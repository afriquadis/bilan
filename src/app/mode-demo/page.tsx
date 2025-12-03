'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { 
  BeakerIcon, 
  ShieldCheckIcon,
  PlayIcon,
  UserIcon,
  UserGroupIcon,
  HeartIcon,
  Cog6ToothIcon,
  CheckCircleIcon,
  XCircleIcon,
  InformationCircleIcon
} from '@heroicons/react/24/outline';
import { useMode } from '@/hooks/useMode';
import ModeSelector, { ModeStatus, ModeInfo } from '@/components/ModeSelector';

export default function ModeDemoPage() {
  const { mode, isDemoMode, isRealMode } = useMode();

  const demoFeatures = [
    { name: 'Données simulées', available: true },
    { name: 'Fonctionnalités complètes', available: true },
    { name: 'Aucune authentification', available: true },
    { name: 'Accès aux professionnels', available: false },
    { name: 'Sauvegarde des données', available: false },
    { name: 'Consultations réelles', available: false }
  ];

  const realFeatures = [
    { name: 'Données réelles', available: true },
    { name: 'Fonctionnalités complètes', available: true },
    { name: 'Authentification requise', available: true },
    { name: 'Accès aux professionnels', available: true },
    { name: 'Sauvegarde des données', available: true },
    { name: 'Consultations réelles', available: true }
  ];

  const currentFeatures = isDemoMode ? demoFeatures : realFeatures;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-orange-50">
      {/* Header */}
      <header className="bg-white/95 backdrop-blur-xl shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-orange-500 rounded-xl flex items-center justify-center">
                <Cog6ToothIcon className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-gray-900">Démonstration des Modes</h1>
            </div>
            <ModeSelector variant="default" />
          </div>
        </div>
      </header>

      {/* Contenu principal */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Indicateur de mode actuel */}
        <section className="mb-12">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-900">Mode Actuel</h2>
              <ModeStatus />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className={`p-4 rounded-lg border-2 ${
                isDemoMode 
                  ? 'border-blue-200 bg-blue-50' 
                  : 'border-orange-200 bg-orange-50'
              }`}>
                <div className="flex items-center space-x-3 mb-3">
                  {isDemoMode ? (
                    <BeakerIcon className="w-8 h-8 text-blue-600" />
                  ) : (
                    <ShieldCheckIcon className="w-8 h-8 text-orange-600" />
                  )}
                  <h3 className={`text-lg font-semibold ${
                    isDemoMode ? 'text-blue-700' : 'text-orange-700'
                  }`}>
                    {isDemoMode ? 'Mode Démonstration' : 'Mode Production'}
                  </h3>
                </div>
                <p className={`text-sm ${
                  isDemoMode ? 'text-blue-600' : 'text-orange-600'
                }`}>
                  {isDemoMode 
                    ? 'Explorez toutes les fonctionnalités avec des données simulées'
                    : 'Utilisez l\'application avec vos vraies données et accédez aux professionnels'
                  }
                </p>
              </div>

              <ModeInfo />
            </div>
          </div>
        </section>

        {/* Comparaison des fonctionnalités */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Fonctionnalités Disponibles</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Mode Démo */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <div className="flex items-center space-x-3 mb-4">
                <BeakerIcon className="w-6 h-6 text-blue-600" />
                <h3 className="text-lg font-semibold text-gray-900">Mode Démonstration</h3>
              </div>
              <div className="space-y-3">
                {demoFeatures.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    {feature.available ? (
                      <CheckCircleIcon className="w-5 h-5 text-green-500" />
                    ) : (
                      <XCircleIcon className="w-5 h-5 text-red-500" />
                    )}
                    <span className={`text-sm ${
                      feature.available ? 'text-gray-700' : 'text-gray-400'
                    }`}>
                      {feature.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Mode Réel */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <div className="flex items-center space-x-3 mb-4">
                <ShieldCheckIcon className="w-6 h-6 text-orange-600" />
                <h3 className="text-lg font-semibold text-gray-900">Mode Production</h3>
              </div>
              <div className="space-y-3">
                {realFeatures.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    {feature.available ? (
                      <CheckCircleIcon className="w-5 h-5 text-green-500" />
                    ) : (
                      <XCircleIcon className="w-5 h-5 text-red-500" />
                    )}
                    <span className={`text-sm ${
                      feature.available ? 'text-gray-700' : 'text-gray-400'
                    }`}>
                      {feature.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Actions selon le mode */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Actions Disponibles</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Diagnostic */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-all duration-300"
            >
              <div className="flex items-center space-x-3 mb-4">
                <BeakerIcon className="w-8 h-8 text-blue-600" />
                <h3 className="text-lg font-semibold text-gray-900">Diagnostic</h3>
              </div>
              <p className="text-gray-600 text-sm mb-4">
                {isDemoMode 
                  ? 'Testez le diagnostic avec des symptômes simulés'
                  : 'Obtenez un diagnostic basé sur vos vrais symptômes'
                }
              </p>
              <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors">
                Commencer
              </button>
            </motion.div>

            {/* Consultation */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-all duration-300"
            >
              <div className="flex items-center space-x-3 mb-4">
                <UserGroupIcon className="w-8 h-8 text-green-600" />
                <h3 className="text-lg font-semibold text-gray-900">Consultation</h3>
              </div>
              <p className="text-gray-600 text-sm mb-4">
                {isDemoMode 
                  ? 'Simulation de consultation avec des professionnels virtuels'
                  : 'Consultation réelle avec des professionnels de santé'
                }
              </p>
              <button 
                className={`w-full py-2 px-4 rounded-lg transition-colors ${
                  isDemoMode 
                    ? 'bg-gray-400 text-white cursor-not-allowed' 
                    : 'bg-green-600 text-white hover:bg-green-700'
                }`}
                disabled={isDemoMode}
              >
                {isDemoMode ? 'Non disponible' : 'Prendre RDV'}
              </button>
            </motion.div>

            {/* Pharmacie */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-all duration-300"
            >
              <div className="flex items-center space-x-3 mb-4">
                <HeartIcon className="w-8 h-8 text-orange-600" />
                <h3 className="text-lg font-semibold text-gray-900">Pharmacie</h3>
              </div>
              <p className="text-gray-600 text-sm mb-4">
                {isDemoMode 
                  ? 'Explorez le catalogue avec des produits simulés'
                  : 'Commandez vos médicaments et produits de santé'
                }
              </p>
              <button className="w-full bg-orange-600 text-white py-2 px-4 rounded-lg hover:bg-orange-700 transition-colors">
                {isDemoMode ? 'Explorer' : 'Commander'}
              </button>
            </motion.div>
          </div>
        </section>

        {/* Informations importantes */}
        <section className="mb-12">
          <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6">
            <div className="flex items-start space-x-3">
              <InformationCircleIcon className="w-6 h-6 text-yellow-600 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="text-lg font-semibold text-yellow-800 mb-2">
                  Information Importante
                </h3>
                <p className="text-yellow-700 text-sm">
                  {isDemoMode ? (
                    <>
                      En mode démonstration, toutes les données sont simulées et ne sont pas sauvegardées. 
                      Pour accéder aux fonctionnalités complètes et aux professionnels de santé, 
                      basculez vers le mode production.
                    </>
                  ) : (
                    <>
                      En mode production, vos données sont sauvegardées de manière sécurisée. 
                      Vous avez accès à tous les professionnels de santé et aux consultations réelles.
                    </>
                  )}
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
