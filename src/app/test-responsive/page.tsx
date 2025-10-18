'use client';

import { useState } from 'react';
import { 
  DevicePhoneMobileIcon,
  ComputerDesktopIcon,
  DeviceTabletIcon,
  EyeIcon,
  EyeSlashIcon
} from '@heroicons/react/24/outline';

export default function TestResponsivePage() {
  const [currentView, setCurrentView] = useState<'mobile' | 'tablet' | 'desktop'>('mobile');
  const [showGrid, setShowGrid] = useState(false);

  const viewportSizes = {
    mobile: 'max-w-sm',
    tablet: 'max-w-md',
    desktop: 'max-w-4xl'
  };

  const viewportIcons = {
    mobile: DevicePhoneMobileIcon,
    tablet: DeviceTabletIcon,
    desktop: ComputerDesktopIcon
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-50 to-neutral-100 pt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* En-tête */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-4 bg-gradient-to-r from-orange-600 to-blue-600 bg-clip-text text-transparent">
            Test Affichage Responsive
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Testez l'affichage de votre application sur différents appareils. 
            Utilisez les boutons ci-dessous pour simuler différentes tailles d'écran.
          </p>
        </div>

        {/* Contrôles de vue */}
        <div className="bg-white rounded-2xl shadow-xl p-6 mb-8">
          <div className="flex flex-wrap items-center justify-center gap-4">
            {(['mobile', 'tablet', 'desktop'] as const).map((view) => {
              const Icon = viewportIcons[view];
              return (
                <button
                  key={view}
                  onClick={() => setCurrentView(view)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all ${
                    currentView === view
                      ? 'bg-gradient-to-r from-orange-500 to-blue-600 text-white shadow-lg'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="capitalize">{view}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-4 text-center">
            <button
              onClick={() => setShowGrid(!showGrid)}
              className="flex items-center space-x-2 mx-auto px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
            >
              {showGrid ? <EyeSlashIcon className="w-4 h-4" /> : <EyeIcon className="w-4 h-4" />}
              <span>{showGrid ? 'Masquer' : 'Afficher'} la grille</span>
            </button>
          </div>
        </div>

        {/* Simulateur de viewport */}
        <div className="flex justify-center">
          <div className={`${viewportSizes[currentView]} w-full transition-all duration-300`}>
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
              {/* Barre de titre du simulateur */}
              <div className="bg-gray-800 text-white px-4 py-2 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <DevicePhoneMobileIcon className="w-4 h-4" />
                  <span className="text-sm font-medium capitalize">{currentView}</span>
                </div>
                <div className="flex space-x-1">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                </div>
              </div>

              {/* Contenu simulé */}
              <div className="p-6">
                {/* Navigation simulée */}
                <nav className="bg-gradient-to-r from-orange-500 to-blue-600 rounded-lg p-4 mb-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                        <span className="text-white font-bold text-sm">A</span>
                      </div>
                      <span className="text-white font-semibold">AFRIQUADIS</span>
                    </div>
                    <button 
                      title="Menu de navigation"
                      className="text-white/80 hover:text-white"
                    >
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                      </svg>
                    </button>
                  </div>
                </nav>

                {/* Grille de test */}
                {showGrid && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                    {Array.from({ length: 6 }).map((_, i) => (
                      <div
                        key={i}
                        className="bg-gray-100 rounded-lg p-4 text-center border-2 border-dashed border-gray-300"
                      >
                        <div className="text-2xl font-bold text-gray-400 mb-2">{i + 1}</div>
                        <div className="text-xs text-gray-500">Colonne {i + 1}</div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Carte de produit simulée */}
                <div className="bg-gray-50 rounded-lg p-4 mb-6">
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-orange-400 to-blue-500 rounded-lg flex items-center justify-center">
                      <span className="text-white font-bold text-lg">K</span>
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900">Kit Hypertension AFRIQUADIS</h3>
                      <p className="text-sm text-gray-600">Traitement naturel de l'hypertension</p>
                      <p className="text-lg font-bold text-orange-600">65 000 FCFA</p>
                    </div>
                  </div>
                </div>

                {/* Formulaire simulé */}
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Nom complet
                    </label>
                    <input
                      type="text"
                      placeholder="Votre nom"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      placeholder="votre@email.com"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    />
                  </div>

                  <button className="w-full bg-gradient-to-r from-orange-500 to-blue-600 text-white py-3 rounded-lg font-semibold hover:from-orange-600 hover:to-blue-700 transition-all">
                    Envoyer
                  </button>
                </div>

                {/* Texte de test pour le responsive */}
                <div className="mt-6 text-center">
                  <p className="text-sm text-gray-600">
                    Taille actuelle: <span className="font-semibold">{currentView}</span>
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    Largeur: {currentView === 'mobile' ? '375px' : currentView === 'tablet' ? '768px' : '1200px'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Instructions */}
        <div className="mt-8 bg-white rounded-2xl shadow-xl p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Instructions de test</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-medium text-gray-900 mb-2">Test Mobile</h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Vérifiez que les éléments s'empilent correctement</li>
                <li>• Testez la lisibilité du texte</li>
                <li>• Vérifiez la taille des boutons (min 44px)</li>
                <li>• Testez la navigation tactile</li>
              </ul>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 mb-2">Test Tablet</h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Vérifiez l'adaptation de la grille</li>
                <li>• Testez l'espacement des éléments</li>
                <li>• Vérifiez la navigation horizontale</li>
                <li>• Testez les formulaires</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
