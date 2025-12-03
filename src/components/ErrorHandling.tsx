'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  ExclamationTriangleIcon, 
  CheckCircleIcon, 
  InformationCircleIcon,
  XMarkIcon,
  BellIcon,
  ArrowPathIcon,
  ShieldCheckIcon
} from '@heroicons/react/24/outline';
import { useNotification } from '@/components/NotificationSystem';

interface ErrorState {
  hasError: boolean;
  error: Error | null;
  errorInfo: any;
}

interface ErrorBoundaryProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
  onError?: (error: Error, errorInfo: any) => void;
}

export function ErrorBoundary({ children, fallback, onError }: ErrorBoundaryProps) {
  const [errorState, setErrorState] = useState<ErrorState>({
    hasError: false,
    error: null,
    errorInfo: null
  });

  const { addNotification } = useNotification();

  useEffect(() => {
    const handleError = (event: ErrorEvent) => {
      const error = new Error(event.message);
      setErrorState({
        hasError: true,
        error,
        errorInfo: {
          filename: event.filename,
          lineno: event.lineno,
          colno: event.colno
        }
      });
      
      onError?.(error, {
        filename: event.filename,
        lineno: event.lineno,
        colno: event.colno
      });
      
      addNotification({
        type: 'error',
        title: 'Erreur JavaScript',
        message: event.message
      });
    };

    const handleUnhandledRejection = (event: PromiseRejectionEvent) => {
      const error = new Error(event.reason?.toString() || 'Une erreur inattendue s\'est produite');
      setErrorState({
        hasError: true,
        error,
        errorInfo: { reason: event.reason }
      });
      
      onError?.(error, { reason: event.reason });
      addNotification({
        type: 'error',
        title: 'Erreur Promise',
        message: event.reason?.toString() || 'Une erreur inattendue s\'est produite'
      });
    };

    window.addEventListener('error', handleError);
    window.addEventListener('unhandledrejection', handleUnhandledRejection);

    return () => {
      window.removeEventListener('error', handleError);
      window.removeEventListener('unhandledrejection', handleUnhandledRejection);
    };
  }, [onError, addNotification]);

  if (errorState.hasError) {
    if (fallback) {
      return <>{fallback}</>;
    }

    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-orange-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-xl shadow-xl p-8 max-w-lg w-full"
        >
          <div className="text-center mb-6">
            <div className="w-16 h-16 bg-gradient-to-r from-red-500 to-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <ExclamationTriangleIcon className="w-8 h-8 text-white" />
            </div>
            
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Oups ! Une erreur s'est produite
            </h2>
            
            <p className="text-gray-600">
              {errorState.error?.message || 'Une erreur inattendue s\'est produite. Veuillez réessayer.'}
            </p>
          </div>

          {/* Détails de l'erreur (développement uniquement) */}
          {process.env.NODE_ENV === 'development' && errorState.errorInfo && (
            <details className="mb-6 p-4 bg-gray-50 rounded-lg">
              <summary className="cursor-pointer text-sm font-medium text-gray-700 mb-2">
                Détails techniques (développement)
              </summary>
              <pre className="text-xs text-gray-600 overflow-x-auto">
                {JSON.stringify(errorState.errorInfo, null, 2)}
              </pre>
            </details>
          )}
          
          <div className="space-y-3">
            <button
              onClick={() => {
                setErrorState({ hasError: false, error: null, errorInfo: null });
                window.location.reload();
              }}
              className="w-full bg-gradient-to-r from-orange-500 to-blue-600 text-white py-3 px-4 rounded-lg hover:from-orange-600 hover:to-blue-700 transition-all duration-200 flex items-center justify-center space-x-2"
            >
              <ArrowPathIcon className="w-5 h-5" />
              <span>Recharger la page</span>
            </button>
            
            <button
              onClick={() => window.history.back()}
              className="w-full border border-gray-300 text-gray-700 py-3 px-4 rounded-lg hover:bg-gray-50 transition-colors flex items-center justify-center space-x-2"
            >
              <span>Retour</span>
            </button>
            
            <button
              onClick={() => {
                setErrorState({ hasError: false, error: null, errorInfo: null });
              }}
              className="w-full text-gray-500 py-2 px-4 rounded-lg hover:bg-gray-50 transition-colors text-sm"
            >
              Réessayer
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return <>{children}</>;
}

// Hook pour gérer les erreurs de manière centralisée
export function useErrorHandler() {
  const { addNotification } = useNotification();

  const handleError = (error: Error | string, context?: string) => {
    const errorMessage = typeof error === 'string' ? error : error.message;
    const title = context ? `Erreur ${context}` : 'Erreur';
    
    console.error(`[${context || 'App'}]`, error);
    addNotification({
      type: 'error',
      title,
      message: errorMessage
    });
  };

  const handleWarning = (message: string, context?: string) => {
    const title = context ? `Attention ${context}` : 'Attention';
    addNotification({
      type: 'warning',
      title,
      message
    });
  };

  const handleAsyncError = async <T,>(
    asyncFn: () => Promise<T>,
    context?: string
  ): Promise<T | null> => {
    try {
      return await asyncFn();
    } catch (error) {
      handleError(error as Error, context);
      return null;
    }
  };

  return { handleError, handleWarning, handleAsyncError };
}

// Composant pour gérer les états de chargement avec retry
export function LoadingState({ 
  message = 'Chargement...', 
  size = 'md',
  onRetry,
  showRetry = false
}: { 
  message?: string; 
  size?: 'sm' | 'md' | 'lg';
  onRetry?: () => void;
  showRetry?: boolean;
}) {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12'
  };

  return (
    <div className="flex flex-col items-center justify-center p-8">
      <div className={`${sizeClasses[size]} border-2 border-orange-600 border-t-transparent rounded-full animate-spin mb-4`}></div>
      <p className="text-gray-600 mb-4">{message}</p>
      
      {showRetry && onRetry && (
        <button
          onClick={onRetry}
          className="flex items-center space-x-2 text-orange-600 hover:text-orange-700 transition-colors"
        >
          <ArrowPathIcon className="w-4 h-4" />
          <span className="text-sm">Réessayer</span>
        </button>
      )}
    </div>
  );
}

