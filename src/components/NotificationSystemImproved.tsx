'use client';

import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  CheckCircleIcon, 
  ExclamationTriangleIcon, 
  InformationCircleIcon, 
  XCircleIcon,
  XMarkIcon,
  BellIcon
} from '@heroicons/react/24/outline';

// Types pour les notifications
export type NotificationType = 'success' | 'error' | 'warning' | 'info';

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  duration?: number; // en millisecondes, 0 = permanent
  actions?: NotificationAction[];
  persistent?: boolean;
  icon?: React.ReactNode;
  timestamp?: Date;
}

export interface NotificationAction {
  label: string;
  action: () => void;
  style?: 'primary' | 'secondary' | 'danger';
}

interface NotificationContextType {
  notifications: Notification[];
  addNotification: (notification: Omit<Notification, 'id' | 'timestamp'>) => string;
  removeNotification: (id: string) => void;
  clearAllNotifications: () => void;
  showSuccess: (title: string, message: string, options?: Partial<Notification>) => string;
  showError: (title: string, message: string, options?: Partial<Notification>) => string;
  showWarning: (title: string, message: string, options?: Partial<Notification>) => string;
  showInfo: (title: string, message: string, options?: Partial<Notification>) => string;
}

// Context
const NotificationContext = createContext<NotificationContextType | null>(null);

// Hook pour utiliser les notifications
export function useNotifications() {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotifications must be used within a NotificationProvider');
  }
  return context;
}

// Provider
interface NotificationProviderProps {
  children: React.ReactNode;
  maxNotifications?: number;
  defaultDuration?: number;
  position?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left' | 'top-center' | 'bottom-center';
}

export function NotificationProvider({ 
  children, 
  maxNotifications = 5,
  defaultDuration = 5000,
  position = 'top-right'
}: NotificationProviderProps) {
  const [notifications, setNotifications] = useState<Notification[]>([]);

  // Ajouter une notification
  const addNotification = useCallback((notification: Omit<Notification, 'id' | 'timestamp'>) => {
    const id = Math.random().toString(36).substring(2, 15);
    const newNotification: Notification = {
      ...notification,
      id,
      timestamp: new Date(),
      duration: notification.duration ?? defaultDuration
    };

    setNotifications(prev => {
      const updated = [newNotification, ...prev];
      // Limiter le nombre de notifications
      return updated.slice(0, maxNotifications);
    });

    // Auto-suppression si durée définie
    if (newNotification.duration && newNotification.duration > 0) {
      setTimeout(() => {
        removeNotification(id);
      }, newNotification.duration);
    }

    return id;
  }, [defaultDuration, maxNotifications]);

  // Supprimer une notification
  const removeNotification = useCallback((id: string) => {
    setNotifications(prev => prev.filter(notification => notification.id !== id));
  }, []);

  // Vider toutes les notifications
  const clearAllNotifications = useCallback(() => {
    setNotifications([]);
  }, []);

  // Raccourcis pour les types courants
  const showSuccess = useCallback((title: string, message: string, options?: Partial<Notification>) => {
    return addNotification({ ...options, type: 'success', title, message });
  }, [addNotification]);

  const showError = useCallback((title: string, message: string, options?: Partial<Notification>) => {
    return addNotification({ ...options, type: 'error', title, message, duration: 0 }); // Erreurs persistantes par défaut
  }, [addNotification]);

  const showWarning = useCallback((title: string, message: string, options?: Partial<Notification>) => {
    return addNotification({ ...options, type: 'warning', title, message });
  }, [addNotification]);

  const showInfo = useCallback((title: string, message: string, options?: Partial<Notification>) => {
    return addNotification({ ...options, type: 'info', title, message });
  }, [addNotification]);

  const contextValue: NotificationContextType = {
    notifications,
    addNotification,
    removeNotification,
    clearAllNotifications,
    showSuccess,
    showError,
    showWarning,
    showInfo
  };

  return (
    <NotificationContext.Provider value={contextValue}>
      {children}
      <NotificationContainer position={position} />
    </NotificationContext.Provider>
  );
}

// Container pour afficher les notifications
interface NotificationContainerProps {
  position: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left' | 'top-center' | 'bottom-center';
}

