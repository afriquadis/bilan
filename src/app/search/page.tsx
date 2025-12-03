'use client';

import { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { 
  MagnifyingGlassIcon,
  FunnelIcon,
  XMarkIcon,
  DocumentTextIcon,
  UserIcon,
  HeartIcon,
  CpuChipIcon,
  CalendarIcon,
  TagIcon
} from '@heroicons/react/24/outline';
import { useAuth } from '@/hooks/useAuth';
import { useDebounce } from '@/hooks/useCache';
import { useQuickNotification } from '@/components/NotificationSystem';

interface SearchResult {
  id: string;
  type: 'diagnostic' | 'user' | 'product' | 'order' | 'pathology';
  title: string;
  description: string;
  metadata?: any;
  timestamp?: string;
  relevance: number;
}

interface SearchFilters {
  type: string;
  dateRange: string;
  category: string;
}

export default function SearchPage() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState<SearchFilters>({
    type: 'all',
    dateRange: 'all',
    category: 'all'
  });
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  
  const { user, isDemoMode } = useAuth();
  const { error } = useQuickNotification();
  const debouncedQuery = useDebounce(query, 300);

  // Suggestions de recherche
  const searchSuggestions = [
    'Diagnostic grippe',
    'Utilisateur Marie',
    'Commande récente',
    'Produit ImmunoBoost',
    'Pathologie diabète',
    'Bilan médical',
    'Consultation virtuelle'
  ];

  // Charger les recherches récentes
  useEffect(() => {
    const saved = localStorage.getItem('recent_searches');
    if (saved) {
      try {
        setRecentSearches(JSON.parse(saved));
      } catch (err) {
        console.warn('Erreur lors du chargement des recherches récentes');
      }
    }
  }, []);

  // Sauvegarder les recherches récentes
  const saveRecentSearch = (searchTerm: string) => {
    if (!searchTerm.trim()) return;
    
    const updated = [searchTerm, ...recentSearches.filter(s => s !== searchTerm)].slice(0, 10);
    setRecentSearches(updated);
    localStorage.setItem('recent_searches', JSON.stringify(updated));
  };

  // Effectuer la recherche
  const performSearch = async (searchQuery: string) => {
    if (!searchQuery.trim()) {
      setResults([]);
      return;
    }

    setLoading(true);
    saveRecentSearch(searchQuery);

    try {
      if (isDemoMode) {
        // Mode démo - résultats simulés
        const demoResults: SearchResult[] = [
          {
            id: 'demo-1',
            type: 'diagnostic',
            title: 'Diagnostic Grippe - Jean Dupont',
            description: 'Diagnostic effectué le 15/12/2023 avec 85% de confiance',
            metadata: { confidence: 85, symptoms: ['fievre', 'fatigue'] },
            timestamp: '2023-12-15T10:30:00Z',
            relevance: 0.95
          },
          {
            id: 'demo-2',
            type: 'user',
            title: 'Marie Kouassi',
            description: 'Utilisateur inscrit le 14/12/2023, 3 diagnostics effectués',
            metadata: { registrations: 1, diagnostics: 3 },
            timestamp: '2023-12-14T14:20:00Z',
            relevance: 0.88
          },
          {
            id: 'demo-3',
            type: 'product',
            title: 'ImmunoBoost - Kit Renforcement',
            description: 'Produit naturel pour renforcer le système immunitaire',
            metadata: { price: 15000, stock: 25, category: 'immunite' },
            relevance: 0.82
          },
          {
            id: 'demo-4',
            type: 'order',
            title: 'Commande #CMD-2023-001',
            description: 'Commande de 45,000 FCFA pour le Kit Grippe',
            metadata: { total: 45000, status: 'completed', items: 3 },
            timestamp: '2023-12-13T16:45:00Z',
            relevance: 0.75
          },
          {
            id: 'demo-5',
            type: 'pathology',
            title: 'Grippe',
            description: 'Infection virale des voies respiratoires',
            metadata: { symptoms: ['fievre', 'fatigue', 'courbatures'], severity: 'modere' },
            relevance: 0.70
          }
        ];

        // Filtrer selon les critères
        let filteredResults = demoResults.filter(result => {
          const matchesType = filters.type === 'all' || result.type === filters.type;
          const matchesQuery = result.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                             result.description.toLowerCase().includes(searchQuery.toLowerCase());
          return matchesType && matchesQuery;
        });

        setResults(filteredResults);
      } else {
        // Mode réel - appel API
        const params = new URLSearchParams({
          q: searchQuery,
          type: filters.type,
          dateRange: filters.dateRange,
          category: filters.category
        });

        const response = await fetch(`/api/search?${params}`);
        if (response.ok) {
          const data = await response.json();
          setResults(data.results || []);
        } else {
          throw new Error('Erreur lors de la recherche');
        }
      }
    } catch (err) {
      console.error('Erreur de recherche:', err);
      error('Erreur lors de la recherche');
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  // Recherche avec debounce
  useEffect(() => {
    if (debouncedQuery) {
      performSearch(debouncedQuery);
    } else {
      setResults([]);
    }
  }, [debouncedQuery, filters]);

  // Générer des suggestions
  useEffect(() => {
    if (query.length > 2) {
      const filtered = searchSuggestions.filter(suggestion =>
        suggestion.toLowerCase().includes(query.toLowerCase())
      );
      setSuggestions(filtered.slice(0, 5));
    } else {
      setSuggestions([]);
    }
  }, [query]);

  const getResultIcon = (type: string) => {
    switch (type) {
      case 'diagnostic':
        return <CpuChipIcon className="w-5 h-5 text-green-500" />;
      case 'user':
        return <UserIcon className="w-5 h-5 text-blue-500" />;
      case 'product':
        return <HeartIcon className="w-5 h-5 text-orange-500" />;
      case 'order':
        return <DocumentTextIcon className="w-5 h-5 text-purple-500" />;
      case 'pathology':
        return <TagIcon className="w-5 h-5 text-red-500" />;
      default:
        return <DocumentTextIcon className="w-5 h-5 text-gray-500" />;
    }
  };

  const getResultColor = (type: string) => {
    switch (type) {
      case 'diagnostic':
        return 'bg-green-50 border-green-200';
      case 'user':
        return 'bg-blue-50 border-blue-200';
      case 'product':
        return 'bg-orange-50 border-orange-200';
      case 'order':
        return 'bg-purple-50 border-purple-200';
      case 'pathology':
        return 'bg-red-50 border-red-200';
      default:
        return 'bg-gray-50 border-gray-200';
    }
  };

  const formatTimestamp = (timestamp?: string) => {
    if (!timestamp) return '';
    const date = new Date(timestamp);
    return date.toLocaleDateString('fr-FR');
  };

  const clearSearch = () => {
    setQuery('');
    setResults([]);
    setSuggestions([]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-blue-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-gradient-to-r from-orange-500 to-blue-600 rounded-lg flex items-center justify-center">
                <MagnifyingGlassIcon className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">Recherche Avancée</h1>
                <p className="text-sm text-gray-600">
                  {results.length > 0 
                    ? `${results.length} résultat${results.length > 1 ? 's' : ''} trouvé${results.length > 1 ? 's' : ''}`
                    : 'Recherchez dans toute l\'application'
                  }
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  showFilters 
                    ? 'bg-orange-600 text-white' 
                    : 'border border-gray-300 text-gray-700 hover:bg-gray-50'
                }`}
              >
                <FunnelIcon className="w-4 h-4 mr-2" />
                Filtres
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Barre de recherche */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative mb-8"
        >
          <div className="relative">
            <MagnifyingGlassIcon className="w-6 h-6 text-gray-400 absolute left-4 top-1/2 transform -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Rechercher des diagnostics, utilisateurs, produits..."
              className="w-full pl-12 pr-12 py-4 text-lg border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent shadow-lg"
            />
            {query && (
              <button
                onClick={clearSearch}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 p-1 hover:bg-gray-100 rounded-full"
              >
                <XMarkIcon className="w-5 h-5 text-gray-400" />
              </button>
            )}
          </div>

          {/* Suggestions */}
          {suggestions.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="absolute top-full left-0 right-0 mt-2 bg-white rounded-lg shadow-lg border border-gray-200 z-10"
            >
              {suggestions.map((suggestion, index) => (
                <button
                  key={index}
                  onClick={() => setQuery(suggestion)}
                  className="w-full px-4 py-3 text-left hover:bg-gray-50 transition-colors first:rounded-t-lg last:rounded-b-lg"
                >
                  <MagnifyingGlassIcon className="w-4 h-4 text-gray-400 inline mr-3" />
                  {suggestion}
                </button>
              ))}
            </motion.div>
          )}
        </motion.div>

        {/* Filtres */}
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-white rounded-xl shadow-lg p-6 mb-8"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Type
                </label>
                <select
                  value={filters.type}
                  onChange={(e) => setFilters(prev => ({ ...prev, type: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                >
                  <option value="all">Tous les types</option>
                  <option value="diagnostic">Diagnostics</option>
                  <option value="user">Utilisateurs</option>
                  <option value="product">Produits</option>
                  <option value="order">Commandes</option>
                  <option value="pathology">Pathologies</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Période
                </label>
                <select
                  value={filters.dateRange}
                  onChange={(e) => setFilters(prev => ({ ...prev, dateRange: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                >
                  <option value="all">Toutes les périodes</option>
                  <option value="today">Aujourd'hui</option>
                  <option value="week">Cette semaine</option>
                  <option value="month">Ce mois</option>
                  <option value="year">Cette année</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Catégorie
                </label>
                <select
                  value={filters.category}
                  onChange={(e) => setFilters(prev => ({ ...prev, category: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                >
                  <option value="all">Toutes les catégories</option>
                  <option value="medical">Médical</option>
                  <option value="commercial">Commercial</option>
                  <option value="technical">Technique</option>
                  <option value="administrative">Administratif</option>
                </select>
              </div>
            </div>
          </motion.div>
        )}

        {/* Recherches récentes */}
        {!query && recentSearches.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-xl shadow-lg p-6 mb-8"
          >
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Recherches récentes</h3>
            <div className="flex flex-wrap gap-2">
              {recentSearches.map((search, index) => (
                <button
                  key={index}
                  onClick={() => setQuery(search)}
                  className="px-3 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm"
                >
                  {search}
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {/* Résultats */}
        {loading ? (
          <div className="text-center py-12">
            <div className="w-8 h-8 border-2 border-orange-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-gray-600">Recherche en cours...</p>
          </div>
        ) : results.length > 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-4"
          >
            {results.map((result, index) => (
              <motion.div
                key={result.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className={`bg-white rounded-xl shadow-lg border ${getResultColor(result.type)} hover:shadow-xl transition-all duration-200 cursor-pointer`}
              >
                <div className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      {getResultIcon(result.type)}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        {result.title}
                      </h3>
                      <p className="text-gray-600 mb-3">
                        {result.description}
                      </p>
                      
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <span className="flex items-center space-x-1">
                          <TagIcon className="w-4 h-4" />
                          <span className="capitalize">{result.type}</span>
                        </span>
                        
                        {result.timestamp && (
                          <span className="flex items-center space-x-1">
                            <CalendarIcon className="w-4 h-4" />
                            <span>{formatTimestamp(result.timestamp)}</span>
                          </span>
                        )}
                        
                        <span className="flex items-center space-x-1">
                          <span>Pertinence: {Math.round(result.relevance * 100)}%</span>
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        ) : query ? (
          <div className="text-center py-12">
            <MagnifyingGlassIcon className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Aucun résultat trouvé
            </h3>
            <p className="text-gray-600">
              Essayez avec d'autres mots-clés ou modifiez vos filtres
            </p>
          </div>
        ) : null}
      </div>
    </div>
  );
}
