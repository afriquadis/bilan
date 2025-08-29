'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { 
  MagnifyingGlassIcon, 
  ChatBubbleLeftRightIcon,
  ShoppingCartIcon,
  PhoneIcon,
  UserIcon,
  UserGroupIcon,
  ArrowRightIcon,
  StarIcon,
  ShieldCheckIcon,
  SparklesIcon,
  CogIcon,
  ClockIcon,
  CheckCircleIcon,
  HeartIcon,
  PlayIcon,
  CubeIcon,
  HomeIcon,
  ArrowRightOnRectangleIcon,
  DocumentTextIcon,
  Squares2X2Icon
} from '@heroicons/react/24/outline';


export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [currentMessage, setCurrentMessage] = useState(0);
  const [showOtherServices, setShowOtherServices] = useState(false);
  const [showMenu, setShowMenu] = useState(false);

  useEffect(() => {
    checkAuth();
  }, []);

  // Carousel automatique des messages
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentMessage((prev) => (prev + 1) % 5);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const checkAuth = async () => {
    try {
      const response = await fetch('/api/auth/me');
      const data = await response.json();
      
      if (!response.ok || !data.user) {
        router.push('/');
        return;
      }
      
      setUser(data.user);
    } catch (error) {
      console.error('Erreur de vérification auth:', error);
      router.push('/');
    } finally {
      setLoading(false);
    }
  };

  const quickAccessServices = [
    {
      id: 'diagnostic',
      name: 'Diagnostic IA',
      icon: MagnifyingGlassIcon,
      color: 'bg-gradient-to-r from-orange-500 to-blue-500',
      href: '/diagnostic',
      description: 'Analysez vos symptômes'
    },
    {
      id: 'bilans',
      name: 'Mes Bilans',
      icon: DocumentTextIcon,
      color: 'bg-gradient-to-r from-emerald-500 to-teal-500',
      href: '/dashboard/bilans',
      description: 'Historique des diagnostics'
    },
    {
      id: 'social',
      name: 'Réseau Social',
      icon: UserGroupIcon,
      color: 'bg-gradient-to-r from-blue-500 to-green-500',
      href: '/social',
      description: 'Réseau social AFRIQUADIS'
    },
    {
      id: 'pharmacie',
      name: 'Pharmacie',
      icon: ShoppingCartIcon,
      color: 'bg-gradient-to-r from-green-500 to-emerald-500',
      href: '/pharmacie',
      description: 'Produits de santé AFRIQUADIS'
    },
    {
      id: 'catalogue',
      name: 'Catalogue AFRIQUADIS',
      icon: Squares2X2Icon,
      color: 'bg-gradient-to-r from-purple-500 to-pink-500',
      href: '/catalogue',
      description: 'Tous nos produits et kits'
    },
    {
      id: 'consultation',
      name: 'Dr. AfriHealth',
      icon: ChatBubbleLeftRightIcon,
      color: 'bg-gradient-to-r from-orange-500 to-blue-500',
      href: '/consultation',
      description: 'Consultation virtuelle'
    },
    {
      id: 'products',
      name: 'Mes Commandes',
      icon: ShoppingCartIcon,
      color: 'bg-gradient-to-r from-purple-500 to-pink-500',
      href: '/cart',
      description: 'Mes Commandes AFRIQUADIS'
    },
    {
      id: 'expert',
      name: 'Expert',
      icon: PhoneIcon,
      color: 'bg-gradient-to-r from-orange-500 to-blue-500',
      href: '/contact',
      description: 'Parler à un expert'
    },
    {
      id: 'account',
      name: 'Mon Compte',
      icon: UserIcon,
      color: 'bg-gradient-to-r from-orange-500 to-blue-500',
      href: '/account',
      description: 'Gérer mon profil'
    }
  ];

  const features = [
    {
      icon: CogIcon,
      title: 'IA Avancée',
      subtitle: '27 pathologies',
      color: 'from-orange-500 to-blue-500',
      bgColor: 'bg-gradient-to-br from-orange-50 to-blue-50'
    },
    {
      icon: CheckCircleIcon,
      title: 'Certifié Pro',
      subtitle: 'Rapport médical',
      color: 'from-orange-500 to-blue-500',
      bgColor: 'bg-gradient-to-br from-orange-50 to-blue-50'
    },
    {
      icon: ClockIcon,
      title: 'Rapide',
      subtitle: '5 minutes',
      color: 'from-orange-500 to-blue-500',
      bgColor: 'bg-gradient-to-br from-orange-50 to-blue-50'
    },
    {
      icon: ShieldCheckIcon,
      title: 'Sécurisé',
      subtitle: 'Confidentiel',
      color: 'from-orange-500 to-blue-500',
      bgColor: 'bg-gradient-to-br from-orange-50 to-blue-50'
    }
  ];

  const benefits = [
    {
      icon: SparklesIcon,
      text: 'Diagnostic IA avec score de confiance',
      color: 'text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-blue-600',
      gradient: 'from-orange-500 to-blue-500'
    },
    {
      icon: StarIcon,
      text: 'Produits notés par les clients',
      color: 'text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-blue-600',
      gradient: 'from-orange-500 to-blue-500'
    },
    {
      icon: ShoppingCartIcon,
      text: 'Solutions naturelles personnalisées',
      color: 'text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-blue-600',
      gradient: 'from-orange-500 to-blue-500'
    }
  ];

  const stats = [
    { number: '10K+', label: 'Utilisateurs', icon: HeartIcon, color: 'text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-blue-600' },
    { number: '95%', label: 'Précision IA', icon: CogIcon, color: 'text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-blue-600' },
    { number: '24/7', label: 'Support', icon: ClockIcon, color: 'text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-blue-600' }
  ];

  const messages = [
    "Bienvenue sur AFRIQUADIS ! 🎉",
    "Votre santé, notre priorité 💚",
    "Diagnostic IA en 5 minutes ⚡",
    "Produits naturels certifiés 🌿",
    "Support 24/7 disponible 🕐"
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-blue-50 to-orange-100 flex items-center justify-center">
          <div className="text-center">
          <div className="w-16 h-16 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Chargement...</p>
          </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-blue-50 to-orange-100">
      {/* Header */}
      <header className="bg-white/90 backdrop-blur-xl shadow-lg border-b border-white/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            {/* Logo AFRIQUADIS */}
            <div className="flex items-center space-x-3">
              <img 
                src="/logo/afriquadis-logo.jpeg" 
                alt="AFRIQUADIS Logo" 
                className="h-10 w-auto"
              />
            </div>
            
            {/* Bouton de menu et profil utilisateur */}
            <div className="flex items-center space-x-3">
              {/* Bouton de menu */}
              <button
                onClick={() => setShowMenu(!showMenu)}
                className="p-2 rounded-xl hover:bg-gray-100 transition-colors duration-200 group"
                aria-label="Menu principal"
                aria-expanded={showMenu ? 'true' : 'false'}
              >
                <div className="flex flex-col space-y-1">
                  <div className={`w-6 h-0.5 bg-gray-600 transition-all duration-300 group-hover:bg-orange-500 ${
                    showMenu ? 'rotate-45 translate-y-1.5' : ''
                  }`}></div>
                  <div className={`w-6 h-0.5 bg-gray-600 transition-all duration-300 group-hover:bg-orange-500 ${
                    showMenu ? 'opacity-0' : ''
                  }`}></div>
                  <div className={`w-6 h-0.5 bg-gray-600 transition-all duration-300 group-hover:bg-orange-500 ${
                    showMenu ? '-rotate-45 -translate-y-1.5' : ''
                  }`}></div>
                </div>
              </button>

              {/* Profil utilisateur compact */}
              <Link href="/account" className="flex items-center space-x-2 hover:bg-gray-100 rounded-xl p-2 transition-colors">
                <div className="w-8 h-8 rounded-full overflow-hidden bg-gradient-to-br from-orange-500 to-blue-500 flex items-center justify-center shadow-lg">
                  {user.profileImage ? (
                    <img
                      src={user.profileImage}
                      alt="Photo de profil"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <UserIcon className="w-4 h-4 text-white" />
                  )}
                </div>
                <span className="text-sm text-gray-600 font-medium hidden sm:block">
                  {user.name ? user.name.split(' ')[0] : 'Utilisateur'}
                </span>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Menu dépliable */}
      {showMenu && (
        <div className="bg-white/95 backdrop-blur-xl shadow-xl border-b border-white/60 transition-all duration-300 ease-in-out">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Navigation rapide */}
              <div>
                <h3 className="text-sm font-semibold text-gray-700 mb-3 uppercase tracking-wide">Navigation</h3>
                <div className="space-y-2">
                  <Link href="/dashboard" className="flex items-center space-x-2 text-gray-600 hover:text-orange-600 transition-colors p-2 rounded-lg hover:bg-orange-50">
                    <HomeIcon className="w-4 h-4" />
                    <span>Dashboard</span>
                  </Link>
                  <Link href="/diagnostic" className="flex items-center space-x-2 text-gray-600 hover:text-orange-600 transition-colors p-2 rounded-lg hover:bg-orange-50">
                    <MagnifyingGlassIcon className="w-4 h-4" />
                    <span>Diagnostic IA</span>
                  </Link>
                  <Link href="/social" className="flex items-center space-x-2 text-gray-600 hover:text-orange-600 transition-colors p-2 rounded-lg hover:bg-orange-50">
                    <ChatBubbleLeftRightIcon className="w-4 h-4" />
                    <span>Réseau Social</span>
                  </Link>
                </div>
              </div>

              {/* Services */}
              <div>
                <h3 className="text-sm font-semibold text-gray-700 mb-3 uppercase tracking-wide">Services</h3>
                <div className="space-y-2">
                  <Link href="/pharmacie" className="flex items-center space-x-2 text-gray-600 hover:text-orange-600 transition-colors p-2 rounded-lg hover:bg-orange-50">
                    <ShoppingCartIcon className="w-4 h-4" />
                    <span>Pharmacie</span>
                  </Link>
                  <Link href="/consultation" className="flex items-center space-x-2 text-gray-600 hover:text-orange-600 transition-colors p-2 rounded-lg hover:bg-orange-50">
                    <ChatBubbleLeftRightIcon className="w-4 h-4" />
                    <span>Dr. AfriHealth</span>
                  </Link>
                  <Link href="/account" className="flex items-center space-x-2 text-gray-600 hover:text-orange-600 transition-colors p-2 rounded-lg hover:bg-orange-50">
                    <UserIcon className="w-4 h-4" />
                    <span>Mon Compte</span>
                  </Link>
                </div>
              </div>

              {/* Actions rapides */}
              <div>
                <h3 className="text-sm font-semibold text-gray-700 mb-3 uppercase tracking-wide">Actions</h3>
                <div className="space-y-2">
                  <Link href="/diagnostic" className="w-full flex items-center justify-center space-x-2 bg-gradient-to-r from-orange-500 to-blue-500 text-white px-4 py-2 rounded-lg hover:from-orange-600 hover:to-blue-600 transition-all duration-200 transform hover:scale-105">
                    <PlayIcon className="w-4 h-4" />
                    <span>Nouveau Diagnostic</span>
                  </Link>
                  <Link href="/account" className="w-full flex items-center justify-center space-x-2 bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition-all duration-200">
                    <CogIcon className="w-4 h-4" />
                    <span>Modifier Profil</span>
                  </Link>
                  <button 
                    onClick={() => {
                      setShowMenu(false);
                      // Logout functionality
                      localStorage.removeItem('auth-token');
                      window.location.href = '/login';
                    }}
                    className="w-full flex items-center justify-center space-x-2 bg-red-100 text-red-700 px-4 py-2 rounded-lg hover:bg-red-200 transition-all duration-200"
                  >
                    <ArrowRightOnRectangleIcon className="w-4 h-4" />
                    <span>Se déconnecter</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Message de bienvenue */}
        <div className="text-center mb-12">
          <div className="bg-white/80 backdrop-blur-xl rounded-2xl p-6 shadow-lg border border-white/60 max-w-2xl mx-auto">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <SparklesIcon className="w-6 h-6 text-orange-500" />
              <h2 className="text-2xl font-bold text-gray-900">
                Bienvenue {user.name ? user.name.split(' ')[0] : 'sur AFRIQUADIS'}
              </h2>
            </div>
            <p className="text-lg text-gray-700 font-medium mb-4">
              {messages[currentMessage]}
            </p>
            {/* Indicateurs de progression */}
            <div className="flex justify-center space-x-2">
              {messages.map((_, index) => (
                <button
                  key={index}
                  aria-label={`Aller au message ${index + 1}`}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === currentMessage ? 'bg-orange-500 scale-125' : 'bg-gray-300'
                  }`}
                  onClick={() => setCurrentMessage(index)}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Services Principaux */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Services Principaux</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {quickAccessServices.slice(0, 2).map((service) => (
              <Link
                key={service.id}
                href={service.href}
                className="group bg-white/90 backdrop-blur-xl rounded-3xl p-8 shadow-xl border border-white/60 hover:shadow-2xl transition-all duration-300 hover:scale-105"
              >
                <div className="flex items-center space-x-6">
                  <div className={`w-20 h-20 ${service.color} rounded-3xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                    <service.icon className="w-10 h-10 text-white" />
            </div>
              <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{service.name}</h3>
                    <p className="text-gray-600 mb-4 text-lg">{service.description}</p>
                    <div className="flex items-center text-orange-600 group-hover:text-orange-700 transition-colors">
                      <span className="font-semibold text-lg">Accéder</span>
                      <ArrowRightIcon className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
              </div>
            </div>
          </div>
              </Link>
            ))}
      </div>

          {/* Panneau Autres Services Dépliable */}
          <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-xl border border-white/60 overflow-hidden">
            {/* En-tête du panneau */}
            <button
              onClick={() => setShowOtherServices(!showOtherServices)}
              className="w-full p-6 flex items-center justify-between hover:bg-gray-50/50 transition-colors duration-200"
              aria-expanded={showOtherServices ? 'true' : 'false'}
              aria-controls="other-services-content"
            >
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-lg">
                  <CubeIcon className="w-6 h-6 text-white" />
                </div>
                <div className="text-left">
                  <h3 className="text-xl font-bold text-gray-900">Autres Services</h3>
                  <p className="text-gray-600 text-sm">Accédez à tous nos services complémentaires</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <span className="text-sm text-gray-500 font-medium">
                  {showOtherServices ? 'Masquer' : 'Afficher'}
                </span>
                <div className={`w-6 h-6 transition-transform duration-300 ${showOtherServices ? 'rotate-180' : ''}`}>
                  <svg className="w-6 h-6 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </button>

            {/* Contenu dépliable */}
            <div
              id="other-services-content"
              className={`transition-all duration-500 ease-in-out overflow-hidden ${
                showOtherServices ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
              }`}
            >
              <div className="px-6 pb-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {quickAccessServices.slice(2).map((service) => (
                    <Link
                      key={service.id}
                      href={service.href}
                      className="group bg-gradient-to-br from-gray-50 to-white rounded-2xl p-4 shadow-md border border-gray-100 hover:shadow-lg transition-all duration-300 hover:scale-105 hover:border-orange-200"
                    >
                      <div className={`w-12 h-12 ${service.color} rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300`}>
                        <service.icon className="w-6 h-6 text-white" />
                      </div>
                      <h4 className="text-base font-semibold text-gray-900 mb-2">{service.name}</h4>
                      <p className="text-gray-600 text-xs mb-3 leading-relaxed">{service.description}</p>
                      <div className="flex items-center text-orange-600 group-hover:text-orange-700 transition-colors">
                        <span className="font-medium text-xs">Accéder</span>
                        <ArrowRightIcon className="w-3 h-3 ml-1 group-hover:translate-x-1 transition-transform duration-300" />
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Fonctionnalités principales */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Nos Fonctionnalités</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const content = (
                <div className="bg-white/80 backdrop-blur-xl rounded-2xl p-6 shadow-lg border border-white/60 text-center hover:shadow-xl transition-all duration-300 hover:scale-105">
                  <div className={`w-16 h-16 bg-gradient-to-r ${feature.color} rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg`}>
                    <feature.icon className="w-8 h-8 text-white" />
        </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-600">{feature.subtitle}</p>
    </div>
  );

              return feature.href ? (
                <Link key={index} href={feature.href}>
                  {content}
                </Link>
              ) : (
                <div key={index}>
                  {content}
                </div>
              );
            })}
            </div>
          </div>

        {/* Avantages */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Pourquoi AFRIQUADIS ?</h2>
          <div className="space-y-4">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="flex items-center space-x-4 bg-white/80 backdrop-blur-xl rounded-2xl p-6 shadow-lg border border-white/60 hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                <div className={`w-14 h-14 bg-gradient-to-r ${benefit.gradient} rounded-2xl flex items-center justify-center shadow-lg`}>
                  <benefit.icon className="w-7 h-7 text-white" />
              </div>
                <div className="text-left flex-1">
                  <h3 className={`font-bold text-lg ${benefit.color}`}>{benefit.text}</h3>
      </div>
        </div>
            ))}
    </div>
      </div>

        {/* Statistiques */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Nos Chiffres Clés</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="bg-white/80 backdrop-blur-xl rounded-2xl p-6 shadow-lg border border-white/60 text-center hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                <div className={`text-4xl font-bold ${stat.color} mb-2 flex justify-center items-center`}>
                  <stat.icon className="w-8 h-8 mr-2" />
                  {stat.number}
        </div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
      </div>
            ))}
        </div>
      </div>

        {/* Call to action */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-orange-500 to-blue-500 rounded-3xl p-8 shadow-2xl">
            <h2 className="text-3xl font-bold text-white mb-4">Prêt à commencer ?</h2>
            <p className="text-white/90 mb-6 text-lg">Lancez votre premier diagnostic IA dès maintenant</p>
            <Link
              href="/diagnostic"
              className="inline-flex items-center space-x-2 bg-white text-orange-600 px-8 py-3 rounded-xl font-semibold hover:bg-gray-50 transition-all duration-200 transform hover:scale-105 shadow-lg"
            >
              <PlayIcon className="w-5 h-5" />
              <span>Commencer le diagnostic</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
