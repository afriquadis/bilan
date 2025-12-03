'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface WireframeProps {
  title: string;
  description: string;
  children: React.ReactNode;
  device: 'mobile' | 'tablet' | 'desktop';
}

const Wireframe: React.FC<WireframeProps> = ({ title, description, children, device }) => {
  const deviceClasses = {
    mobile: 'w-80 h-[600px]',
    tablet: 'w-96 h-[700px]',
    desktop: 'w-full h-[500px]'
  };

  return (
    <div className="bg-gray-100 dark:bg-gray-800 rounded-2xl p-6 shadow-lg">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
          {title}
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-300">
          {description}
        </p>
      </div>
      
      <div className={`${deviceClasses[device]} mx-auto bg-white dark:bg-gray-900 rounded-xl shadow-inner border-2 border-gray-300 dark:border-gray-600 overflow-hidden`}>
        {children}
      </div>
    </div>
  );
};

// Composants de wireframe
const HeaderWireframe = () => (
  <div className="h-16 bg-gradient-to-r from-blue-500 to-orange-500 flex items-center justify-between px-4">
    <div className="flex items-center space-x-2">
      <div className="w-8 h-8 bg-white rounded-lg"></div>
      <div className="w-20 h-4 bg-white rounded"></div>
    </div>
    <div className="flex items-center space-x-2">
      <div className="w-6 h-6 bg-white rounded"></div>
      <div className="w-6 h-6 bg-white rounded"></div>
    </div>
  </div>
);

const MobileHeaderWireframe = () => (
  <div className="h-14 bg-gradient-to-r from-blue-500 to-orange-500 flex items-center justify-between px-3">
    <div className="flex items-center space-x-2">
      <div className="w-6 h-6 bg-white rounded"></div>
      <div className="w-16 h-3 bg-white rounded"></div>
    </div>
    <div className="w-6 h-6 bg-white rounded"></div>
  </div>
);

const NavigationWireframe = () => (
  <div className="h-12 bg-gray-100 dark:bg-gray-700 flex items-center justify-center space-x-8">
    {[1, 2, 3, 4].map(i => (
      <div key={i} className="w-16 h-4 bg-gray-400 dark:bg-gray-500 rounded"></div>
    ))}
  </div>
);

const MobileNavigationWireframe = () => (
  <div className="bg-gray-100 dark:bg-gray-700 p-4 space-y-2">
    {[1, 2, 3, 4, 5].map(i => (
      <div key={i} className="w-full h-8 bg-gray-400 dark:bg-gray-500 rounded"></div>
    ))}
  </div>
);

const HeroWireframe = () => (
  <div className="p-6 space-y-4">
    <div className="w-32 h-6 bg-blue-200 dark:bg-blue-800 rounded"></div>
    <div className="space-y-2">
      <div className="w-full h-8 bg-gray-300 dark:bg-gray-600 rounded"></div>
      <div className="w-3/4 h-8 bg-gray-300 dark:bg-gray-600 rounded"></div>
    </div>
    <div className="w-full h-4 bg-gray-200 dark:bg-gray-700 rounded"></div>
    <div className="w-2/3 h-4 bg-gray-200 dark:bg-gray-700 rounded"></div>
    <div className="flex space-x-3">
      <div className="w-24 h-10 bg-blue-500 rounded"></div>
      <div className="w-20 h-10 bg-gray-300 dark:bg-gray-600 rounded"></div>
    </div>
  </div>
);

const MobileHeroWireframe = () => (
  <div className="p-4 space-y-3">
    <div className="w-24 h-4 bg-blue-200 dark:bg-blue-800 rounded"></div>
    <div className="space-y-2">
      <div className="w-full h-6 bg-gray-300 dark:bg-gray-600 rounded"></div>
      <div className="w-2/3 h-6 bg-gray-300 dark:bg-gray-600 rounded"></div>
    </div>
    <div className="w-full h-3 bg-gray-200 dark:bg-gray-700 rounded"></div>
    <div className="w-3/4 h-3 bg-gray-200 dark:bg-gray-700 rounded"></div>
    <div className="flex space-x-2">
      <div className="w-20 h-8 bg-blue-500 rounded"></div>
      <div className="w-16 h-8 bg-gray-300 dark:bg-gray-600 rounded"></div>
    </div>
  </div>
);

