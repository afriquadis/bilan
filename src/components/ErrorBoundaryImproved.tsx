'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { 
  ExclamationTriangleIcon, 
  ArrowPathIcon,
  HomeIcon,
  ChatBubbleLeftRightIcon
} from '@heroicons/react/24/outline';

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
  errorInfo: React.ErrorInfo | null;
}

interface ErrorBoundaryProps {
  children: React.ReactNode;
  fallbackComponent?: React.ComponentType<{ error: Error; resetError: () => void }>;
  onError?: (error: Error, errorInfo: React.ErrorInfo) => void;
}

class ErrorBoundaryImproved extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null
    };
  }

  static getDerivedStateFromError(error: Error): Partial<ErrorBoundaryState> {
    return {
      hasError: true,
      error
    };
  }

  override componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    this.setState({
      error,
      errorInfo
    });

    // Log de l'erreur pour le monitoring
    console.error('🚨 Application Error Caught by Boundary:', {
      error: error.message,
      stack: error.stack,
      componentStack: errorInfo.componentStack,
      timestamp: new Date().toISOString()
    });

    // Callback personnalisé pour le logging externe
    if (this.props.onError) {
      this.props.onError(error, errorInfo);
    }

    // En production, envoyer l'erreur à un service de monitoring
    if (process.env.NODE_ENV === 'production') {
      this.reportErrorToMonitoringService(error, errorInfo);
    }
  }

  private reportErrorToMonitoringService = (error: Error, errorInfo: React.ErrorInfo) => {
    // Exemple d'intégration avec un service de monitoring
    const errorReport = {
      message: error.message,
      stack: error.stack,
      componentStack: errorInfo.componentStack,
      userAgent: navigator.userAgent,
      url: window.location.href,
      timestamp: new Date().toISOString(),
      userId: this.getUserId(), // Fonction à implémenter
      sessionId: this.getSessionId() // Fonction à implémenter
    };

    // Envoyer à votre service de monitoring (Sentry, LogRocket, etc.)
    // fetch('/api/errors', { method: 'POST', body: JSON.stringify(errorReport) });
  };

  private getUserId = (): string => {
    // Récupérer l'ID utilisateur depuis le contexte/localStorage
    return localStorage.getItem('userId') || 'anonymous';
  };

  private getSessionId = (): string => {
    // Générer ou récupérer un ID de session
    let sessionId = sessionStorage.getItem('sessionId');
    if (!sessionId) {
      sessionId = Math.random().toString(36).substring(2, 15);
      sessionStorage.setItem('sessionId', sessionId);
    }
    return sessionId;
  };

  private resetError = () => {
    this.setState({
      hasError: false,
      error: null,
      errorInfo: null
    });
  };

  private reloadPage = () => {
    window.location.reload();
  };

  private goHome = () => {
    window.location.href = '/dashboard';
  };

  private reportBug = () => {
    const errorDetails = encodeURIComponent(
      `Erreur rencontrée dans AFRIQUADIS:\n\n` +
      `Message: ${this.state.error?.message}\n` +
      `Page: ${window.location.href}\n` +
      `Navigateur: ${navigator.userAgent}\n` +
      `Timestamp: ${new Date().toISOString()}`
    );
    
    const subject = encodeURIComponent('🐛 Rapport de bug - AFRIQUADIS');
    const mailto = `mailto:support@afriquadis.com?subject=${subject}&body=${errorDetails}`;
    window.open(mailto);
  };

  override render() {
    if (this.state.hasError) {
      // Si un composant de fallback personnalisé est fourni
      if (this.props.fallbackComponent) {
        const FallbackComponent = this.props.fallbackComponent;
        return <FallbackComponent error={this.state.error!} resetError={this.resetError} />;
      }

      // Interface d'erreur par défaut
      return (
        <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-blue-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="max-w-2xl w-full"
          >
            {/* Card principale */}
            <div className="bg-white rounded-3xl shadow-2xl border border-orange-100 overflow-hidden">
              
              {/* Header avec icône */}
              <div className="bg-gradient-to-r from-orange-500 to-blue-600 px-8 py-6">
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                    <ExclamationTriangleIcon className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h1 className="text-2xl font-bold text-white">
                      Oups ! Une erreur s'est produite
                    </h1>
                    <p className="text-orange-100 mt-1">
                      Nous sommes désolés pour ce désagrément
                    </p>
                  </div>
                </div>
              </div>

              {/* Contenu */}
              <div className="px-8 py-8">
                <div className="mb-8">
                  <h2 className="text-lg font-semibold text-gray-900 mb-3">
                    Que s'est-il passé ?
                  </h2>
                  <p className="text-gray-600 leading-relaxed mb-4">
                    Une erreur technique inattendue s'est produite dans l'application. 
                    Notre équipe technique est automatiquement notifiée et travaille 
                    pour résoudre ce problème.
                  </p>
                  
                  {/* Détails de l'erreur en mode développement */}
                  {process.env.NODE_ENV === 'development' && this.state.error && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      transition={{ delay: 0.3 }}
                      className="mt-6 p-4 bg-red-50 border border-red-200 rounded-xl"
                    >
                      <h3 className="text-sm font-semibold text-red-800 mb-2">
                        Détails techniques (Mode développement)
                      </h3>
                      <p className="text-sm text-red-700 font-mono break-all">
                        {this.state.error.message}
                      </p>
                    </motion.div>
                  )}
                </div>

                {/* Actions */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900">
                    Que pouvez-vous faire ?
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Réessayer */}
                    <motion.button
                      onClick={this.resetError}
                      className="flex items-center justify-center space-x-3 bg-gradient-to-r from-orange-500 to-orange-600 text-white px-6 py-4 rounded-xl font-medium hover:from-orange-600 hover:to-orange-700 transition-all duration-200 shadow-lg hover:shadow-xl"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <ArrowPathIcon className="w-5 h-5" />
                      <span>Réessayer</span>
                    </motion.button>

                    {/* Recharger */}
                    <motion.button
                      onClick={this.reloadPage}
                      className="flex items-center justify-center space-x-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white px-6 py-4 rounded-xl font-medium hover:from-blue-600 hover:to-blue-700 transition-all duration-200 shadow-lg hover:shadow-xl"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <ArrowPathIcon className="w-5 h-5" />
                      <span>Recharger la page</span>
                    </motion.button>

                    {/* Retour accueil */}
                    <motion.button
                      onClick={this.goHome}
                      className="flex items-center justify-center space-x-3 bg-gradient-to-r from-green-500 to-green-600 text-white px-6 py-4 rounded-xl font-medium hover:from-green-600 hover:to-green-700 transition-all duration-200 shadow-lg hover:shadow-xl"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <HomeIcon className="w-5 h-5" />
                      <span>Retour à l'accueil</span>
                    </motion.button>

                    {/* Signaler le bug */}
                    <motion.button
                      onClick={this.reportBug}
                      className="flex items-center justify-center space-x-3 bg-gradient-to-r from-gray-500 to-gray-600 text-white px-6 py-4 rounded-xl font-medium hover:from-gray-600 hover:to-gray-700 transition-all duration-200 shadow-lg hover:shadow-xl"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <ChatBubbleLeftRightIcon className="w-5 h-5" />
                      <span>Signaler le problème</span>
                    </motion.button>
                  </div>
                </div>

                {/* Message de support */}
                <div className="mt-8 p-6 bg-gradient-to-r from-orange-50 to-blue-50 rounded-2xl border border-orange-100">
                  <h4 className="font-semibold text-gray-900 mb-2">
                    💡 Besoin d'aide ?
                  </h4>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Si le problème persiste, n'hésitez pas à contacter notre équipe support. 
                    Nous sommes là pour vous aider et améliorer votre expérience AFRIQUADIS.
                  </p>
                  <div className="mt-3 flex flex-wrap gap-4 text-sm">
                    <span className="text-orange-600 font-medium">📧 support@afriquadis.com</span>
                    <span className="text-blue-600 font-medium">📞 +33 1 23 45 67 89</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      );
    }

    return this.props.children;
  }
}

// Hook pour utiliser facilement l'error boundary
export function useErrorHandler() {
  return (error: Error) => {
    console.error('Erreur capturée par useErrorHandler:', error);
    throw error; // Re-lancer pour que l'Error Boundary la capture
  };
}

// Composant wrapper pour une utilisation simple
export function withErrorBoundary<P extends object>(
  WrappedComponent: React.ComponentType<P>,
  errorBoundaryProps?: Partial<ErrorBoundaryProps>
) {
  return function WithErrorBoundaryComponent(props: P) {
    return (
      <ErrorBoundaryImproved {...errorBoundaryProps}>
        <WrappedComponent {...props} />
      </ErrorBoundaryImproved>
    );
  };
}

export default ErrorBoundaryImproved;
