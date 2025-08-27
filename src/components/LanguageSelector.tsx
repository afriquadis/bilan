'use client';

import { useState, useEffect } from 'react';
import { GlobeAltIcon, ChevronDownIcon } from '@heroicons/react/24/outline';
import { motion, AnimatePresence } from 'framer-motion';

interface Language {
  code: string;
  name: string;
  flag: string;
  nativeName?: string;
  direction?: 'ltr' | 'rtl';
}

interface LanguageSelectorProps {
  value: string;
  onChange: (language: string) => void;
  className?: string;
  variant?: 'header' | 'mobile' | 'standalone' | 'dropdown' | 'minimal';
  size?: 'sm' | 'md' | 'lg';
  showFlags?: boolean;
  showNativeNames?: boolean;
  placeholder?: string;
  disabled?: boolean;
  onLanguageChange?: (language: Language) => void;
}

const LanguageSelector: React.FC<LanguageSelectorProps> = ({ 
  value, 
  onChange, 
  className = '',
  variant = 'standalone',
  size = 'md',
  showFlags = true,
  showNativeNames = false,
  placeholder = 'Sélectionner la langue',
  disabled = false,
  onLanguageChange
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const languages: Language[] = [
    { 
      code: 'fr', 
      name: 'Français', 
      flag: '🇫🇷', 
      nativeName: 'Français',
      direction: 'ltr'
    },
    { 
      code: 'en', 
      name: 'English', 
      flag: '🇬🇧', 
      nativeName: 'English',
      direction: 'ltr'
    },
    { 
      code: 'es', 
      name: 'Español', 
      flag: '🇪🇸', 
      nativeName: 'Español',
      direction: 'ltr'
    },
    { 
      code: 'ar', 
      name: 'العربية', 
      flag: '🇸🇦', 
      nativeName: 'العربية',
      direction: 'rtl'
    },
    { 
      code: 'sw', 
      name: 'Kiswahili', 
      flag: '🇹🇿', 
      nativeName: 'Kiswahili',
      direction: 'ltr'
    },
    { 
      code: 'pt', 
      name: 'Português', 
      flag: '🇵🇹', 
      nativeName: 'Português',
      direction: 'ltr'
    }
  ];

  const getCurrentLanguage = (): Language => {
    return languages.find(lang => lang.code === value) || languages[0];
  };

  const filteredLanguages = languages.filter(lang =>
    lang.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    lang.nativeName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    lang.code.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleLanguageSelect = (languageCode: string) => {
    onChange(languageCode);
    const selectedLanguage = languages.find(lang => lang.code === languageCode);
    if (selectedLanguage && onLanguageChange) {
      onLanguageChange(selectedLanguage);
    }
    setIsOpen(false);
    setSearchQuery('');
  };

  const sizeClasses = {
    sm: 'text-xs px-2 py-1',
    md: 'text-sm px-3 py-2',
    lg: 'text-base px-4 py-3'
  };

  const baseClasses = {
    header: `language-selector appearance-none pr-8 pl-3 ${sizeClasses[size]} font-medium bg-transparent text-white/90 border border-white/20 rounded-lg hover:border-white/40 transition-all duration-300`,
    mobile: `w-full ${sizeClasses[size]} border border-gray-300 rounded-md bg-white`,
    standalone: `${sizeClasses[size]} border border-gray-300 rounded-lg font-medium bg-white/90 backdrop-blur-sm hover:border-orange-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition-all duration-300`,
    dropdown: `${sizeClasses[size]} border border-gray-300 rounded-lg font-medium bg-white hover:border-orange-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition-all duration-300 cursor-pointer`,
    minimal: `${sizeClasses[size]} bg-transparent border-none hover:bg-gray-100 rounded-lg transition-all duration-300 cursor-pointer`
  };

  const currentLanguage = getCurrentLanguage();

  // Gestion du clic en dehors pour fermer le dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Element;
      if (!target.closest('.language-selector-container')) {
        setIsOpen(false);
        setSearchQuery('');
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Variante dropdown avancée
  if (variant === 'dropdown') {
    return (
      <div className={`language-selector-container relative ${className}`}>
        <button
          onClick={() => setIsOpen(!isOpen)}
          disabled={disabled}
          className={`${baseClasses.dropdown} w-full flex items-center justify-between ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
          aria-label={placeholder}
          aria-expanded={isOpen}
          aria-haspopup="listbox"
        >
          <div className="flex items-center space-x-2">
            {showFlags && <span className="text-lg">{currentLanguage.flag}</span>}
            <span className="font-medium">{currentLanguage.name}</span>
            {showNativeNames && currentLanguage.nativeName !== currentLanguage.name && (
              <span className="text-gray-500 text-xs">({currentLanguage.nativeName})</span>
            )}
          </div>
          <ChevronDownIcon 
            className={`w-4 h-4 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} 
          />
        </button>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg z-50 max-h-64 overflow-hidden"
            >
              {/* Barre de recherche */}
              <div className="p-3 border-b border-gray-100">
                <input
                  type="text"
                  placeholder="Rechercher une langue..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-200 focus:border-orange-300"
                />
              </div>

              {/* Liste des langues */}
              <div className="max-h-48 overflow-y-auto">
                {filteredLanguages.map((language) => (
                  <button
                    key={language.code}
                    onClick={() => handleLanguageSelect(language.code)}
                    className={`w-full px-4 py-3 text-left hover:bg-orange-50 transition-colors duration-200 ${
                      language.code === value ? 'bg-orange-100 text-orange-700' : 'text-gray-700'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      {showFlags && <span className="text-lg">{language.flag}</span>}
                      <div className="flex-1">
                        <div className="font-medium">{language.name}</div>
                        {showNativeNames && language.nativeName !== language.name && (
                          <div className="text-xs text-gray-500">{language.nativeName}</div>
                        )}
                      </div>
                      {language.code === value && (
                        <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                      )}
                    </div>
                  </button>
                ))}
              </div>

              {filteredLanguages.length === 0 && (
                <div className="px-4 py-3 text-center text-gray-500 text-sm">
                  Aucune langue trouvée
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  // Variantes standard (select HTML)
  return (
    <div className={`language-selector-container relative ${className}`}>
      <select
        value={value}
        onChange={(e) => handleLanguageSelect(e.target.value)}
        className={baseClasses[variant]}
        aria-label={placeholder}
        title={placeholder}
        disabled={disabled}
      >
        {languages.map((lang) => (
          <option key={lang.code} value={lang.code}>
            {showFlags ? `${lang.flag} ${lang.name}` : lang.name}
            {showNativeNames && lang.nativeName !== lang.name ? ` (${lang.nativeName})` : ''}
          </option>
        ))}
      </select>
      
      {/* Icônes selon la variante */}
      {variant === 'header' && (
        <GlobeAltIcon className="absolute right-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-white/80 pointer-events-none" />
      )}
      
      {variant === 'standalone' && (
        <GlobeAltIcon className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
      )}

      {variant === 'minimal' && (
        <GlobeAltIcon className="absolute right-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-600 pointer-events-none" />
      )}
    </div>
  );
};

export default LanguageSelector;
