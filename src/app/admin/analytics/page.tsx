'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  ChartBarIcon,
  UserGroupIcon,
  HeartIcon,
  ShoppingCartIcon,
  CurrencyDollarIcon,
  ArrowUpIcon,
  ArrowTrendingDownIcon,
  EyeIcon,
  ClockIcon,
  CalendarIcon,
  ArrowDownIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon,
  XCircleIcon,
  InformationCircleIcon
} from '@heroicons/react/24/outline';

interface AnalyticsData {
  users: {
    total: number;
    newToday: number;
    active: number;
    growth: number;
  };
  diagnostics: {
    total: number;
    today: number;
    thisWeek: number;
    thisMonth: number;
    growth: number;
  };
  products: {
    total: number;
    sold: number;
    revenue: number;
    growth: number;
  };
  performance: {
    avgResponseTime: number;
    successRate: number;
    errorRate: number;
    uptime: number;
  };
  topPathologies: Array<{
    name: string;
    count: number;
    percentage: number;
  }>;
  topProducts: Array<{
    name: string;
    sales: number;
    revenue: number;
  }>;
  userActivity: Array<{
    date: string;
    users: number;
    diagnostics: number;
  }>;
}

export default function AdminAnalyticsPage() {
  const [analyticsData, setAnalyticsData] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState<'7d' | '30d' | '90d'>('30d');
  const [selectedMetric, setSelectedMetric] = useState<'users' | 'diagnostics' | 'revenue'>('users');

  useEffect(() => {
    loadAnalyticsData();
  }, [timeRange]);

  const loadAnalyticsData = async () => {
    try {
      setLoading(true);
      
      // Simulation de données d'analytics
      const mockData: AnalyticsData = {
        users: {
          total: 2847,
          newToday: 23,
          active: 1856,
          growth: 12.5
        },
        diagnostics: {
          total: 15623,
          today: 89,
          thisWeek: 567,
          thisMonth: 2341,
          growth: 8.3
        },
        products: {
          total: 45,
          sold: 1234,
          revenue: 45678900,
          growth: 15.7
        },
        performance: {
          avgResponseTime: 1.2,
          successRate: 98.5,
          errorRate: 1.5,
          uptime: 99.9
        },
        topPathologies: [
          { name: 'Paludisme', count: 2341, percentage: 15.0 },
          { name: 'Hypertension', count: 1876, percentage: 12.0 },
          { name: 'Diabète', count: 1456, percentage: 9.3 },
          { name: 'Anémie', count: 1234, percentage: 7.9 },
          { name: 'Grippe', count: 987, percentage: 6.3 }
        ],
        topProducts: [
          { name: 'CARDIOMAIDE', sales: 234, revenue: 11700000 },
          { name: 'DIABETHYZOLE', sales: 189, revenue: 9450000 },
          { name: 'MIEL DE PALAIS', sales: 156, revenue: 1170000 },
          { name: 'NEPHROMEDUS', sales: 134, revenue: 6700000 },
          { name: 'THE KADEAUT', sales: 98, revenue: 1960000 }
        ],
        userActivity: generateUserActivityData()
      };
      
      setAnalyticsData(mockData);
    } catch (error) {
      console.error('Erreur lors du chargement des analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  const generateUserActivityData = (): Array<{ date: string; users: number; diagnostics: number }> => {
    const data: Array<{ date: string; users: number; diagnostics: number }> = [];
    const days = timeRange === '7d' ? 7 : timeRange === '30d' ? 30 : 90;
    
    for (let i = days - 1; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      
      data.push({
        date: date.toISOString().slice(0, 10),
        users: Math.floor(Math.random() * 100) + 50,
        diagnostics: Math.floor(Math.random() * 200) + 100
      });
    }
    
    return data;
  };

  const formatNumber = (num: number) => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    }
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'XOF',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const getGrowthColor = (growth: number) => {
    return growth >= 0 ? 'text-green-600' : 'text-red-600';
  };

  const getGrowthIcon = (growth: number) => {
    return growth >= 0 ? (
      <ArrowUpIcon className="w-4 h-4 text-green-600" />
    ) : (
      <ArrowDownIcon className="w-4 h-4 text-red-600" />
    );
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-orange-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-orange-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Chargement des analytics...</p>
        </div>
      </div>
    );
  }

  if (!analyticsData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-orange-50 flex items-center justify-center">
        <div className="text-center">
          <ExclamationTriangleIcon className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">Erreur de chargement</h3>
          <p className="text-gray-600">Impossible de charger les données d'analytics</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-orange-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <ChartBarIcon className="w-8 h-8 text-orange-600" />
              <h1 className="text-xl font-semibold text-gray-900">Analytics & Statistiques</h1>
            </div>
            
            <div className="flex items-center space-x-4">
              <select
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value as any)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                aria-label="Plage de temps"
              >
                <option value="7d">7 derniers jours</option>
                <option value="30d">30 derniers jours</option>
                <option value="90d">90 derniers jours</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Contenu principal */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Métriques principales */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
        >
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Utilisateurs totaux</p>
                <p className="text-2xl font-bold text-gray-900">{formatNumber(analyticsData.users.total)}</p>
                <div className="flex items-center mt-2">
                  {getGrowthIcon(analyticsData.users.growth)}
                  <span className={`text-sm font-medium ml-1 ${getGrowthColor(analyticsData.users.growth)}`}>
                    {Math.abs(analyticsData.users.growth)}%
                  </span>
                </div>
              </div>
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                <UserGroupIcon className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Diagnostics totaux</p>
                <p className="text-2xl font-bold text-gray-900">{formatNumber(analyticsData.diagnostics.total)}</p>
                <div className="flex items-center mt-2">
                  {getGrowthIcon(analyticsData.diagnostics.growth)}
                  <span className={`text-sm font-medium ml-1 ${getGrowthColor(analyticsData.diagnostics.growth)}`}>
                    {Math.abs(analyticsData.diagnostics.growth)}%
                  </span>
                </div>
              </div>
              <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-green-600 rounded-lg flex items-center justify-center">
                <HeartIcon className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Produits vendus</p>
                <p className="text-2xl font-bold text-gray-900">{formatNumber(analyticsData.products.sold)}</p>
                <div className="flex items-center mt-2">
                  {getGrowthIcon(analyticsData.products.growth)}
                  <span className={`text-sm font-medium ml-1 ${getGrowthColor(analyticsData.products.growth)}`}>
                    {Math.abs(analyticsData.products.growth)}%
                  </span>
                </div>
              </div>
              <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-orange-600 rounded-lg flex items-center justify-center">
                <ShoppingCartIcon className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Chiffre d'affaires</p>
                <p className="text-2xl font-bold text-gray-900">{formatCurrency(analyticsData.products.revenue)}</p>
                <div className="flex items-center mt-2">
                  {getGrowthIcon(analyticsData.products.growth)}
                  <span className={`text-sm font-medium ml-1 ${getGrowthColor(analyticsData.products.growth)}`}>
                    {Math.abs(analyticsData.products.growth)}%
                  </span>
                </div>
              </div>
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-purple-600 rounded-lg flex items-center justify-center">
                <CurrencyDollarIcon className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Métriques de performance */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
        >
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <div className="flex items-center space-x-3">
              <ClockIcon className="w-8 h-8 text-blue-500" />
              <div>
                <p className="text-sm font-medium text-gray-600">Temps de réponse</p>
                <p className="text-xl font-bold text-gray-900">{analyticsData.performance.avgResponseTime}s</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-lg">
            <div className="flex items-center space-x-3">
              <CheckCircleIcon className="w-8 h-8 text-green-500" />
              <div>
                <p className="text-sm font-medium text-gray-600">Taux de succès</p>
                <p className="text-xl font-bold text-gray-900">{analyticsData.performance.successRate}%</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-lg">
            <div className="flex items-center space-x-3">
              <XCircleIcon className="w-8 h-8 text-red-500" />
              <div>
                <p className="text-sm font-medium text-gray-600">Taux d'erreur</p>
                <p className="text-xl font-bold text-gray-900">{analyticsData.performance.errorRate}%</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-lg">
            <div className="flex items-center space-x-3">
              <ArrowUpIcon className="w-8 h-8 text-purple-500" />
              <div>
                <p className="text-sm font-medium text-gray-600">Disponibilité</p>
                <p className="text-xl font-bold text-gray-900">{analyticsData.performance.uptime}%</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Graphiques et tableaux */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          
          {/* Top pathologies */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-xl p-6 shadow-lg"
          >
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Top Pathologies</h3>
            <div className="space-y-4">
              {analyticsData.topPathologies.map((pathology, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-gradient-to-r from-orange-500 to-blue-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
                      {index + 1}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{pathology.name}</p>
                      <p className="text-sm text-gray-600">{pathology.count} diagnostics</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-gray-900">{pathology.percentage}%</p>
                    <div className="w-20 h-2 bg-gray-200 rounded-full mt-1">
                      <div 
                        className="h-2 bg-gradient-to-r from-orange-500 to-blue-600 rounded-full"
                        style={{ width: `${pathology.percentage}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Top produits */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-xl p-6 shadow-lg"
          >
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Top Produits</h3>
            <div className="space-y-4">
              {analyticsData.topProducts.map((product, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
                      {index + 1}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{product.name}</p>
                      <p className="text-sm text-gray-600">{product.sales} ventes</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-gray-900">{formatCurrency(product.revenue)}</p>
                    <p className="text-sm text-gray-600">Revenus</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Activité utilisateurs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-xl p-6 shadow-lg"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Activité des Utilisateurs</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <UserGroupIcon className="w-8 h-8 text-white" />
              </div>
              <p className="text-2xl font-bold text-gray-900">{analyticsData.users.newToday}</p>
              <p className="text-gray-600">Nouveaux utilisateurs aujourd'hui</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <HeartIcon className="w-8 h-8 text-white" />
              </div>
              <p className="text-2xl font-bold text-gray-900">{analyticsData.diagnostics.today}</p>
              <p className="text-gray-600">Diagnostics aujourd'hui</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <EyeIcon className="w-8 h-8 text-white" />
              </div>
              <p className="text-2xl font-bold text-gray-900">{analyticsData.users.active}</p>
              <p className="text-gray-600">Utilisateurs actifs</p>
            </div>
          </div>
        </motion.div>

        {/* Résumé des performances */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-8 bg-gradient-to-r from-orange-500 to-blue-600 rounded-xl p-8 text-white"
        >
          <h3 className="text-2xl font-bold mb-6">Résumé des Performances</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold mb-2">{formatNumber(analyticsData.users.total)}</div>
              <p className="text-orange-100">Utilisateurs totaux</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold mb-2">{formatNumber(analyticsData.diagnostics.total)}</div>
              <p className="text-orange-100">Diagnostics effectués</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold mb-2">{formatNumber(analyticsData.products.sold)}</div>
              <p className="text-orange-100">Produits vendus</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold mb-2">{formatCurrency(analyticsData.products.revenue)}</div>
              <p className="text-orange-100">Chiffre d'affaires</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
