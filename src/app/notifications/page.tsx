'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  BellIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
  InformationCircleIcon,
  HeartIcon,
  CpuChipIcon,
  UsersIcon,
  TrashIcon,
  EyeIcon,
  EyeSlashIcon,
  FunnelIcon
} from '@heroicons/react/24/outline';
import { useAuth } from '@/hooks/useAuth';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { useQuickNotification } from '@/components/NotificationSystem';

interface Notification {
  id: string;
  type: 'info' | 'success' | 'warning' | 'error' | 'diagnostic' | 'order' | 'user';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  actionUrl?: string;
  metadata?: any;
}

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'unread' | 'read'>('all');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const { user, isDemoMode } = useAuth();
  const { success, error } = useQuickNotification();

  // Charger les notifications
  const loadNotifications = async () => {
    if (isDemoMode || !user) {
      // Mode démo - notifications simulées
      const demoNotifications: Notification[] = [
        {
          id: 'demo-1',
          type: 'diagnostic',
          title: 'Nouveau diagnostic',
          message: 'Un utilisateur a effectué un diagnostic pour "Grippe" avec 85% de confiance',
          timestamp: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
          read: false
        },
        {
          id: 'demo-2',
          type: 'order',
          title: 'Nouvelle commande',
          message: 'Commande de 15,000 FCFA reçue pour le Kit Grippe',
          timestamp: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
          read: false
        },
        {
          id: 'demo-3',
          type: 'user',
          title: 'Nouvel utilisateur',
          message: 'Marie Kouassi s\'est inscrite sur la plateforme',
          timestamp: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
          read: true
        },
        {
          id: 'demo-4',
          type: 'success',
          title: 'Système mis à jour',
          message: 'La base de données des pathologies a été mise à jour avec 5 nouvelles entrées',
          timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
          read: true
        },
        {
          id: 'demo-5',
          type: 'warning',
          title: 'Stock faible',
          message: 'Le stock du produit "ImmunoBoost" est faible (3 unités restantes)',
          timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
          read: false
        },
        {
          id: 'demo-6',
          type: 'error',
          title: 'Erreur système',
          message: 'Erreur de connexion à la base de données détectée et résolue',
          timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
          read: true
        }
      ];
      setNotifications(demoNotifications);
      setLoading(false);
      return;
    }

    try {
      const response = await fetch('/api/notifications');
      if (response.ok) {
        const data = await response.json();
        setNotifications(data.notifications || []);
      }
    } catch (err) {
      console.error('Erreur lors du chargement des notifications:', err);
      error('Erreur lors du chargement des notifications');
    } finally {
      setLoading(false);
    }
  };

  // Marquer une notification comme lue/non lue
  const toggleRead = async (notificationId: string) => {
    const notification = notifications.find(n => n.id === notificationId);
    if (!notification) return;

    if (isDemoMode) {
      setNotifications(prev => 
        prev.map(n => 
          n.id === notificationId ? { ...n, read: !n.read } : n
        )
      );
      return;
    }

    try {
      const endpoint = notification.read ? 'unread' : 'read';
      const response = await fetch(`/api/notifications/${notificationId}/${endpoint}`, {
        method: 'POST'
      });
      
      if (response.ok) {
        setNotifications(prev => 
          prev.map(n => 
            n.id === notificationId ? { ...n, read: !n.read } : n
          )
        );
      }
    } catch (err) {
      console.error('Erreur lors du changement de statut:', err);
    }
  };

  // Marquer toutes comme lues
  const markAllAsRead = async () => {
    if (isDemoMode) {
      setNotifications(prev => prev.map(n => ({ ...n, read: true })));
      success('Toutes les notifications ont été marquées comme lues');
      return;
    }

    try {
      const response = await fetch('/api/notifications/read-all', {
        method: 'POST'
      });
      
      if (response.ok) {
        setNotifications(prev => prev.map(n => ({ ...n, read: true })));
        success('Toutes les notifications ont été marquées comme lues');
      }
    } catch (err) {
      error('Erreur lors du marquage des notifications');
    }
  };

  // Supprimer une notification
  const deleteNotification = async (notificationId: string) => {
    if (isDemoMode) {
      setNotifications(prev => prev.filter(n => n.id !== notificationId));
      return;
    }

    try {
      const response = await fetch(`/api/notifications/${notificationId}`, {
        method: 'DELETE'
      });
      
      if (response.ok) {
        setNotifications(prev => prev.filter(n => n.id !== notificationId));
      }
    } catch (err) {
      console.error('Erreur lors de la suppression:', err);
    }
  };

  // Supprimer toutes les notifications lues
  const deleteAllRead = async () => {
    if (isDemoMode) {
      setNotifications(prev => prev.filter(n => !n.read));
      return;
    }

    try {
      const response = await fetch('/api/notifications/delete-read', {
        method: 'DELETE'
      });
      
      if (response.ok) {
        setNotifications(prev => prev.filter(n => !n.read));
        success('Notifications lues supprimées');
      }
    } catch (err) {
      error('Erreur lors de la suppression');
    }
  };

  useEffect(() => {
    loadNotifications();
  }, [user, isDemoMode]);

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'success':
        return <CheckCircleIcon className="w-6 h-6 text-green-500" />;
      case 'error':
        return <ExclamationTriangleIcon className="w-6 h-6 text-red-500" />;
      case 'warning':
        return <ExclamationTriangleIcon className="w-6 h-6 text-yellow-500" />;
      case 'info':
        return <InformationCircleIcon className="w-6 h-6 text-blue-500" />;
      case 'diagnostic':
        return <CpuChipIcon className="w-6 h-6 text-green-500" />;
      case 'order':
        return <HeartIcon className="w-6 h-6 text-orange-500" />;
      case 'user':
        return <UsersIcon className="w-6 h-6 text-blue-500" />;
      default:
        return <BellIcon className="w-6 h-6 text-gray-500" />;
    }
  };

  const getNotificationColor = (type: string) => {
    switch (type) {
      case 'success':
        return 'bg-green-50 border-green-200';
      case 'error':
        return 'bg-red-50 border-red-200';
      case 'warning':
        return 'bg-yellow-50 border-yellow-200';
      case 'info':
        return 'bg-blue-50 border-blue-200';
      case 'diagnostic':
        return 'bg-green-50 border-green-200';
      case 'order':
        return 'bg-orange-50 border-orange-200';
      case 'user':
        return 'bg-blue-50 border-blue-200';
      default:
        return 'bg-gray-50 border-gray-200';
    }
  };

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / (1000 * 60));
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    if (diffMins < 1) return 'À l\'instant';
    if (diffMins < 60) return `Il y a ${diffMins} min`;
    if (diffHours < 24) return `Il y a ${diffHours}h`;
    if (diffDays < 7) return `Il y a ${diffDays}j`;
    return date.toLocaleDateString('fr-FR');
  };

  // Filtrer les notifications
  const filteredNotifications = notifications.filter(notification => {
    const matchesFilter = filter === 'all' || 
      (filter === 'unread' && !notification.read) || 
      (filter === 'read' && notification.read);
    
    const matchesType = typeFilter === 'all' || notification.type === typeFilter;
    
    return matchesFilter && matchesType;
  });

  const unreadCount = notifications.filter(n => !n.read).length;
  const readCount = notifications.filter(n => n.read).length;

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-orange-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Chargement des notifications...</p>
        </div>
      </div>
    );
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-blue-50">
        {/* Header */}
        <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 bg-gradient-to-r from-orange-500 to-blue-600 rounded-lg flex items-center justify-center">
                  <BellIcon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-semibold text-gray-900">Notifications</h1>
                  <p className="text-sm text-gray-600">
                    {notifications.length} notification{notifications.length > 1 ? 's' : ''} 
                    ({unreadCount} non lue{unreadCount > 1 ? 's' : ''})
                  </p>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                {unreadCount > 0 && (
                  <button
                    onClick={markAllAsRead}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
                    aria-label="Tout marquer comme lu"
                  >
                    Tout marquer comme lu
                  </button>
                )}
                {readCount > 0 && (
                  <button
                    onClick={deleteAllRead}
                    className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium"
                    aria-label="Supprimer les notifications lues"
                  >
                    Supprimer les lues
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Filtres */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl shadow-lg p-6 mb-8"
          >
            <div className="flex items-center space-x-4 mb-4">
              <FunnelIcon className="w-5 h-5 text-gray-500" />
              <h3 className="font-semibold text-gray-900">Filtres</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Statut
                </label>
                <select
                  value={filter}
                  onChange={(e) => setFilter(e.target.value as any)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  aria-label="Filtrer par statut"
                >
                  <option value="all">Toutes</option>
                  <option value="unread">Non lues</option>
                  <option value="read">Lues</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Type
                </label>
                <select
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  aria-label="Filtrer par type de notification"
                >
                  <option value="all">Tous les types</option>
                  <option value="diagnostic">Diagnostics</option>
                  <option value="order">Commandes</option>
                  <option value="user">Utilisateurs</option>
                  <option value="success">Succès</option>
                  <option value="warning">Avertissements</option>
                  <option value="error">Erreurs</option>
                  <option value="info">Informations</option>
                </select>
              </div>
            </div>
          </motion.div>

          {/* Liste des notifications */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="space-y-4"
          >
            {filteredNotifications.length === 0 ? (
              <div className="bg-white rounded-xl shadow-lg p-12 text-center">
                <BellIcon className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Aucune notification
                </h3>
                <p className="text-gray-600">
                  {filter === 'all' 
                    ? 'Vous n\'avez pas encore de notifications'
                    : `Aucune notification ${filter === 'unread' ? 'non lue' : 'lue'}`
                  }
                </p>
              </div>
            ) : (
              filteredNotifications.map((notification, index) => (
                <motion.div
                  key={notification.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className={`bg-white rounded-xl shadow-lg border ${getNotificationColor(notification.type)} ${
                    !notification.read ? 'ring-2 ring-blue-200' : ''
                  }`}
                >
                  <div className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="flex-shrink-0">
                        {getNotificationIcon(notification.type)}
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h4 className={`text-lg font-semibold ${
                              !notification.read ? 'text-gray-900' : 'text-gray-700'
                            }`}>
                              {notification.title}
                            </h4>
                            <p className="text-gray-600 mt-2">
                              {notification.message}
                            </p>
                            <p className="text-sm text-gray-400 mt-3">
                              {formatTimestamp(notification.timestamp)}
                            </p>
                          </div>
                          
                          <div className="flex items-center space-x-2 ml-4">
                            <button
                              onClick={() => toggleRead(notification.id)}
                              className={`p-2 rounded-full transition-colors ${
                                notification.read 
                                  ? 'hover:bg-gray-100' 
                                  : 'hover:bg-blue-100'
                              }`}
                              title={notification.read ? 'Marquer comme non lue' : 'Marquer comme lue'}
                            >
                              {notification.read ? (
                                <EyeSlashIcon className="w-5 h-5 text-gray-500" />
                              ) : (
                                <EyeIcon className="w-5 h-5 text-blue-500" />
                              )}
                            </button>
                            
                            <button
                              onClick={() => deleteNotification(notification.id)}
                              className="p-2 hover:bg-red-100 rounded-full transition-colors"
                              title="Supprimer la notification"
                            >
                              <TrashIcon className="w-5 h-5 text-red-500" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </motion.div>
        </div>
      </div>
    </ProtectedRoute>
  );
}