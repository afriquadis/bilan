'use client';

import { useState, useEffect } from 'react';
import { 
  ShieldCheckIcon, 
  ExclamationTriangleIcon, 
  EyeIcon, 
  LockClosedIcon,
  UserIcon,
  GlobeAltIcon,
  ClockIcon,
  ChartBarIcon
} from '@heroicons/react/24/outline';

interface SecurityEvent {
  id: string;
  timestamp: string;
  level: 'info' | 'warn' | 'error';
  event: string;
  details: any;
  ip?: string;
  userAgent?: string;
}

interface SecurityStats {
  totalRequests: number;
  blockedRequests: number;
  suspiciousActivities: number;
  failedLogins: number;
  lockedAccounts: number;
  blacklistedIPs: number;
}

export default function SecurityMonitor() {
  const [events, setEvents] = useState<SecurityEvent[]>([]);
  const [stats, setStats] = useState<SecurityStats>({
    totalRequests: 0,
    blockedRequests: 0,
    suspiciousActivities: 0,
    failedLogins: 0,
    lockedAccounts: 0,
    blacklistedIPs: 0
  });
  const [isMonitoring, setIsMonitoring] = useState(false);
  const [autoRefresh, setAutoRefresh] = useState(true);

  // Simulation des événements de sécurité (en production, récupérer depuis l'API)
  useEffect(() => {
    if (!isMonitoring) return;

    const generateMockEvents = () => {
      const mockEvents: SecurityEvent[] = [
        {
          id: Date.now().toString(),
          timestamp: new Date().toISOString(),
          level: 'info',
          event: 'Request processed successfully',
          details: { pathname: '/api/products', method: 'GET' },
          ip: '192.168.1.100'
        },
        {
          id: (Date.now() + 1).toString(),
          timestamp: new Date().toISOString(),
          level: 'warn',
          event: 'Suspicious User-Agent detected',
          details: { userAgent: 'python-requests/2.28.1' },
          ip: '203.0.113.45'
        },
        {
          id: (Date.now() + 2).toString(),
          timestamp: new Date().toISOString(),
          level: 'error',
          event: 'Rate limit exceeded',
          details: { pathname: '/api/auth/login', attempts: 6 },
          ip: '198.51.100.23'
        }
      ];

      setEvents(prev => [...mockEvents, ...prev].slice(0, 50)); // Garder les 50 derniers
    };

    if (autoRefresh) {
      const interval = setInterval(generateMockEvents, 5000); // Toutes les 5 secondes
      return () => clearInterval(interval);
    }
  }, [isMonitoring, autoRefresh]);

  // Simulation des statistiques
  useEffect(() => {
    if (!isMonitoring) return;

    const updateStats = () => {
      setStats(prev => ({
        totalRequests: prev.totalRequests + Math.floor(Math.random() * 10),
        blockedRequests: prev.blockedRequests + Math.floor(Math.random() * 2),
        suspiciousActivities: prev.suspiciousActivities + Math.floor(Math.random() * 3),
        failedLogins: prev.failedLogins + Math.floor(Math.random() * 2),
        lockedAccounts: prev.lockedAccounts + Math.floor(Math.random() * 1),
        blacklistedIPs: prev.blacklistedIPs + Math.floor(Math.random() * 1)
      }));
    };

    if (autoRefresh) {
      const interval = setInterval(updateStats, 10000); // Toutes les 10 secondes
      return () => clearInterval(interval);
    }
  }, [isMonitoring, autoRefresh]);

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'info': return 'text-blue-600 bg-blue-100';
      case 'warn': return 'text-yellow-600 bg-yellow-100';
      case 'error': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getLevelIcon = (level: string) => {
    switch (level) {
      case 'info': return <EyeIcon className="w-4 h-4" />;
      case 'warn': return <ExclamationTriangleIcon className="w-4 h-4" />;
      case 'error': return <LockClosedIcon className="w-4 h-4" />;
      default: return <EyeIcon className="w-4 h-4" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-orange-600">
            🔒 Moniteur de Sécurité AFRIQUADIS
          </h2>
          <p className="text-gray-600 mt-1">
            Surveillance en temps réel de la sécurité de l'application
          </p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => setIsMonitoring(!isMonitoring)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-xl font-medium transition-all duration-200 ${
              isMonitoring
                ? 'bg-red-500 hover:bg-red-600 text-white'
                : 'bg-green-500 hover:bg-green-600 text-white'
            }`}
          >
            <ShieldCheckIcon className="w-5 h-5" />
            <span>{isMonitoring ? 'Arrêter' : 'Démarrer'} la Surveillance</span>
          </button>
          <button
            onClick={() => setAutoRefresh(!autoRefresh)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-xl font-medium transition-all duration-200 ${
              autoRefresh
                ? 'bg-blue-500 hover:bg-blue-600 text-white'
                : 'bg-gray-500 hover:bg-gray-600 text-white'
            }`}
          >
            <ClockIcon className="w-5 h-5" />
            <span>Auto-refresh {autoRefresh ? 'ON' : 'OFF'}</span>
          </button>
        </div>
      </div>

      {/* Statistiques de Sécurité */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-lg border border-white/60">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
              <GlobeAltIcon className="w-6 h-6 text-white" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Requêtes</p>
              <p className="text-2xl font-bold text-gray-900">{stats.totalRequests.toLocaleString()}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-lg border border-white/60">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-gradient-to-r from-red-500 to-red-600 rounded-xl flex items-center justify-center">
              <LockClosedIcon className="w-6 h-6 text-white" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Requêtes Bloquées</p>
              <p className="text-2xl font-bold text-gray-900">{stats.blockedRequests}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-lg border border-white/60">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-xl flex items-center justify-center">
              <ExclamationTriangleIcon className="w-6 h-6 text-white" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Activités Suspectes</p>
              <p className="text-2xl font-bold text-gray-900">{stats.suspiciousActivities}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-lg border border-white/60">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl flex items-center justify-center">
              <UserIcon className="w-6 h-6 text-white" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Connexions Échouées</p>
              <p className="text-2xl font-bold text-gray-900">{stats.failedLogins}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-lg border border-white/60">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl flex items-center justify-center">
              <LockClosedIcon className="w-6 h-6 text-white" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Comptes Verrouillés</p>
              <p className="text-2xl font-bold text-gray-900">{stats.lockedAccounts}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-lg border border-white/60">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-gradient-to-r from-gray-500 to-gray-600 rounded-xl flex items-center justify-center">
              <ShieldCheckIcon className="w-6 h-6 text-white" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">IPs Blacklistées</p>
              <p className="text-2xl font-bold text-gray-900">{stats.blacklistedIPs}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Événements de Sécurité en Temps Réel */}
      <div className="bg-white rounded-xl shadow-lg border border-white/60 overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
            <ChartBarIcon className="h-5 w-5 text-red-500" />
            Événements de Sécurité en Temps Réel
          </h3>
          <p className="text-sm text-gray-600 mt-1">
            Surveillance des activités suspectes et des tentatives d'accès non autorisées
          </p>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Niveau
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Événement
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Détails
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  IP
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Timestamp
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {events.length > 0 ? (
                events.map((event) => (
                  <tr key={event.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getLevelColor(event.level)}`}>
                        {getLevelIcon(event.level)}
                        <span className="ml-1 capitalize">{event.level}</span>
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {event.event}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500">
                      <pre className="text-xs bg-gray-100 p-2 rounded overflow-x-auto">
                        {JSON.stringify(event.details, null, 2)}
                      </pre>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {event.ip || 'N/A'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {new Date(event.timestamp).toLocaleString('fr-FR')}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center">
                    <div className="text-gray-500">
                      <ShieldCheckIcon className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                      <h3 className="text-lg font-medium text-gray-900 mb-2">
                        {isMonitoring ? 'Aucun événement de sécurité' : 'Surveillance arrêtée'}
                      </h3>
                      <p className="text-gray-600">
                        {isMonitoring 
                          ? 'Aucune activité suspecte détectée pour le moment.'
                          : 'Démarrez la surveillance pour voir les événements de sécurité.'
                        }
                      </p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Actions de Sécurité */}
      <div className="bg-white rounded-xl shadow-lg border border-white/60 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Actions de Sécurité</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <button className="flex items-center justify-center space-x-2 px-4 py-3 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors">
            <LockClosedIcon className="w-5 h-5" />
            <span>Bloquer IP</span>
          </button>
          <button className="flex items-center justify-center space-x-2 px-4 py-3 bg-yellow-500 hover:bg-yellow-600 text-white rounded-lg transition-colors">
            <ExclamationTriangleIcon className="w-5 h-5" />
            <span>Vérifier Compte</span>
          </button>
          <button className="flex items-center justify-center space-x-2 px-4 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors">
            <EyeIcon className="w-5 h-5" />
            <span>Voir Logs</span>
          </button>
          <button className="flex items-center justify-center space-x-2 px-4 py-3 bg-green-500 hover:bg-green-600 text-white rounded-lg transition-colors">
            <ShieldCheckIcon className="w-5 h-5" />
            <span>Rapport</span>
          </button>
        </div>
      </div>
    </div>
  );
}
