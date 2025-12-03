import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ChartBarIcon, 
  CpuChipIcon, 
  CircleStackIcon, 
  WifiIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon,
  InformationCircleIcon
} from '@heroicons/react/24/outline';
import { useAdvancedPerformanceMonitor } from '@/hooks/useAdvancedPerformance';
import { useCacheStats } from '@/hooks/useIntelligentCache';
import ProgressBar from './ProgressBar';

interface PerformanceDashboardProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function PerformanceDashboard({ isOpen, onClose }: PerformanceDashboardProps) {
  const { metrics, alerts, isMonitoring, startMonitoring, stopMonitoring } = useAdvancedPerformanceMonitor();
  const { stats: cacheStats, clearCache } = useCacheStats();
  const [selectedTab, setSelectedTab] = useState<'overview' | 'memory' | 'network' | 'alerts'>('overview');

  useEffect(() => {
    if (isOpen && !isMonitoring) {
      startMonitoring();
    }
  }, [isOpen, isMonitoring, startMonitoring]);

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'critical':
        return <ExclamationTriangleIcon className="w-5 h-5 text-red-500" />;
      case 'warning':
        return <ExclamationTriangleIcon className="w-5 h-5 text-yellow-500" />;
      default:
        return <InformationCircleIcon className="w-5 h-5 text-blue-500" />;
    }
  };

  const getAlertColor = (type: string) => {
    switch (type) {
      case 'critical':
        return 'bg-red-50 border-red-200 text-red-800';
      case 'warning':
        return 'bg-yellow-50 border-yellow-200 text-yellow-800';
      default:
        return 'bg-blue-50 border-blue-200 text-blue-800';
    }
  };

  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-white rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <ChartBarIcon className="w-8 h-8" />
              <div>
                <h2 className="text-2xl font-bold">Dashboard des Performances</h2>
                <p className="text-blue-100">Monitoring en temps réel</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-white hover:text-gray-200 transition-colors"
              title="Fermer le dashboard"
              aria-label="Fermer le dashboard des performances"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            {[
              { id: 'overview', label: 'Vue d\'ensemble', icon: ChartBarIcon },
              { id: 'memory', label: 'Mémoire', icon: CircleStackIcon },
              { id: 'network', label: 'Réseau', icon: WifiIcon },
              { id: 'alerts', label: 'Alertes', icon: ExclamationTriangleIcon }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedTab(tab.id as any)}
                className={`flex items-center space-x-2 py-4 px-2 border-b-2 font-medium text-sm transition-colors ${
                  selectedTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[60vh]">
          <AnimatePresence mode="wait">
            {selectedTab === 'overview' && (
              <motion.div
                key="overview"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-6"
              >
                {/* Métriques principales */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-blue-600 text-sm font-medium">FPS</p>
                        <p className="text-3xl font-bold text-blue-900">
                          {metrics?.fps || 0}
                        </p>
                      </div>
                      <CpuChipIcon className="w-8 h-8 text-blue-500" />
                    </div>
                    <div className="mt-2">
                      <ProgressBar 
                        value={metrics?.fps || 0} 
                        max={60} 
                        color="blue"
                      />
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-green-600 text-sm font-medium">Mémoire</p>
                        <p className="text-3xl font-bold text-green-900">
                          {metrics ? Math.round(metrics.memoryUsage / 1024 / 1024) : 0}MB
                        </p>
                      </div>
                      <CircleStackIcon className="w-8 h-8 text-green-500" />
                    </div>
                    <div className="mt-2">
                      <ProgressBar 
                        value={metrics?.memoryUsage || 0} 
                        max={metrics?.memoryLimit || 1} 
                        color={
                          metrics?.memoryPressure === 'high' ? 'red' :
                          metrics?.memoryPressure === 'medium' ? 'yellow' : 'green'
                        }
                      />
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-purple-600 text-sm font-medium">Rendu</p>
                        <p className="text-3xl font-bold text-purple-900">
                          {metrics ? Math.round(metrics.averageRenderTime) : 0}ms
                        </p>
                      </div>
                      <ChartBarIcon className="w-8 h-8 text-purple-500" />
                    </div>
                    <div className="mt-2">
                      <ProgressBar 
                        value={metrics?.averageRenderTime || 0} 
                        max={200} 
                        color={
                          (metrics?.averageRenderTime || 0) > 100 ? 'red' :
                          (metrics?.averageRenderTime || 0) > 50 ? 'yellow' : 'purple'
                        }
                      />
                    </div>
                  </div>
                </div>

                {/* Cache Stats */}
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Statistiques du Cache</h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="text-center">
                      <p className="text-2xl font-bold text-gray-900">{cacheStats.size}</p>
                      <p className="text-sm text-gray-600">Entrées</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-green-600">
                        {(cacheStats.hitRate * 100).toFixed(1)}%
                      </p>
                      <p className="text-sm text-gray-600">Taux de succès</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-blue-600">{cacheStats.totalHits}</p>
                      <p className="text-sm text-gray-600">Hits</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-red-600">{cacheStats.totalMisses}</p>
                      <p className="text-sm text-gray-600">Misses</p>
                    </div>
                  </div>
                  <div className="mt-4 flex justify-center">
                    <button
                      onClick={clearCache}
                      className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
                    >
                      Vider le Cache
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {selectedTab === 'alerts' && (
              <motion.div
                key="alerts"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-4"
              >
                {alerts.length === 0 ? (
                  <div className="text-center py-8">
                    <CheckCircleIcon className="w-16 h-16 text-green-500 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Aucune alerte</h3>
                    <p className="text-gray-600">Toutes les métriques sont dans les normes</p>
                  </div>
                ) : (
                  alerts.map((alert) => (
                    <motion.div
                      key={alert.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className={`border rounded-lg p-4 ${getAlertColor(alert.type)}`}
                    >
                      <div className="flex items-start space-x-3">
                        {getAlertIcon(alert.type)}
                        <div className="flex-1">
                          <h4 className="font-semibold">{alert.message}</h4>
                          <p className="text-sm opacity-75">
                            Valeur: {alert.value} | Seuil: {alert.threshold}
                          </p>
                          <p className="text-xs opacity-60">
                            {new Date(alert.timestamp).toLocaleTimeString()}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  ))
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </motion.div>
  );
}
