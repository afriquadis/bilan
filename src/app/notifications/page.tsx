'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BellIcon,
  CheckIcon,
  XMarkIcon,
  ExclamationTriangleIcon,
  InformationCircleIcon,
  CheckCircleIcon,
  HeartIcon,
  ShoppingCartIcon,
  UserIcon,
  CalendarIcon,
  ClockIcon,
  TrashIcon,
  EyeIcon,
  EyeSlashIcon,
  FilterIcon,
  SortAscendingIcon
} from '@heroicons/react/24/outline';

interface Notification {
  id: string;
  type: 'info' | 'success' | 'warning' | 'error' | 'diagnostic' | 'product' | 'system';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  actionUrl?: string;
  actionText?: string;
  priority: 'low' | 'medium' | 'high';
  category: 'system' | 'diagnostic' | 'product' | 'account' | 'security';
}

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'unread' | 'read'>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'date' | 'priority' | 'type'>('date');
  const [showRead, setShowRead] = useState(true);

  useEffect(() => {
    loadNotifications();
  }, []);

  const loadNotifications = () => {
    // Simulation de notifications
    const mockNotifications: Notification[] = [
      {
        id: '1',
        type: 'diagnostic',
        title: 'Nouveau diagnostic terminé',
        message: 'Votre diagnostic pour "Fatigue générale" a été analysé avec succès. Consultez vos résultats.',
        timestamp: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
        read: false,
        actionUrl: '/diagnostic/results',
        actionText: 'Voir les résultats',
        priority: 'high',
        category: 'diagnostic'
      },
      {
        id: '2',
        type: 'product',
        title: 'Produit disponible',
        message: 'Le produit "CARDIOMAIDE" que vous avez demandé est maintenant disponible en stock.',
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
        read: false,
        actionUrl: '/pharmacie',
        actionText: 'Voir le produit',
        priority: 'medium',
        category: 'product'
      },
      {
        id: '3',
        type: 'success',
        title: 'Commande confirmée',
        message: 'Votre commande #12345 a été confirmée et sera expédiée dans les 24h.',
        timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
        read: true,
        actionUrl: '/orders/12345',
        actionText: 'Suivre la commande',
        priority: 'medium',
        category: 'product'
      },
      {
        id: '4',
        type: 'warning',
        title: 'Mise à jour requise',
        message: 'Une nouvelle version de l\'application est disponible. Mettez à jour pour de meilleures performances.',
        timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
        read: false,
        actionText: 'Mettre à jour',
        priority: 'low',
        category: 'system'
      },
      {
        id: '5',
        type: 'info',
        title: 'Nouvelle fonctionnalité',
        message: 'Découvrez notre nouveau système de consultation virtuelle avec Dr. AfriHealth !',
        timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
        read: true,
        actionUrl: '/consultation',
        actionText: 'Essayer maintenant',
        priority: 'low',
        category: 'system'
      },
      {
        id: '6',
        type: 'security',
        title: 'Connexion détectée',
        message: 'Une nouvelle connexion a été détectée depuis un appareil inconnu. Si ce n\'est pas vous, changez votre mot de passe.',
        timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
        read: false,
        actionUrl: '/profile/security',
        actionText: 'Vérifier la sécurité',
        priority: 'high',
        category: 'security'
      },
      {
        id: '7',
        type: 'account',
        title: 'Profil mis à jour',
        message: 'Vos informations de profil ont été mises à jour avec succès.',
        timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
        read: true,
        actionUrl: '/profile',
        actionText: 'Voir le profil',
        priority: 'low',
        category: 'account'
      },
      {
        id: '8',
        type: 'error',
        title: 'Erreur de paiement',
        message: 'Le paiement de votre commande #12346 a échoué. Veuillez réessayer ou utiliser un autre mode de paiement.',
        timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
        read: false,
        actionUrl: '/orders/12346/payment',
        actionText: 'Réessayer le paiement',
        priority: 'high',
        category: 'product'
      }
    ];

    setNotifications(mockNotifications);
    setLoading(false);
  };

  const markAsRead = (id: string) => {
    setNotifications(prev => 
      prev.map(notification => 
        notification.id === id 
          ? { ...notification, read: true }
          : notification
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev => 
      prev.map(notification => ({ ...notification, read: true }))
    );
  };

  const deleteNotification = (id: string) => {
    setNotifications(prev => prev.filter(notification => notification.id !== id));
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'diagnostic':
        return <HeartIcon className="w-5 h-5" />;
      case 'product':
        return <ShoppingCartIcon className="w-5 h-5" />;
      case 'account':
        return <UserIcon className="w-5 h-5" />;
      case 'system':
        return <InformationCircleIcon className="w-5 h-5" />;
      case 'security':
        return <ExclamationTriangleIcon className="w-5 h-5" />;
      case 'success':
        return <CheckCircleIcon className="w-5 h-5" />;
      case 'warning':
        return <ExclamationTriangleIcon className="w-5 h-5" />;
      case 'error':
        return <XMarkIcon className="w-5 h-5" />;
      default:
        return <BellIcon className="w-5 h-5" />;
    }
  };

  const getNotificationColor = (type: string) => {
    switch (type) {
      case 'diagnostic':
        return 'bg-blue-100 text-blue-600';
      case 'product':
        return 'bg-green-100 text-green-600';
      case 'account':
        return 'bg-purple-100 text-purple-600';
      case 'system':
        return 'bg-gray-100 text-gray-600';
      case 'security':
        return 'bg-red-100 text-red-600';
      case 'success':
        return 'bg-green-100 text-green-600';
      case 'warning':
        return 'bg-yellow-100 text-yellow-600';
      case 'error':
        return 'bg-red-100 text-red-600';
      default:
        return 'bg-gray-100 text-gray-600';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'border-l-red-500';
      case 'medium':
        return 'border-l-yellow-500';
      case 'low':
        return 'border-l-green-500';
      default:
        return 'border-l-gray-500';
    }
  };

  const formatTimeAgo = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);
    
    if (diffInSeconds < 60) return 'À l\'instant';
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h`;
    return `${Math.floor(diffInSeconds / 86400)}j`;
  };

  const filteredNotifications = notifications
    .filter(notification => {
      const matchesFilter = filter === 'all' || 
        (filter === 'unread' && !notification.read) || 
        (filter === 'read' && notification.read);
      
      const matchesCategory = categoryFilter === 'all' || notification.category === categoryFilter;
      const matchesRead = showRead || !notification.read;
      
      return matchesFilter && matchesCategory && matchesRead;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'priority':
          const priorityOrder = { high: 3, medium: 2, low: 1 };
          return priorityOrder[b.priority] - priorityOrder[a.priority];
        case 'type':
          return a.type.localeCompare(b.type);
        default:
          return new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime();
      }
    });

  const unreadCount = notifications.filter(n => !n.read).length;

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
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-blue-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <BellIcon className="w-8 h-8 text-orange-600" />
              <h1 className="text-xl font-semibold text-gray-900">Notifications</h1>
              {unreadCount > 0 && (
                <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                  {unreadCount}
                </span>
              )}
            </div>
            
            <div className="flex items-center space-x-4">
              {unreadCount > 0 && (
                <button
                  onClick={markAllAsRead}
                  className="px-4 py-2 text-sm text-orange-600 hover:text-orange-700 transition-colors"
                >
                  Tout marquer comme lu
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Contenu principal */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Filtres */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl p-6 shadow-lg mb-8"
        >
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Filtrer par statut</label>
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value as any)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              >
                <option value="all">Toutes</option>
                <option value="unread">Non lues</option>
                <option value="read">Lues</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Filtrer par catégorie</label>
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              >
                <option value="all">Toutes les catégories</option>
                <option value="diagnostic">Diagnostic</option>
                <option value="product">Produits</option>
                <option value="account">Compte</option>
                <option value="system">Système</option>
                <option value="security">Sécurité</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Trier par</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              >
                <option value="date">Date</option>
                <option value="priority">Priorité</option>
                <option value="type">Type</option>
              </select>
            </div>
            
            <div className="flex items-end">
              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={showRead}
                  onChange={(e) => setShowRead(e.target.checked)}
                  className="rounded border-gray-300 text-orange-600 focus:ring-orange-500"
                />
                <span className="text-sm text-gray-700">Afficher les lues</span>
              </label>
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
            <div className="bg-white rounded-xl p-12 shadow-lg text-center">
              <BellIcon className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Aucune notification
              </h3>
              <p className="text-gray-600">
                Vous n'avez aucune notification correspondant à vos filtres.
              </p>
            </div>
          ) : (
            <AnimatePresence>
              {filteredNotifications.map((notification, index) => (
                <motion.div
                  key={notification.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ delay: index * 0.1 }}
                  className={`bg-white rounded-xl p-6 shadow-lg border-l-4 ${getPriorityColor(notification.priority)} ${
                    !notification.read ? 'ring-2 ring-orange-200' : ''
                  }`}
                >
                  <div className="flex items-start space-x-4">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${getNotificationColor(notification.type)}`}>
                      {getNotificationIcon(notification.type)}
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h3 className={`text-lg font-semibold ${!notification.read ? 'text-gray-900' : 'text-gray-600'}`}>
                            {notification.title}
                          </h3>
                          <p className="text-gray-600 mt-1">{notification.message}</p>
                          
                          <div className="flex items-center space-x-4 mt-3">
                            <div className="flex items-center space-x-1 text-sm text-gray-500">
                              <ClockIcon className="w-4 h-4" />
                              <span>{formatTimeAgo(notification.timestamp)}</span>
                            </div>
                            
                            <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                              notification.priority === 'high' ? 'bg-red-100 text-red-800' :
                              notification.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                              'bg-green-100 text-green-800'
                            }`}>
                              {notification.priority === 'high' ? 'Haute' :
                               notification.priority === 'medium' ? 'Moyenne' : 'Basse'} priorité
                            </span>
                            
                            <span className="px-2 py-1 text-xs font-medium rounded-full bg-gray-100 text-gray-800">
                              {notification.category}
                            </span>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-2 ml-4">
                          {!notification.read && (
                            <button
                              onClick={() => markAsRead(notification.id)}
                              className="p-2 text-gray-400 hover:text-green-600 transition-colors"
                              title="Marquer comme lu"
                            >
                              <EyeIcon className="w-5 h-5" />
                            </button>
                          )}
                          
                          {notification.actionUrl && notification.actionText && (
                            <a
                              href={notification.actionUrl}
                              className="px-4 py-2 bg-gradient-to-r from-orange-500 to-blue-600 text-white text-sm rounded-lg hover:from-orange-600 hover:to-blue-700 transition-all duration-200"
                            >
                              {notification.actionText}
                            </a>
                          )}
                          
                          <button
                            onClick={() => deleteNotification(notification.id)}
                            className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                            title="Supprimer"
                          >
                            <TrashIcon className="w-5 h-5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          )}
        </motion.div>

        {/* Statistiques */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-8 bg-white rounded-xl p-6 shadow-lg"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Statistiques</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900">{notifications.length}</div>
              <div className="text-gray-600">Total</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-red-600">{unreadCount}</div>
              <div className="text-gray-600">Non lues</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">{notifications.length - unreadCount}</div>
              <div className="text-gray-600">Lues</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600">
                {notifications.filter(n => n.priority === 'high').length}
              </div>
              <div className="text-gray-600">Haute priorité</div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
