'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

const GradientDemo: React.FC = () => {
  const [selectedGradient, setSelectedGradient] = useState('klook');

  const gradients = {
    // 🌟 NOUVEAUX DÉGRADÉS INSPIRÉS DES IMAGES PARTAGÉES 🌟
    klook: { name: '🌟 Klook (Violet/Rose → Bleu)', class: 'bg-gradient-klook', description: 'Inspiré de la première image - dégradé violet/rose vers bleu' },
    experience: { name: '🌟 Experience (Bleu → Orange/Jaune)', class: 'bg-gradient-experience', description: 'Inspiré de la seconde image - dégradé bleu vers orange/jaune' },
    'mobile-app': { name: '🌟 Mobile App (Violet clair → Bleu foncé)', class: 'bg-gradient-mobile-app', description: 'Violet clair vers bleu foncé pour applications mobiles' },
    'modern-ui': { name: '🌟 Modern UI (Rose pastel → Bleu profond)', class: 'bg-gradient-modern-ui', description: 'Rose pastel vers bleu profond pour interfaces modernes' },
    'sunset-mobile': { name: '🌟 Sunset Mobile (Orange → Bleu)', class: 'bg-gradient-sunset-mobile', description: 'Orange chaud vers bleu froid pour mobile' },
    'aurora-mobile': { name: '🌟 Aurora Mobile (Vert → Bleu)', class: 'bg-gradient-aurora-mobile', description: 'Vert émeraude vers bleu royal' },
    'ocean-deep': { name: '🌟 Ocean Deep (Bleu océan → Bleu nuit)', class: 'bg-gradient-ocean-deep', description: 'Bleu océan vers bleu nuit profond' },
    'fire-warm': { name: '🌟 Fire Warm (Jaune → Rouge)', class: 'bg-gradient-fire-warm', description: 'Jaune doré vers rouge chaud' },
    'forest-fresh': { name: '🌟 Forest Fresh (Vert clair → Vert forêt)', class: 'bg-gradient-forest-fresh', description: 'Vert clair vers vert forêt naturel' },
    'glass-modern': { name: '🌟 Glass Modern (Transparent → Blanc)', class: 'bg-gradient-glass-modern', description: 'Transparent vers blanc translucide' },
    
    // Dégradés Orange-Bleu (existants)
    hero: { name: 'Hero (Orange-Bleu)', class: 'bg-gradient-hero', description: 'Dégradé principal orange vers bleu' },
    card: { name: 'Card (Orange-Bleu)', class: 'bg-gradient-card', description: 'Dégradé pour cartes et composants' },
    section: { name: 'Section (Orange-Bleu)', class: 'bg-gradient-section', description: 'Dégradé pour sections de contenu' },
    
    // Dégradés Verts
    green: { name: 'Vert', class: 'bg-gradient-green', description: 'Vert professionnel et apaisant' },
    emerald: { name: 'Émeraude', class: 'bg-gradient-emerald', description: 'Émeraude élégant et moderne' },
    teal: { name: 'Teal', class: 'bg-gradient-teal', description: 'Teal sophistiqué et équilibré' },
    
    // Dégradés Violets
    purple: { name: 'Violet', class: 'bg-gradient-purple', description: 'Violet royal et mystérieux' },
    violet: { name: 'Violet', class: 'bg-gradient-violet', description: 'Violet moderne et créatif' },
    indigo: { name: 'Indigo', class: 'bg-gradient-indigo', description: 'Indigo profond et professionnel' },
    
    // Dégradés Roses
    pink: { name: 'Rose', class: 'bg-gradient-pink', description: 'Rose doux et féminin' },
    rose: { name: 'Rose', class: 'bg-gradient-rose', description: 'Rose vif et énergique' },
    fuchsia: { name: 'Fuchsia', class: 'bg-gradient-fuchsia', description: 'Fuchsia audacieux et moderne' },
    
    // Dégradés Jaunes/Oranges
    yellow: { name: 'Jaune', class: 'bg-gradient-yellow', description: 'Jaune chaleureux et optimiste' },
    amber: { name: 'Ambre', class: 'bg-gradient-amber', description: 'Ambre doré et luxueux' },
    'orange-warm': { name: 'Orange Chaud', class: 'bg-gradient-orange-warm', description: 'Orange chaud et accueillant' },
    
    // Dégradés Bleus
    'blue-light': { name: 'Bleu Clair', class: 'bg-gradient-blue-light', description: 'Bleu clair et apaisant' },
    'blue-dark': { name: 'Bleu Foncé', class: 'bg-gradient-blue-dark', description: 'Bleu foncé et professionnel' },
    cyan: { name: 'Cyan', class: 'bg-gradient-cyan', description: 'Cyan moderne et technologique' },
    
    // Dégradés Multi-couleurs
    sunset: { name: 'Coucher de Soleil', class: 'bg-gradient-sunset', description: 'Coucher de soleil multicolore' },
    aurora: { name: 'Aurore', class: 'bg-gradient-aurora', description: 'Aurore boréale spectaculaire' },
    ocean: { name: 'Océan', class: 'bg-gradient-ocean', description: 'Océan profond et mystérieux' },
    fire: { name: 'Feu', class: 'bg-gradient-fire', description: 'Feu chaleureux et énergique' },
    forest: { name: 'Forêt', class: 'bg-gradient-forest', description: 'Forêt naturelle et apaisante' },
    
    // Dégradés Subtils
    neutral: { name: 'Neutre', class: 'bg-gradient-neutral', description: 'Neutre élégant et discret' },
    warm: { name: 'Chaud', class: 'bg-gradient-warm', description: 'Chaud et accueillant' },
    cool: { name: 'Froid', class: 'bg-gradient-cool', description: 'Froid et moderne' },
    
    // Dégradés avec Transparence
    glass: { name: 'Verre', class: 'bg-gradient-glass', description: 'Effet verre subtil' },
    'overlay-colorful': { name: 'Overlay Coloré', class: 'bg-gradient-overlay-colorful', description: 'Overlay coloré transparent' },
  };

  const gradientCategories = {
    '🌟 Inspirés des Images': ['klook', 'experience', 'mobile-app', 'modern-ui', 'sunset-mobile', 'aurora-mobile', 'ocean-deep', 'fire-warm', 'forest-fresh', 'glass-modern'],
    'Orange-Bleu': ['hero', 'card', 'section'],
    'Verts': ['green', 'emerald', 'teal'],
    'Violets': ['purple', 'violet', 'indigo'],
    'Roses': ['pink', 'rose', 'fuchsia'],
    'Jaunes/Oranges': ['yellow', 'amber', 'orange-warm'],
    'Bleus': ['blue-light', 'blue-dark', 'cyan'],
    'Multi-couleurs': ['sunset', 'aurora', 'ocean', 'fire', 'forest'],
    'Subtils': ['neutral', 'warm', 'cool'],
    'Transparence': ['glass', 'overlay-colorful'],
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            🌈 Galerie de Dégradés AFRIQUADIS - Inspirés des Images
          </h1>
          <p className="text-lg text-gray-600">
            Découvrez nos nouveaux dégradés inspirés des designs modernes que vous avez partagés
          </p>
        </div>

        {/* Sélecteur de dégradé */}
        <div className="bg-white rounded-xl p-6 shadow-lg">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Sélectionner un Dégradé
          </h2>
          <select
            value={selectedGradient}
            onChange={(e) => setSelectedGradient(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
            aria-label="Sélectionner un dégradé"
            title="Sélectionner un dégradé"
          >
            {Object.entries(gradients).map(([key, gradient]) => (
              <option key={key} value={key}>
                {gradient.name}
              </option>
            ))}
          </select>
        </div>

        {/* Prévisualisation du dégradé sélectionné */}
        <div className="bg-white rounded-xl p-6 shadow-lg">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Prévisualisation
          </h2>
          <div className={`h-64 rounded-xl ${gradients[selectedGradient as keyof typeof gradients].class} flex items-center justify-center`}>
            <div className="text-center text-white">
              <h3 className="text-2xl font-bold mb-2">
                {gradients[selectedGradient as keyof typeof gradients].name}
              </h3>
              <p className="text-lg opacity-90 mb-2">
                {gradients[selectedGradient as keyof typeof gradients].description}
              </p>
              <p className="text-sm opacity-80">
                Classe: {gradients[selectedGradient as keyof typeof gradients].class}
              </p>
            </div>
          </div>
        </div>

        {/* Galerie par catégories */}
        <div className="space-y-8">
          {Object.entries(gradientCategories).map(([category, gradientKeys]) => (
            <div key={category} className="bg-white rounded-xl p-6 shadow-lg">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">
                {category}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {gradientKeys.map((gradientKey) => {
                  const gradient = gradients[gradientKey as keyof typeof gradients];
                  return (
                    <motion.div
                      key={gradientKey}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className={`h-32 rounded-lg ${gradient.class} cursor-pointer flex items-center justify-center transition-all duration-300`}
                      onClick={() => setSelectedGradient(gradientKey)}
                    >
                      <div className="text-center text-white p-2">
                        <h4 className="font-semibold text-sm">
                          {gradient.name.replace('🌟 ', '')}
                        </h4>
                        <p className="text-xs opacity-80 mt-1 text-center">
                          {gradient.description}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Exemples d'utilisation avec nouveaux dégradés */}
        <div className="bg-white rounded-xl p-6 shadow-lg">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Exemples d'Utilisation - Dégradés Inspirés des Images
          </h2>
          <div className="space-y-6">
            {/* Boutons avec nouveaux dégradés */}
            <div>
              <h3 className="text-lg font-medium text-gray-700 mb-3">Boutons avec Dégradés Inspirés</h3>
              <div className="flex flex-wrap gap-3">
                <button className="btn-klook px-6 py-3 rounded-lg text-white font-semibold">
                  Bouton Klook
                </button>
                <button className="btn-experience px-6 py-3 rounded-lg text-white font-semibold">
                  Bouton Experience
                </button>
                <button className="btn-mobile-app px-6 py-3 rounded-lg text-white font-semibold">
                  Bouton Mobile
                </button>
                <button className="btn-modern px-6 py-3 rounded-lg text-white font-semibold">
                  Bouton Principal
                </button>
                <button className="btn-sunset px-6 py-3 rounded-lg text-white font-semibold">
                  Bouton Sunset
                </button>
              </div>
            </div>

            {/* Cards avec nouveaux dégradés */}
            <div>
              <h3 className="text-lg font-medium text-gray-700 mb-3">Cards avec Dégradés Inspirés</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="bg-gradient-klook p-6 rounded-xl text-white">
                  <h4 className="font-semibold mb-2">Card Klook</h4>
                  <p className="text-sm opacity-90">Inspiré de la première image - violet/rose vers bleu</p>
                </div>
                <div className="bg-gradient-experience p-6 rounded-xl text-white">
                  <h4 className="font-semibold mb-2">Card Experience</h4>
                  <p className="text-sm opacity-90">Inspiré de la seconde image - bleu vers orange/jaune</p>
                </div>
                <div className="bg-gradient-mobile-app p-6 rounded-xl text-white">
                  <h4 className="font-semibold mb-2">Card Mobile App</h4>
                  <p className="text-sm opacity-90">Violet clair vers bleu foncé pour mobile</p>
                </div>
              </div>
            </div>

            {/* Sections avec nouveaux dégradés */}
            <div>
              <h3 className="text-lg font-medium text-gray-700 mb-3">Sections avec Dégradés Inspirés</h3>
              <div className="space-y-4">
                <div className="bg-gradient-klook p-8 rounded-xl text-white text-center">
                  <h3 className="text-2xl font-bold mb-4">Section Klook</h3>
                  <p className="text-lg opacity-90">
                    Parfaite pour les applications mobiles avec dégradé violet/rose vers bleu
                  </p>
                </div>
                <div className="bg-gradient-experience p-8 rounded-xl text-white text-center">
                  <h3 className="text-2xl font-bold mb-4">Section Experience</h3>
                  <p className="text-lg opacity-90">
                    Idéale pour les sites web avec dégradé bleu vers orange/jaune
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Code d'utilisation */}
        <div className="bg-gray-900 rounded-xl p-6 shadow-lg">
          <h2 className="text-2xl font-semibold text-white mb-4">
            Code d'Utilisation - Dégradés Inspirés
          </h2>
          <pre className="text-green-400 text-sm overflow-x-auto">
{`// 🌟 NOUVEAUX DÉGRADÉS INSPIRÉS DES IMAGES PARTAGÉES 🌟

// Dégradé Klook - Violet/Rose vers Bleu (première image)
<div className="bg-gradient-klook">Section Klook</div>

// Dégradé Experience - Bleu vers Orange/Jaune (seconde image)
<div className="bg-gradient-experience">Section Experience</div>

// Dégradé Mobile App - Violet clair vers Bleu foncé
<div className="bg-gradient-mobile-app">Application Mobile</div>

// Dégradé Modern UI - Rose pastel vers Bleu profond
<div className="bg-gradient-modern-ui">Interface Moderne</div>

// Dégradé Sunset Mobile - Orange chaud vers Bleu froid
<div className="bg-gradient-sunset-mobile">Coucher de Soleil Mobile</div>

// Boutons avec nouveaux dégradés
<button className="btn-klook">Bouton Klook</button>
<button className="btn-experience">Bouton Experience</button>
<button className="btn-mobile-app">Bouton Mobile</button>

// Avec animations
<div className="bg-gradient-klook animate-gradient-flow">
  Dégradé Klook Animé
</div>

// Dégradés personnalisés avec Tailwind
<div className="bg-gradient-to-r from-purple-400 via-pink-500 to-blue-600">
  Dégradé Personnalisé
</div>`}
          </pre>
        </div>
      </div>
    </div>
  );
};

export default GradientDemo;
