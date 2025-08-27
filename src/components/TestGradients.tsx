'use client';

import { motion } from 'framer-motion';

const TestGradients: React.FC = () => {
  return (
    <div className="min-h-screen p-8 bg-gray-100">
      <div className="max-w-6xl mx-auto space-y-8">
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">
          🎨 Test des Nouveaux Dégradés AFRIQUADIS
        </h1>

        {/* Dégradés Inspirés des Images */}
        <div className="space-y-6">
          <h2 className="text-2xl font-semibold text-gray-700">🌟 Dégradés Inspirés des Images</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Dégradé Klook */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="bg-gradient-klook h-48 rounded-xl flex items-center justify-center text-white shadow-lg"
            >
              <div className="text-center">
                <h3 className="text-xl font-bold mb-2">Dégradé Klook</h3>
                <p className="text-sm opacity-90">Violet/Rose → Bleu</p>
                <p className="text-xs opacity-80 mt-2">bg-gradient-klook</p>
              </div>
            </motion.div>

            {/* Dégradé Experience */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="bg-gradient-experience h-48 rounded-xl flex items-center justify-center text-white shadow-lg"
            >
              <div className="text-center">
                <h3 className="text-xl font-bold mb-2">Dégradé Experience</h3>
                <p className="text-sm opacity-90">Bleu → Orange/Jaune</p>
                <p className="text-xs opacity-80 mt-2">bg-gradient-experience</p>
              </div>
            </motion.div>

            {/* Dégradé Mobile App */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="bg-gradient-mobile-app h-48 rounded-xl flex items-center justify-center text-white shadow-lg"
            >
              <div className="text-center">
                <h3 className="text-xl font-bold mb-2">Dégradé Mobile App</h3>
                <p className="text-sm opacity-90">Violet clair → Bleu foncé</p>
                <p className="text-xs opacity-80 mt-2">bg-gradient-mobile-app</p>
              </div>
            </motion.div>

            {/* Dégradé Modern UI */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="bg-gradient-modern-ui h-48 rounded-xl flex items-center justify-center text-white shadow-lg"
            >
              <div className="text-center">
                <h3 className="text-xl font-bold mb-2">Dégradé Modern UI</h3>
                <p className="text-sm opacity-90">Rose pastel → Bleu profond</p>
                <p className="text-xs opacity-80 mt-2">bg-gradient-modern-ui</p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Boutons avec Dégradés */}
        <div className="space-y-6">
          <h2 className="text-2xl font-semibold text-gray-700">🚀 Boutons avec Dégradés</h2>
          
          <div className="flex flex-wrap gap-4">
            <button className="btn-klook px-6 py-3 rounded-lg text-white font-semibold shadow-lg">
              Bouton Klook
            </button>
            <button className="btn-experience px-6 py-3 rounded-lg text-white font-semibold shadow-lg">
              Bouton Experience
            </button>
            <button className="btn-mobile-app px-6 py-3 rounded-lg text-white font-semibold shadow-lg">
              Bouton Mobile
            </button>
            <button className="btn-modern px-6 py-3 rounded-lg text-white font-semibold shadow-lg">
              Bouton Principal
            </button>
          </div>
        </div>

        {/* Sections avec Dégradés */}
        <div className="space-y-6">
          <h2 className="text-2xl font-semibold text-gray-700">📱 Sections avec Dégradés</h2>
          
          <div className="space-y-4">
            <section className="bg-gradient-klook p-8 rounded-xl text-white text-center shadow-lg">
              <h3 className="text-3xl font-bold mb-4">Section Klook</h3>
              <p className="text-lg opacity-90 mb-6">
                Interface moderne inspirée des meilleures applications mobiles
              </p>
              <button className="bg-white text-purple-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                Commencer
              </button>
            </section>

            <section className="bg-gradient-experience p-8 rounded-xl text-white text-center shadow-lg">
              <h3 className="text-3xl font-bold mb-4">Section Experience</h3>
              <p className="text-lg opacity-90 mb-6">
                Design inspiré des sites web les plus élégants
              </p>
              <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                Découvrir
              </button>
            </section>
          </div>
        </div>

        {/* Instructions */}
        <div className="bg-blue-50 p-6 rounded-xl border border-blue-200">
          <h3 className="text-lg font-semibold text-blue-800 mb-3">ℹ️ Instructions de Test</h3>
          <ul className="text-blue-700 space-y-2 text-sm">
            <li>• Vérifiez que les dégradés s'affichent correctement</li>
            <li>• Testez les effets de hover sur les cartes</li>
            <li>• Vérifiez que les boutons ont les bons dégradés</li>
            <li>• Testez la responsivité sur différentes tailles d'écran</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default TestGradients;