const FeaturesWireframe = () => (
  <div className="p-6">
    <div className="text-center mb-6">
      <div className="w-48 h-6 bg-gray-300 dark:bg-gray-600 rounded mx-auto mb-2"></div>
      <div className="w-64 h-4 bg-gray-200 dark:bg-gray-700 rounded mx-auto"></div>
    </div>
    <div className="grid grid-cols-2 gap-4">
      {[1, 2, 3, 4].map(i => (
        <div key={i} className="bg-gray-100 dark:bg-gray-800 rounded-lg p-4 space-y-2">
          <div className="w-8 h-8 bg-blue-500 rounded mx-auto"></div>
          <div className="w-full h-4 bg-gray-300 dark:bg-gray-600 rounded"></div>
          <div className="w-full h-3 bg-gray-200 dark:bg-gray-700 rounded"></div>
          <div className="w-3/4 h-3 bg-gray-200 dark:bg-gray-700 rounded"></div>
        </div>
      ))}
    </div>
  </div>
);

const MobileFeaturesWireframe = () => (
  <div className="p-4">
    <div className="text-center mb-4">
      <div className="w-32 h-5 bg-gray-300 dark:bg-gray-600 rounded mx-auto mb-2"></div>
      <div className="w-40 h-3 bg-gray-200 dark:bg-gray-700 rounded mx-auto"></div>
    </div>
    <div className="space-y-3">
      {[1, 2, 3, 4].map(i => (
        <div key={i} className="bg-gray-100 dark:bg-gray-800 rounded-lg p-3 space-y-2">
          <div className="flex items-center space-x-3">
            <div className="w-6 h-6 bg-blue-500 rounded"></div>
            <div className="w-24 h-4 bg-gray-300 dark:bg-gray-600 rounded"></div>
          </div>
          <div className="w-full h-3 bg-gray-200 dark:bg-gray-700 rounded"></div>
          <div className="w-2/3 h-3 bg-gray-200 dark:bg-gray-700 rounded"></div>
        </div>
      ))}
    </div>
  </div>
);

const FooterWireframe = () => (
  <div className="bg-gray-800 text-white p-6 space-y-4">
    <div className="flex items-center space-x-2 mb-4">
      <div className="w-8 h-8 bg-white rounded-lg"></div>
      <div className="w-20 h-4 bg-white rounded"></div>
    </div>
    <div className="grid grid-cols-4 gap-4">
      {[1, 2, 3, 4].map(i => (
        <div key={i} className="space-y-2">
          <div className="w-16 h-4 bg-gray-400 rounded"></div>
          <div className="space-y-1">
            {[1, 2, 3, 4].map(j => (
              <div key={j} className="w-12 h-3 bg-gray-500 rounded"></div>
            ))}
          </div>
        </div>
      ))}
    </div>
  </div>
);

const MobileFooterWireframe = () => (
  <div className="bg-gray-800 text-white p-4 space-y-3">
    <div className="flex items-center space-x-2 mb-3">
      <div className="w-6 h-6 bg-white rounded"></div>
      <div className="w-16 h-3 bg-white rounded"></div>
    </div>
    <div className="space-y-2">
      {[1, 2, 3, 4].map(i => (
        <div key={i} className="space-y-1">
          <div className="w-20 h-3 bg-gray-400 rounded"></div>
          <div className="space-y-1">
            {[1, 2, 3].map(j => (
              <div key={j} className="w-16 h-2 bg-gray-500 rounded"></div>
            ))}
          </div>
        </div>
      ))}
    </div>
  </div>
);

