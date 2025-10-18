'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  UserIcon, 
  LockClosedIcon, 
  EnvelopeIcon, 
  EyeIcon, 
  EyeSlashIcon,
  CheckCircleIcon,
  XMarkIcon,
  ArrowRightIcon
} from '@heroicons/react/24/outline';

interface AuthButtonsProps {
  className?: string;
  variant?: 'header' | 'hero' | 'modal';
  onAuthSuccess?: (user: any) => void;
}

export default function AuthButtons({ 
  className = '', 
  variant = 'header',
  onAuthSuccess 
}: AuthButtonsProps) {
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);
  const [isLoginMode, setIsLoginMode] = useState(true);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [successMessage, setSuccessMessage] = useState('');
  
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    phone: '',
    confirmPassword: '',
    acceptTerms: false
  });

  const router = useRouter();

  // Validation des champs
  const validateField = (field: string, value: string | boolean) => {
    switch (field) {
      case 'email':
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(value as string) ? '' : 'Email invalide';
      case 'password':
        return (value as string).length >= 6 ? '' : 'Mot de passe trop court (min. 6 caractères)';
      case 'name':
        return (value as string).length >= 2 ? '' : 'Nom requis (min. 2 caractères)';
      case 'phone':
        const phoneRegex = /^[\+]?[0-9\s\-\(\)]{8,}$/;
        return phoneRegex.test(value as string) ? '' : 'Numéro de téléphone invalide';
      case 'confirmPassword':
        return value === formData.password ? '' : 'Les mots de passe ne correspondent pas';
      case 'acceptTerms':
        return value ? '' : 'Vous devez accepter les conditions';
      default:
        return '';
    }
  };

  // Soumission du formulaire
  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrors({});

    try {
      // Validation des champs
      const newErrors: Record<string, string> = {};
      
      if (isLoginMode) {
        newErrors.email = validateField('email', formData.email);
        newErrors.password = validateField('password', formData.password);
      } else {
        newErrors.email = validateField('email', formData.email);
        newErrors.password = validateField('password', formData.password);
        newErrors.name = validateField('name', formData.name);
        newErrors.phone = validateField('phone', formData.phone);
        newErrors.confirmPassword = validateField('confirmPassword', formData.confirmPassword);
        newErrors.acceptTerms = validateField('acceptTerms', formData.acceptTerms);
      }

      // Vérifier s'il y a des erreurs
      const hasErrors = Object.values(newErrors).some(error => error !== '');
      if (hasErrors) {
        setErrors(newErrors);
        setLoading(false);
        return;
      }

      // Appel API
      const endpoint = isLoginMode ? '/api/auth/login' : '/api/auth/register';
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password,
          ...(isLoginMode ? {} : {
            name: formData.name,
            phone: formData.phone
          })
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setSuccessMessage(isLoginMode ? 'Connexion réussie !' : 'Inscription réussie !');
        localStorage.setItem('auth-token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));

        if (onAuthSuccess) {
          onAuthSuccess(data.user);
        }

        setTimeout(() => {
          setIsLoginModalOpen(false);
          setIsRegisterModalOpen(false);
          router.push('/profile');
        }, 1500);

      } else {
        setErrors({ general: data.error || 'Une erreur est survenue' });
      }
    } catch (error) {
      console.error('Erreur d\'authentification:', error);
      setErrors({ general: 'Erreur de connexion. Veuillez réessayer.' });
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const openLoginModal = () => {
    setIsLoginMode(true);
    setIsLoginModalOpen(true);
    setErrors({});
    setSuccessMessage('');
  };

  const openRegisterModal = () => {
    setIsLoginMode(false);
    setIsRegisterModalOpen(true);
    setErrors({});
    setSuccessMessage('');
  };

  const closeModals = () => {
    setIsLoginModalOpen(false);
    setIsRegisterModalOpen(false);
    setErrors({});
    setSuccessMessage('');
  };

  const switchMode = () => {
    setIsLoginMode(!isLoginMode);
    setErrors({});
    setSuccessMessage('');
  };

  // Rendu des boutons selon la variante
  const renderButtons = () => {
    switch (variant) {
      case 'hero':
        return (
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <motion.button
              onClick={openLoginModal}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-gradient-to-r from-orange-500 to-blue-600 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 flex items-center space-x-2"
            >
              <UserIcon className="w-5 h-5" />
              <span>🔐 Se Connecter</span>
            </motion.button>
            <motion.button
              onClick={openRegisterModal}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 border-2 border-white/30 text-white font-bold rounded-xl hover:bg-white/10 transition-all duration-300 flex items-center space-x-2"
            >
              <span>📝 Créer un Compte</span>
            </motion.button>
          </div>
        );

      case 'modal':
        return (
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={openLoginModal}
              className="px-6 py-3 bg-gradient-to-r from-orange-500 to-blue-600 text-white font-medium rounded-lg hover:from-orange-600 hover:to-blue-700 transition-all duration-300 flex items-center justify-center space-x-2"
            >
              <UserIcon className="w-4 h-4" />
              <span>Connexion</span>
            </button>
            <button
              onClick={openRegisterModal}
              className="px-6 py-3 border-2 border-orange-500 text-orange-600 font-medium rounded-lg hover:bg-orange-50 transition-all duration-300 flex items-center justify-center space-x-2"
            >
              <span>Inscription</span>
            </button>
          </div>
        );

      default: // header
        return (
          <div className="flex items-center space-x-3">
            <button
              onClick={openLoginModal}
              className="px-4 py-2 text-gray-700 hover:text-orange-600 hover:bg-orange-50 rounded-lg transition-all duration-300 font-medium"
            >
              Connexion
            </button>
            <button
              onClick={openRegisterModal}
              className="px-6 py-2 bg-gradient-to-r from-orange-500 to-blue-600 text-white hover:from-orange-600 hover:to-blue-700 rounded-lg transition-all duration-300 transform hover:scale-105 font-medium"
            >
              Inscription
            </button>
          </div>
        );
    }
  };

  return (
    <>
      <div className={className}>
        {renderButtons()}
      </div>

      {/* Modal de connexion/inscription */}
      <AnimatePresence>
        {(isLoginModalOpen || isRegisterModalOpen) && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
            onClick={closeModals}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header du modal */}
              <div className="flex items-center justify-between p-6 border-b border-gray-200">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">
                    {isLoginMode ? 'Connexion' : 'Inscription'}
                  </h2>
                  <p className="text-gray-600 mt-1">
                    {isLoginMode 
                      ? 'Connectez-vous à votre compte AFRIQUADIS' 
                      : 'Créez votre compte AFRIQUADIS'
                    }
                  </p>
                </div>
                <button
                  onClick={closeModals}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                  title="Fermer"
                  aria-label="Fermer la modal"
                >
                  <XMarkIcon className="w-6 h-6 text-gray-500" />
                </button>
              </div>

              {/* Formulaire */}
              <form onSubmit={handleAuthSubmit} className="p-6 space-y-4">
                {/* Message d'erreur général */}
                {errors.general && (
                  <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                    {errors.general}
                  </div>
                )}

                {/* Message de succès */}
                {successMessage && (
                  <div className="p-3 bg-green-50 border border-green-200 rounded-lg text-green-700 text-sm flex items-center">
                    <CheckCircleIcon className="w-5 h-5 mr-2" />
                    {successMessage}
                  </div>
                )}

                {/* Email */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email *
                  </label>
                  <div className="relative">
                    <EnvelopeIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent ${
                        errors.email ? 'border-red-300 bg-red-50' : 'border-gray-300'
                      }`}
                      placeholder="votre@email.com"
                    />
                  </div>
                  {errors.email && (
                    <p className="text-red-600 text-sm mt-1">{errors.email}</p>
                  )}
                </div>

                {/* Mot de passe */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Mot de passe *
                  </label>
                  <div className="relative">
                    <LockClosedIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={formData.password}
                      onChange={(e) => handleInputChange('password', e.target.value)}
                      className={`w-full pl-10 pr-12 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent ${
                        errors.password ? 'border-red-300 bg-red-50' : 'border-gray-300'
                      }`}
                      placeholder="••••••••"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      title={showPassword ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}
                      aria-label={showPassword ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}
                    >
                      {showPassword ? (
                        <EyeSlashIcon className="w-5 h-5" />
                      ) : (
                        <EyeIcon className="w-5 h-5" />
                      )}
                    </button>
                  </div>
                  {errors.password && (
                    <p className="text-red-600 text-sm mt-1">{errors.password}</p>
                  )}
                </div>

                {/* Champs supplémentaires pour l'inscription */}
                {!isLoginMode && (
                  <>
                    {/* Nom */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Nom complet *
                      </label>
                      <div className="relative">
                        <UserIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                          type="text"
                          value={formData.name}
                          onChange={(e) => handleInputChange('name', e.target.value)}
                          className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent ${
                            errors.name ? 'border-red-300 bg-red-50' : 'border-gray-300'
                          }`}
                          placeholder="Votre nom complet"
                        />
                      </div>
                      {errors.name && (
                        <p className="text-red-600 text-sm mt-1">{errors.name}</p>
                      )}
                    </div>

                    {/* Téléphone */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Téléphone *
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => handleInputChange('phone', e.target.value)}
                        className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent ${
                          errors.phone ? 'border-red-300 bg-red-50' : 'border-gray-300'
                        }`}
                        placeholder="+228 12345678"
                      />
                      {errors.phone && (
                        <p className="text-red-600 text-sm mt-1">{errors.phone}</p>
                      )}
                    </div>

                    {/* Confirmation mot de passe */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Confirmer le mot de passe *
                      </label>
                      <div className="relative">
                        <LockClosedIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                          type="password"
                          value={formData.confirmPassword}
                          onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                          className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent ${
                            errors.confirmPassword ? 'border-red-300 bg-red-50' : 'border-gray-300'
                          }`}
                          placeholder="••••••••"
                        />
                      </div>
                      {errors.confirmPassword && (
                        <p className="text-red-600 text-sm mt-1">{errors.confirmPassword}</p>
                      )}
                    </div>

                    {/* Conditions d'utilisation */}
                    <div className="flex items-start space-x-3">
                      <input
                        type="checkbox"
                        id="acceptTerms"
                        checked={formData.acceptTerms}
                        onChange={(e) => handleInputChange('acceptTerms', e.target.checked)}
                        className="mt-1 w-4 h-4 text-orange-600 border-gray-300 rounded focus:ring-orange-500"
                      />
                      <label htmlFor="acceptTerms" className="text-sm text-gray-600">
                        J'accepte les{' '}
                        <Link href="/terms" className="text-orange-600 hover:underline">
                          conditions d'utilisation
                        </Link>{' '}
                        et la{' '}
                        <Link href="/privacy" className="text-orange-600 hover:underline">
                          politique de confidentialité
                        </Link>
                      </label>
                    </div>
                    {errors.acceptTerms && (
                      <p className="text-red-600 text-sm">{errors.acceptTerms}</p>
                    )}
                  </>
                )}

                {/* Bouton de soumission */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-orange-500 to-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:from-orange-600 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 flex items-center justify-center space-x-2"
                >
                  {loading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Chargement...</span>
                    </>
                  ) : (
                    <>
                      <span>{isLoginMode ? 'Se connecter' : 'Créer le compte'}</span>
                      <ArrowRightIcon className="w-5 h-5" />
                    </>
                  )}
                </button>

                {/* Lien pour changer de mode */}
                <div className="text-center">
                  <button
                    type="button"
                    onClick={switchMode}
                    className="text-orange-600 hover:text-orange-700 font-medium text-sm"
                  >
                    {isLoginMode 
                      ? "Pas encore de compte ? S'inscrire" 
                      : "Déjà un compte ? Se connecter"
                    }
                  </button>
                </div>
              </form>

              {/* Comptes de test */}
              <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-600 mb-2 font-medium">Comptes de test :</p>
                <div className="text-xs text-gray-500 space-y-1">
                  <p>👤 Patient: patient@afriquadis.com / admin123</p>
                  <p>👨‍⚕️ Médecin: medecin@afriquadis.com / admin123</p>
                  <p>🔐 Admin: admin@gmail.com / admin123</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}