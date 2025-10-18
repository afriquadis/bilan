'use client';

import { useState, useMemo } from 'react';
import { useLanguage } from '@/hooks/useLanguage';
import { GlobeAltIcon } from '@heroicons/react/24/outline';

interface LanguageSelectorProps {
  value?: string;
  onChange?: (language: string) => void;
  variant?: 'header' | 'mobile';
}

export default function LanguageSelector({ 
  value, 
  onChange, 
  variant = 'header' 
}: LanguageSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const { currentLanguage, setLanguage } = useLanguage();
  
  const languages = [
    { code: 'fr', name: 'Français', flag: '🇫🇷' },
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'es', name: 'Español', flag: '🇪🇸' }
  ];

  const selected = useMemo(() => {
    const code = value || currentLanguage.code;
    return languages.find(lang => lang.code === code) || languages[0];
  }, [value, currentLanguage.code]);

  const handleLanguageChange = (code: string) => {
    if (onChange) onChange(code);
    setLanguage(code);
    setIsOpen(false);
  };

  if (variant === 'mobile') {
    return (
      <div className="relative">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full flex items-center justify-between px-3 py-2 text-gray-700 hover:text-orange-600 hover:bg-orange-50 rounded-md transition-colors duration-300"
        >
          <div className="flex items-center space-x-2">
            <span className="text-lg">{selected.flag}</span>
            <span className="font-medium">{selected.name}</span>
          </div>
          <GlobeAltIcon className="w-4 h-4" />
        </button>
        
        {isOpen && (
          <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-md shadow-lg z-10">
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => handleLanguageChange(lang.code)}
                className={`w-full flex items-center space-x-2 px-3 py-2 text-left hover:bg-orange-50 transition-colors duration-200 ${
                  lang.code === (value || currentLanguage.code) ? 'bg-orange-50 text-orange-600' : 'text-gray-700'
                }`}
              >
                <span className="text-lg">{lang.flag}</span>
                <span>{lang.name}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 px-3 py-2 text-gray-600 hover:text-orange-600 hover:bg-orange-50 rounded-lg transition-all duration-300"
      >
        <GlobeAltIcon className="w-5 h-5" />
        <span className="text-lg">{selected.flag}</span>
      </button>
      
      {isOpen && (
        <div className="absolute top-full right-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => handleLanguageChange(lang.code)}
              className={`w-full flex items-center space-x-3 px-4 py-3 text-left hover:bg-orange-50 transition-colors duration-200 ${
                lang.code === (value || currentLanguage.code) ? 'bg-orange-50 text-orange-600' : 'text-gray-700'
              }`}
            >
              <span className="text-lg">{lang.flag}</span>
              <span className="font-medium">{lang.name}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}