// Page de démonstration des wireframes
const WireframesPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
      <div className="container-responsive">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Wireframes Responsive AFRIQUADIS
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Découvrez les maquettes de notre application adaptée à tous les appareils : 
            mobile, tablette et desktop.
          </p>
        </div>

        <div className="space-y-16">
          {/* Page d'accueil */}
          <section>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
              Page d'Accueil
            </h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <Wireframe
                title="Mobile (320px)"
                description="Interface optimisée pour les smartphones"
                device="mobile"
              >
                <MobileHeaderWireframe />
                <MobileHeroWireframe />
                <MobileFeaturesWireframe />
                <MobileFooterWireframe />
              </Wireframe>

              <Wireframe
                title="Tablette (768px)"
                description="Design adapté aux écrans moyens"
                device="tablet"
              >
                <HeaderWireframe />
                <HeroWireframe />
                <FeaturesWireframe />
                <FooterWireframe />
              </Wireframe>

              <Wireframe
                title="Desktop (1024px+)"
                description="Expérience complète sur grand écran"
                device="desktop"
              >
                <div className="h-full flex flex-col">
                  <HeaderWireframe />
                  <NavigationWireframe />
                  <div className="flex-1 p-6">
                    <HeroWireframe />
                    <FeaturesWireframe />
                  </div>
                  <FooterWireframe />
                </div>
              </Wireframe>
            </div>
          </section>

          {/* Page de diagnostic */}
          <section>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
              Page de Diagnostic IA
            </h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <Wireframe
                title="Mobile"
                description="Formulaire de symptômes optimisé"
                device="mobile"
              >
                <MobileHeaderWireframe />
                <div className="p-4 space-y-4">
                  <div className="w-full h-6 bg-gray-300 dark:bg-gray-600 rounded"></div>
                  <div className="space-y-3">
                    {[1, 2, 3, 4].map(i => (
                      <div key={i} className="w-full h-12 bg-gray-200 dark:bg-gray-700 rounded-lg"></div>
                    ))}
                  </div>
                  <div className="w-full h-10 bg-blue-500 rounded-lg"></div>
                </div>
                <MobileFooterWireframe />
              </Wireframe>

              <Wireframe
                title="Tablette"
                description="Interface élargie avec plus d'options"
                device="tablet"
              >
                <HeaderWireframe />
                <div className="p-6 space-y-6">
                  <div className="w-full h-8 bg-gray-300 dark:bg-gray-600 rounded"></div>
                  <div className="grid grid-cols-2 gap-4">
                    {[1, 2, 3, 4].map(i => (
                      <div key={i} className="w-full h-16 bg-gray-200 dark:bg-gray-700 rounded-lg"></div>
                    ))}
                  </div>
                  <div className="w-full h-12 bg-blue-500 rounded-lg"></div>
                </div>
                <FooterWireframe />
              </Wireframe>

              <Wireframe
                title="Desktop"
                description="Expérience complète avec sidebar"
                device="desktop"
              >
                <div className="h-full flex">
                  <div className="w-1/4 bg-gray-100 dark:bg-gray-800 p-4 space-y-3">
                    {[1, 2, 3, 4, 5].map(i => (
                      <div key={i} className="w-full h-8 bg-gray-300 dark:bg-gray-600 rounded"></div>
                    ))}
                  </div>
                  <div className="flex-1 p-6 space-y-6">
                    <div className="w-full h-8 bg-gray-300 dark:bg-gray-600 rounded"></div>
                    <div className="grid grid-cols-3 gap-4">
                      {[1, 2, 3, 4, 5, 6].map(i => (
                        <div key={i} className="w-full h-20 bg-gray-200 dark:bg-gray-700 rounded-lg"></div>
                      ))}
                    </div>
                    <div className="w-full h-12 bg-blue-500 rounded-lg"></div>
                  </div>
                </div>
              </Wireframe>
            </div>
          </section>

          {/* Palette de couleurs */}
          <section>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
              Palette de Couleurs
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Couleurs principales */}
              <div className="card card-body">
                <h3 className="text-lg font-semibold mb-4">Couleurs Principales</h3>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-blue-500 rounded"></div>
                    <span className="text-sm">Bleu Principal</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-orange-500 rounded"></div>
                    <span className="text-sm">Orange Secondaire</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-gray-500 rounded"></div>
                    <span className="text-sm">Gris Neutre</span>
                  </div>
                </div>
              </div>

              {/* Couleurs de statut */}
              <div className="card card-body">
                <h3 className="text-lg font-semibold mb-4">Statuts</h3>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-green-500 rounded"></div>
                    <span className="text-sm">Succès</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-yellow-500 rounded"></div>
                    <span className="text-sm">Attention</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-red-500 rounded"></div>
                    <span className="text-sm">Erreur</span>
                  </div>
                </div>
              </div>

              {/* Gradients */}
              <div className="card card-body">
                <h3 className="text-lg font-semibold mb-4">Gradients</h3>
                <div className="space-y-3">
                  <div className="w-full h-8 bg-gradient-to-r from-blue-500 to-blue-600 rounded"></div>
                  <div className="w-full h-8 bg-gradient-to-r from-orange-500 to-orange-600 rounded"></div>
                  <div className="w-full h-8 bg-gradient-to-r from-blue-500 to-orange-500 rounded"></div>
                </div>
              </div>

              {/* Typographie */}
              <div className="card card-body">
                <h3 className="text-lg font-semibold mb-4">Typographie</h3>
                <div className="space-y-3">
                  <div className="text-2xl font-bold">Titre Principal</div>
                  <div className="text-lg font-semibold">Sous-titre</div>
                  <div className="text-base">Texte normal</div>
                  <div className="text-sm text-gray-600">Texte secondaire</div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default WireframesPage;
