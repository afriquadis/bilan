'use client';

import LanguageSelector from './LanguageSelector';
import { useLanguage } from '@/hooks/useLanguage';

const LanguageSelectorDemo: React.FC = () => {
  const { language } = useLanguage();

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-blue-50 p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Démonstration du Sélecteur de Langue
          </h1>
          <p className="text-lg text-gray-600">
            Testez toutes les variantes du composant LanguageSelector
          </p>
        </div>

        {/* Langue courante (depuis le contexte) */}
        <div className="bg-white rounded-xl p-6 shadow-lg">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Langue actuelle
          </h2>
          <p className="text-gray-700">{language}</p>
        </div>

        {/* Variante Header */}
        <div className="bg-white rounded-xl p-6 shadow-lg">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">Variante Header</h3>
          <div className="bg-gradient-to-r from-orange-500 to-blue-600 p-6 rounded-lg">
            <LanguageSelector variant="header" />
          </div>
        </div>

        {/* Variante Standalone */}
        <div className="bg-white rounded-xl p-6 shadow-lg">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">Variante Dropdown</h3>
          <LanguageSelector variant="dropdown" />
        </div>

        {/* Variante Dropdown */}
        <div className="bg-white rounded-xl p-6 shadow-lg">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">Variante Mobile</h3>
          <LanguageSelector variant="mobile" />
        </div>
        {/* Code d'utilisation */}
        <div className="bg-gray-900 rounded-xl p-6 shadow-lg">
          <h3 className="text-xl font-semibold text-white mb-4">Code d'Utilisation</h3>
          <pre className="text-green-400 text-sm overflow-x-auto">
{`import LanguageSelector from '@/components/LanguageSelector';

// Header
<LanguageSelector variant="header" />

// Dropdown
<LanguageSelector variant="dropdown" />

// Mobile
<LanguageSelector variant="mobile" />`}
          </pre>
        </div>
      </div>
    </div>
  );
};

export default LanguageSelectorDemo;