// Composant pour gérer les états vides avec actions
export function EmptyState({ 
  icon: Icon, 
  title, 
  description, 
  action,
  secondaryAction
}: { 
  icon: React.ComponentType<{ className?: string }>; 
  title: string; 
  description: string; 
  action?: React.ReactNode;
  secondaryAction?: React.ReactNode;
}) {
  return (
    <div className="text-center py-12">
      <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
        <Icon className="w-8 h-8 text-gray-400" />
      </div>
      <h3 className="text-lg font-semibold text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-600 mb-6 max-w-md mx-auto">{description}</p>
      
      <div className="space-y-3">
        {action && <div>{action}</div>}
        {secondaryAction && <div>{secondaryAction}</div>}
      </div>
    </div>
  );
}

// Composant pour afficher les erreurs de réseau
export function NetworkError({ 
  onRetry, 
  message = 'Problème de connexion' 
}: { 
  onRetry?: () => void; 
  message?: string;
}) {
  return (
    <div className="text-center py-8">
      <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
        <ExclamationTriangleIcon className="w-8 h-8 text-red-500" />
      </div>
      <h3 className="text-lg font-semibold text-gray-900 mb-2">
        {message}
      </h3>
      <p className="text-gray-600 mb-6">
        Vérifiez votre connexion internet et réessayez.
      </p>
      
      {onRetry && (
        <button
          onClick={onRetry}
          className="bg-gradient-to-r from-orange-500 to-blue-600 text-white px-6 py-3 rounded-lg hover:from-orange-600 hover:to-blue-700 transition-all duration-200 flex items-center space-x-2 mx-auto"
        >
          <ArrowPathIcon className="w-5 h-5" />
          <span>Réessayer</span>
        </button>
      )}
    </div>
  );
}

// Hook pour gérer les états de chargement
export function useLoadingState(initialState = false) {
  const [isLoading, setIsLoading] = useState(initialState);
  const [error, setError] = useState<string | null>(null);

  const startLoading = () => {
    setIsLoading(true);
    setError(null);
  };

  const stopLoading = () => {
    setIsLoading(false);
  };

  const setLoadingError = (errorMessage: string) => {
    setError(errorMessage);
    setIsLoading(false);
  };

  const clearError = () => {
    setError(null);
  };

  return {
    isLoading,
    error,
    startLoading,
    stopLoading,
    setLoadingError,
    clearError
  };
}

// Composant pour les erreurs de validation de formulaire
export function ValidationError({ 
  errors, 
  field 
}: { 
  errors: Record<string, string[]>; 
  field: string;
}) {
  const fieldErrors = errors[field];
  
  if (!fieldErrors || fieldErrors.length === 0) {
    return null;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="mt-1"
    >
      {fieldErrors.map((error, index) => (
        <p key={index} className="text-sm text-red-600 flex items-center space-x-1">
          <ExclamationTriangleIcon className="w-4 h-4" />
          <span>{error}</span>
        </p>
      ))}
    </motion.div>
  );
}
