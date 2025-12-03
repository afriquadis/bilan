'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { motion } from 'framer-motion';
import { 
  ShieldCheckIcon, 
  PlayIcon, 
  ExclamationTriangleIcon,
  ArrowRightIcon
} from '@heroicons/react/24/outline';

interface ProtectedRouteProps {
  children: React.ReactNode;
  requireAuth?: boolean;
  requireAdmin?: boolean;
  fallback?: React.ReactNode;
}

export function ProtectedRoute({ 
  children, 
  requireAuth = false, 
  requireAdmin = false,
  fallback 
}: ProtectedRouteProps) {
  const { user, loading, isDemoMode } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (loading) return;

    // En mode démo, toutes les routes sont accessibles
    if (isDemoMode) return;

    // Vérifications pour le mode réel
    if (requireAuth && !user) {
      router.push('/login');
      return;
    }

    if (requireAdmin && (!user || user.role !== 'ADMIN')) {
      router.push('/');
      return;
    }
  }, [user, loading, isDemoMode, requireAuth, requireAdmin, router]);

  // Affichage du fallback personnalisé
  if (fallback) {
    return <>{fallback}</>;
  }

  // Mode démo - accès libre
  if (isDemoMode) {
    return (
      <div className="relative">
        {/* Bannière de mode démo */}
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white py-2 px-4 text-center text-sm">
          <div className="flex items-center justify-center space-x-2">
            <PlayIcon className="w-4 h-4" />
            <span>Mode Démonstration - Fonctionnalités limitées</span>
          </div>
        </div>
        {children}
      </div>
    );
  }

  // Mode réel - vérifications d'authentification
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-orange-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Vérification de l'authentification...</p>
        </div>
      </div>
    );
  }

  if (requireAuth && !user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-blue-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl shadow-xl p-8 max-w-md w-full text-center"
        >
          <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <ShieldCheckIcon className="w-8 h-8 text-white" />
          </div>
          
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Authentification Requise
          </h2>
          
          <p className="text-gray-600 mb-6">
            Cette fonctionnalité nécessite une connexion à votre compte pour accéder aux données personnalisées et sécurisées.
          </p>
          
          <div className="space-y-3">
            <button
              onClick={() => router.push('/login')}
              className="w-full bg-gradient-to-r from-orange-500 to-blue-600 text-white py-3 px-4 rounded-lg hover:from-orange-600 hover:to-blue-700 transition-all duration-200 flex items-center justify-center space-x-2"
            >
              <ShieldCheckIcon className="w-5 h-5" />
              <span>Se connecter</span>
            </button>
            
            <button
              onClick={() => router.push('/register')}
              className="w-full border border-gray-300 text-gray-700 py-3 px-4 rounded-lg hover:bg-gray-50 transition-colors flex items-center justify-center space-x-2"
            >
              <span>Créer un compte</span>
              <ArrowRightIcon className="w-4 h-4" />
            </button>
          </div>
          
          <div className="mt-6 pt-6 border-t border-gray-200">
            <p className="text-sm text-gray-500 mb-3">
              Ou continuez en mode démonstration
            </p>
            <button
              onClick={() => {
                localStorage.setItem('afriquadis_mode', 'demo');
                window.location.reload();
              }}
              className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center justify-center space-x-1 mx-auto"
            >
              <PlayIcon className="w-4 h-4" />
              <span>Mode Démo</span>
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  if (requireAdmin && (!user || user.role !== 'ADMIN')) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-blue-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl shadow-xl p-8 max-w-md w-full text-center"
        >
          <div className="w-16 h-16 bg-gradient-to-r from-red-500 to-red-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <ExclamationTriangleIcon className="w-8 h-8 text-white" />
          </div>
          
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Accès Refusé
          </h2>
          
          <p className="text-gray-600 mb-6">
            Cette section est réservée aux administrateurs. Vous n'avez pas les permissions nécessaires pour y accéder.
          </p>
          
          <button
            onClick={() => router.push('/')}
            className="w-full bg-gradient-to-r from-orange-500 to-blue-600 text-white py-3 px-4 rounded-lg hover:from-orange-600 hover:to-blue-700 transition-all duration-200"
          >
            Retour à l'accueil
          </button>
        </motion.div>
      </div>
    );
  }

  return <>{children}</>;
}

// Composant pour afficher des informations sur le mode actuel
export function ModeIndicator({ feature }: { feature: string }) {
  const { isDemoMode, user } = useAuth();

  if (!isDemoMode) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6"
    >
      <div className="flex items-start space-x-3">
        <PlayIcon className="w-5 h-5 text-blue-500 mt-0.5" />
        <div>
          <h4 className="font-semibold text-blue-900">Mode Démonstration</h4>
          <p className="text-sm text-blue-700 mt-1">
            Vous utilisez la fonctionnalité "{feature}" en mode démonstration. 
            {!user && ' Connectez-vous pour accéder aux fonctionnalités complètes et sauvegarder vos données.'}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

