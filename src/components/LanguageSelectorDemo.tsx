'use client';

import { useState } from 'react';
import LanguageSelector from './LanguageSelector';

const LanguageSelectorDemo: React.FC = () => {
  const [selectedLanguage, setSelectedLanguage] = useState('fr');
  const [currentLanguage, setCurrentLanguage] = useState<any>(null);

  const handleLanguageChange = (language: any) => {
    console.log('Langue sélectionnée:', language);
    setCurrentLanguage(language);
  };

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

        {/* Informations sur la langue sélectionnée */}
        <div className="bg-white rounded-xl p-6 shadow-lg">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Langue Actuellement Sélectionnée
          </h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <span className="font-medium">Code:</span> {selectedLanguage}
            </div>
            <div>
              <span className="font-medium">Nom:</span> {currentLanguage?.name || 'N/A'}
            </div>
            <div>
              <span className="font-medium">Nom natif:</span> {currentLanguage?.nativeName || 'N/A'}
            </div>
            <div>
              <span className="font-medium">Direction:</span> {currentLanguage?.direction || 'N/A'}
            </div>
          </div>
        </div>

        {/* Variante Header */}
        <div className="bg-white rounded-xl p-6 shadow-lg">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">Variante Header</h3>
          <div className="bg-gradient-to-r from-orange-500 to-blue-600 p-6 rounded-lg">
            <LanguageSelector
              value={selectedLanguage}
              onChange={setSelectedLanguage}
              variant="header"
              size="md"
              onLanguageChange={handleLanguageChange}
            />
          </div>
        </div>

        {/* Variante Standalone */}
        <div className="bg-white rounded-xl p-6 shadow-lg">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">Variante Standalone</h3>
          <LanguageSelector
            value={selectedLanguage}
            onChange={setSelectedLanguage}
            variant="standalone"
            size="md"
            onLanguageChange={handleLanguageChange}
          />
        </div>

        {/* Variante Dropdown */}
        <div className="bg-white rounded-xl p-6 shadow-lg">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">Variante Dropdown (Avancée)</h3>
          <LanguageSelector
            value={selectedLanguage}
            onChange={setSelectedLanguage}
            variant="dropdown"
            size="md"
            showFlags={true}
            showNativeNames={true}
            onLanguageChange={handleLanguageChange}
          />
        </div>

        {/* Variante Mobile */}
        <div className="bg-white rounded-xl p-6 shadow-lg">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">Variante Mobile</h3>
          <LanguageSelector
            value={selectedLanguage}
            onChange={setSelectedLanguage}
            variant="mobile"
            size="md"
            onLanguageChange={handleLanguageChange}
          />
        </div>

        {/* Variante Minimal */}
        <div className="bg-white rounded-xl p-6 shadow-lg">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">Variante Minimal</h3>
          <LanguageSelector
            value={selectedLanguage}
            onChange={setSelectedLanguage}
            variant="minimal"
            size="md"
            onLanguageChange={handleLanguageChange}
          />
        </div>

        {/* Différentes tailles */}
        <div className="bg-white rounded-xl p-6 shadow-lg">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">Différentes Tailles</h3>
          <div className="space-y-4">
            <div>
              <span className="font-medium text-sm text-gray-600">Petite (sm):</span>
              <LanguageSelector
                value={selectedLanguage}
                onChange={setSelectedLanguage}
                variant="standalone"
                size="sm"
                onLanguageChange={handleLanguageChange}
              />
            </div>
            <div>
              <span className="font-medium text-sm text-gray-600">Moyenne (md):</span>
              <LanguageSelector
                value={selectedLanguage}
                onChange={setSelectedLanguage}
                variant="standalone"
                size="md"
                onLanguageChange={handleLanguageChange}
              />
            </div>
            <div>
              <span className="font-medium text-sm text-gray-600">Grande (lg):</span>
              <LanguageSelector
                value={selectedLanguage}
                onChange={setSelectedLanguage}
                variant="standalone"
                size="lg"
                onLanguageChange={handleLanguageChange}
              />
            </div>
          </div>
        </div>

        {/* Options personnalisées */}
        <div className="bg-white rounded-xl p-6 shadow-lg">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">Options Personnalisées</h3>
          <div className="space-y-4">
            <div>
              <span className="font-medium text-sm text-gray-600">Sans drapeaux:</span>
              <LanguageSelector
                value={selectedLanguage}
                onChange={setSelectedLanguage}
                variant="standalone"
                showFlags={false}
                onLanguageChange={handleLanguageChange}
              />
            </div>
            <div>
              <span className="font-medium text-sm text-gray-600">Avec noms natifs:</span>
              <LanguageSelector
                value={selectedLanguage}
                onChange={setSelectedLanguage}
                variant="standalone"
                showNativeNames={true}
                onLanguageChange={handleLanguageChange}
              />
            </div>
          </div>
        </div>

        {/* État désactivé */}
        <div className="bg-white rounded-xl p-6 shadow-lg">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">État Désactivé</h3>
          <LanguageSelector
            value={selectedLanguage}
            onChange={setSelectedLanguage}
            variant="standalone"
            disabled={true}
            onLanguageChange={handleLanguageChange}
          />
        </div>

        {/* Code d'utilisation */}
        <div className="bg-gray-900 rounded-xl p-6 shadow-lg">
          <h3 className="text-xl font-semibold text-white mb-4">Code d'Utilisation</h3>
          <pre className="text-green-400 text-sm overflow-x-auto">
{`import LanguageSelector from '@/components/LanguageSelector';

// Utilisation de base
<LanguageSelector
  value={selectedLanguage}
  onChange={setSelectedLanguage}
  variant="standalone"
/>

// Avec toutes les options
<LanguageSelector
  value={selectedLanguage}
  onChange={setSelectedLanguage}
  variant="dropdown"
  size="lg"
  showFlags={true}
  showNativeNames={true}
  onLanguageChange={handleLanguageChange}
  className="custom-class"
  placeholder="Choisir une langue"
  disabled={false}
/>`}
          </pre>
        </div>
      </div>
    </div>
  );
};

export default LanguageSelectorDemo;
