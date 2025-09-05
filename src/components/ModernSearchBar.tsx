'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  MagnifyingGlassIcon, 
  XMarkIcon,
  AdjustmentsHorizontalIcon,
  SparklesIcon,
  ClockIcon,
  FireIcon
} from '@heroicons/react/24/outline';

interface SearchResult {
  id: string;
  title: string;
  description: string;
  type: 'symptom' | 'product' | 'diagnostic' | 'article';
  icon?: React.ComponentType<{ className?: string }>;
}

interface ModernSearchBarProps {
  placeholder?: string;
  onSearch?: (query: string) => void;
  onResultSelect?: (result: SearchResult) => void;
  className?: string;
  variant?: 'default' | 'minimal' | 'expanded';
  showSuggestions?: boolean;
  showFilters?: boolean;
}

const ModernSearchBar: React.FC<ModernSearchBarProps> = ({
  placeholder = "Rechercher des symptômes, produits...",
  onSearch,
  onResultSelect,
  className = '',
  variant = 'default',
  showSuggestions = true,
  showFilters = true
}) => {
  const [query, setQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const [activeFilters, setActiveFilters] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  // Suggestions de recherche
  const suggestions = [
    { text: 'Mal de tête', type: 'symptom' },
    { text: 'Fièvre', type: 'symptom' },
    { text: 'Fatigue', type: 'symptom' },
    { text: 'Vitamines', type: 'product' },
    { text: 'Antibiotiques', type: 'product' },
    { text: 'Diagnostic IA', type: 'diagnostic' },
  ];

  // Résultats de recherche simulés
  const searchResults: SearchResult[] = [
    {
      id: '1',
      title: 'Mal de tête',
      description: 'Symptôme de céphalée',
      type: 'symptom',
      icon: FireIcon
    },
    {
      id: '2',
      title: 'Vitamines C',
      description: 'Complément alimentaire',
      type: 'product',
      icon: SparklesIcon
    },
    {
      id: '3',
      title: 'Diagnostic IA',
      description: 'Analyse intelligente',
      type: 'diagnostic',
      icon: SparklesIcon
    }
  ];

  const filteredResults = searchResults.filter(result =>
    result.title.toLowerCase().includes(query.toLowerCase()) ||
    result.description.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (resultsRef.current && !resultsRef.current.contains(event.target as Node)) {
        setShowResults(false);
        setIsFocused(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (query.length > 0) {
      setShowResults(true);
    } else {
      setShowResults(false);
    }
  }, [query]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex(prev => 
        prev < filteredResults.length - 1 ? prev + 1 : prev
      );
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex(prev => prev > 0 ? prev - 1 : -1);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (selectedIndex >= 0 && filteredResults[selectedIndex]) {
        handleResultSelect(filteredResults[selectedIndex]);
      } else if (query.trim()) {
        handleSearch();
      }
    } else if (e.key === 'Escape') {
      setShowResults(false);
      setIsFocused(false);
    }
  };

  const handleSearch = () => {
    if (onSearch && query.trim()) {
      onSearch(query.trim());
    }
  };

  const handleResultSelect = (result: SearchResult) => {
    setQuery(result.title);
    setShowResults(false);
    if (onResultSelect) {
      onResultSelect(result);
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    setQuery(suggestion);
    inputRef.current?.focus();
  };

  const clearSearch = () => {
    setQuery('');
    setSelectedIndex(-1);
    inputRef.current?.focus();
  };

  const toggleFilter = (filter: string) => {
    setActiveFilters(prev => 
      prev.includes(filter) 
        ? prev.filter(f => f !== filter)
        : [...prev, filter]
    );
  };

  const getVariantClasses = () => {
    switch (variant) {
      case 'minimal':
        return 'bg-transparent border-b border-gray-300 dark:border-gray-600 rounded-none';
      case 'expanded':
        return 'bg-white dark:bg-gray-800 shadow-lg border border-gray-200 dark:border-gray-700 rounded-2xl';
      default:
        return 'bg-white dark:bg-gray-800 shadow-sm border border-gray-200 dark:border-gray-700 rounded-xl';
    }
  };

  return (
    <div className={`relative ${className}`}>
      {/* Barre de recherche principale */}
      <div className={`relative ${getVariantClasses()}`}>
        <div className="flex items-center px-4 py-3">
          <MagnifyingGlassIcon className="w-5 h-5 text-gray-400 mr-3" />
          
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            className="flex-1 bg-transparent text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none"
          />

          {query && (
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              onClick={clearSearch}
              className="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            >
              <XMarkIcon className="w-4 h-4 text-gray-400" />
            </motion.button>
          )}

          {showFilters && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors ml-2"
            >
              <AdjustmentsHorizontalIcon className="w-5 h-5 text-gray-400" />
            </motion.button>
          )}
        </div>

        {/* Filtres actifs */}
        {activeFilters.length > 0 && (
          <div className="px-4 pb-3">
            <div className="flex flex-wrap gap-2">
              {activeFilters.map(filter => (
                <motion.span
                  key={filter}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-200"
                >
                  {filter}
                  <button
                    onClick={() => toggleFilter(filter)}
                    className="ml-1 hover:text-blue-600"
                    title="Supprimer le filtre"
                  >
                    <XMarkIcon className="w-3 h-3" />
                  </button>
                </motion.span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Suggestions et résultats */}
      <AnimatePresence>
        {showResults && (isFocused || query.length > 0) && (
          <motion.div
            ref={resultsRef}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-xl z-50 max-h-96 overflow-y-auto"
          >
            {/* Suggestions rapides */}
            {query.length === 0 && showSuggestions && (
              <div className="p-4 border-b border-gray-200 dark:border-gray-700">
                <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3 flex items-center">
                  <ClockIcon className="w-4 h-4 mr-2" />
                  Suggestions rapides
                </h3>
                <div className="grid grid-cols-2 gap-2">
                  {suggestions.slice(0, 6).map((suggestion, index) => (
                    <motion.button
                      key={index}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleSuggestionClick(suggestion.text)}
                      className="text-left p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                    >
                      <div className="text-sm font-medium text-gray-900 dark:text-white">
                        {suggestion.text}
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-400 capitalize">
                        {suggestion.type}
                      </div>
                    </motion.button>
                  ))}
                </div>
              </div>
            )}

            {/* Résultats de recherche */}
            {query.length > 0 && (
              <div className="py-2">
                {filteredResults.length > 0 ? (
                  filteredResults.map((result, index) => (
                    <motion.div
                      key={result.id}
                      whileHover={{ backgroundColor: 'rgba(59, 130, 246, 0.05)' }}
                      className={`p-3 cursor-pointer ${
                        index === selectedIndex ? 'bg-blue-50 dark:bg-blue-900/20' : ''
                      }`}
                      onClick={() => handleResultSelect(result)}
                    >
                      <div className="flex items-center space-x-3">
                        {result.icon && (
                          <result.icon className="w-5 h-5 text-gray-400" />
                        )}
                        <div className="flex-1">
                          <div className="text-sm font-medium text-gray-900 dark:text-white">
                            {result.title}
                          </div>
                          <div className="text-xs text-gray-500 dark:text-gray-400">
                            {result.description}
                          </div>
                        </div>
                        <span className="text-xs text-gray-400 capitalize">
                          {result.type}
                        </span>
                      </div>
                    </motion.div>
                  ))
                ) : (
                  <div className="p-4 text-center text-gray-500 dark:text-gray-400">
                    Aucun résultat trouvé pour "{query}"
                  </div>
                )}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ModernSearchBar;