function NotificationContainer({ position }: NotificationContainerProps) {
  const { notifications, removeNotification } = useNotifications();

  const getPositionClasses = () => {
    const baseClasses = 'fixed z-50 pointer-events-none';
    switch (position) {
      case 'top-right':
        return `${baseClasses} top-4 right-4 space-y-4`;
      case 'top-left':
        return `${baseClasses} top-4 left-4 space-y-4`;
      case 'bottom-right':
        return `${baseClasses} bottom-4 right-4 space-y-4`;
      case 'bottom-left':
        return `${baseClasses} bottom-4 left-4 space-y-4`;
      case 'top-center':
        return `${baseClasses} top-4 left-1/2 transform -translate-x-1/2 space-y-4`;
      case 'bottom-center':
        return `${baseClasses} bottom-4 left-1/2 transform -translate-x-1/2 space-y-4`;
      default:
        return `${baseClasses} top-4 right-4 space-y-4`;
    }
  };

  const getAnimationDirection = () => {
    if (position.includes('left')) {
      return { x: -100, opacity: 0 };
    } else if (position.includes('right')) {
      return { x: 100, opacity: 0 };
    } else {
      return { y: position.includes('top') ? -100 : 100, opacity: 0 };
    }
  };

  return (
    <div className={getPositionClasses()}>
      <AnimatePresence mode="popLayout">
        {notifications.map((notification) => (
          <NotificationItem
            key={notification.id}
            notification={notification}
            onRemove={removeNotification}
            animationDirection={getAnimationDirection()}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}

// Composant pour une notification individuelle
interface NotificationItemProps {
  notification: Notification;
  onRemove: (id: string) => void;
  animationDirection: { x?: number; y?: number; opacity: number };
}

function NotificationItem({ notification, onRemove, animationDirection }: NotificationItemProps) {
  const [isHovered, setIsHovered] = useState(false);

  // Icônes par type
  const getIcon = () => {
    if (notification.icon) return notification.icon;
    
    const iconClasses = "w-6 h-6";
    switch (notification.type) {
      case 'success':
        return <CheckCircleIcon className={`${iconClasses} text-green-600`} />;
      case 'error':
        return <XCircleIcon className={`${iconClasses} text-red-600`} />;
      case 'warning':
        return <ExclamationTriangleIcon className={`${iconClasses} text-orange-600`} />;
      case 'info':
        return <InformationCircleIcon className={`${iconClasses} text-blue-600`} />;
      default:
        return <BellIcon className={`${iconClasses} text-gray-600`} />;
    }
  };

  // Couleurs par type
  const getTypeClasses = () => {
    switch (notification.type) {
      case 'success':
        return 'bg-green-50 border-green-200 text-green-800';
      case 'error':
        return 'bg-red-50 border-red-200 text-red-800';
      case 'warning':
        return 'bg-orange-50 border-orange-200 text-orange-800';
      case 'info':
        return 'bg-blue-50 border-blue-200 text-blue-800';
      default:
        return 'bg-white border-gray-200 text-gray-800';
    }
  };

  // Couleur de la barre de progression
  const getProgressBarColor = () => {
    switch (notification.type) {
      case 'success':
        return 'bg-green-600';
      case 'error':
        return 'bg-red-600';
      case 'warning':
        return 'bg-orange-600';
      case 'info':
        return 'bg-blue-600';
      default:
        return 'bg-gray-600';
    }
  };

  return (
    <motion.div
      layout
      initial={animationDirection}
      animate={{ x: 0, y: 0, opacity: 1 }}
      exit={animationDirection}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className="pointer-events-auto"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className={`
        relative overflow-hidden rounded-2xl border shadow-lg backdrop-blur-sm max-w-sm w-full
        ${getTypeClasses()}
      `}>
        {/* Barre de progression (si durée définie) */}
        {notification.duration && notification.duration > 0 && !isHovered && (
          <motion.div
            className={`absolute bottom-0 left-0 h-1 ${getProgressBarColor()}`}
            initial={{ width: '100%' }}
            animate={{ width: '0%' }}
            transition={{ duration: notification.duration / 1000, ease: "linear" }}
          />
        )}

        <div className="p-4">
          <div className="flex items-start space-x-3">
            {/* Icône */}
            <div className="flex-shrink-0 mt-0.5">
              {getIcon()}
            </div>

            {/* Contenu */}
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-semibold leading-5">
                {notification.title}
              </h4>
              <p className="mt-1 text-sm opacity-90 leading-5">
                {notification.message}
              </p>

              {/* Actions */}
              {notification.actions && notification.actions.length > 0 && (
                <div className="mt-3 flex space-x-2">
                  {notification.actions.map((action, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        action.action();
                        if (!notification.persistent) {
                          onRemove(notification.id);
                        }
                      }}
                      className={`text-xs font-medium px-3 py-1.5 rounded-lg transition-colors ${
                        action.style === 'primary' 
                          ? 'bg-orange-600 text-white hover:bg-orange-700'
                          : action.style === 'danger'
                          ? 'bg-red-600 text-white hover:bg-red-700'
                          : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-300'
                      }`}
                    >
                      {action.label}
                    </button>
                  ))}
                </div>
              )}

              {/* Timestamp */}
              {notification.timestamp && (
                <p className="mt-2 text-xs opacity-60">
                  {notification.timestamp.toLocaleTimeString()}
                </p>
              )}
            </div>

            {/* Bouton fermer */}
            <motion.button
              onClick={() => onRemove(notification.id)}
              className="flex-shrink-0 p-1.5 rounded-lg hover:bg-black/10 transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <XMarkIcon className="w-4 h-4" />
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// Hook utilitaire pour les notifications de diagnostic
export function useDiagnosticNotifications() {
  const { showSuccess, showError, showWarning, showInfo } = useNotifications();

  const notifyDiagnosticStart = () => {
    return showInfo(
      "Diagnostic en cours",
      "Analyse de vos symptômes en cours...",
      { duration: 3000 }
    );
  };

  const notifyDiagnosticSuccess = (pathologyCount: number) => {
    return showSuccess(
      "Diagnostic terminé",
      `${pathologyCount} pathologies potentielles identifiées`,
      { duration: 5000 }
    );
  };

  const notifyDiagnosticError = (error: string) => {
    return showError(
      "Erreur de diagnostic",
      error,
      {
        actions: [
          {
            label: "Réessayer",
            action: () => window.location.reload(),
            style: 'primary'
          },
          {
            label: "Support",
            action: () => window.open('/contact', '_blank'),
            style: 'secondary'
          }
        ]
      }
    );
  };

  const notifyUrgentCase = () => {
    return showWarning(
      "⚠️ Situation nécessitant attention",
      "Certains symptômes peuvent nécessiter une consultation médicale",
      {
        duration: 0, // Persistant
        actions: [
          {
            label: "Voir les recommandations",
            action: () => {}, // Sera défini par le composant appelant
            style: 'primary'
          }
        ]
      }
    );
  };

  return {
    notifyDiagnosticStart,
    notifyDiagnosticSuccess,
    notifyDiagnosticError,
    notifyUrgentCase
  };
}

export default NotificationProvider;
