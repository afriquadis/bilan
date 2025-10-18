'use client';

import React from 'react';
import Link from 'next/link';
import { 
  HeartIcon, 
  CpuChipIcon, 
  ShieldCheckIcon, 
  ClockIcon,
  UserIcon,
  ArrowRightIcon,
  PlayIcon,
  StarIcon,
  CheckCircleIcon,
  BeakerIcon,
  ChatBubbleLeftRightIcon
} from '@heroicons/react/24/outline';

const HomePage: React.FC = () => {
  const features = [
    {
      icon: CpuChipIcon,
      title: 'Diagnostic IA AFRIQUADIS',
      description: 'Analyse intelligente avec 27 pathologies et kits produits personnalisés',
      color: 'from-blue-500 to-blue-600',
      stats: '27 pathologies',
      link: '/diagnostic'
    },
    {
      icon: ShieldCheckIcon,
      title: 'Consultation Virtuelle',
      description: 'Consultez nos experts médicaux certifiés en ligne',
      color: 'from-green-500 to-green-600',
      stats: '24/7 disponible',
      link: '/consultation'
    },
    {
      icon: ClockIcon,
      title: 'Pharmacie Interactive',
      description: 'Découvrez nos produits AFRIQUADIS avec leurs bienfaits',
      color: 'from-orange-500 to-orange-600',
      stats: '26 produits',
      link: '/pharmacie'
    },
    {
      icon: HeartIcon,
      title: 'Suivi Personnalisé',
      description: 'Accompagnement personnalisé et recommandations adaptées',
      color: 'from-purple-500 to-pink-600',
      stats: '95% satisfaction',
      link: '/dashboard'
    }
  ];

  const stats = [
    { number: '50,000+', label: 'Diagnostics réalisés', icon: CheckCircleIcon },
    { number: '95%', label: 'Précision du diagnostic', icon: StarIcon },
    { number: '24/7', label: 'Disponibilité', icon: ClockIcon },
    { number: '100%', label: 'Confidentialité', icon: ShieldCheckIcon }
  ];

  const quickActions = [
    {
      title: 'Diagnostic Express',
      description: 'Analyse rapide de vos symptômes',
      icon: CpuChipIcon,
      color: 'from-blue-500 to-blue-600',
      link: '/diagnostic'
    },
    {
      title: 'Consultation Expert',
      description: 'Parlez à un médecin certifié',
      icon: ChatBubbleLeftRightIcon,
      color: 'from-green-500 to-green-600',
      link: '/consultation'
    },
    {
      title: 'Pharmacie AFRIQUADIS',
      description: 'Découvrez nos produits naturels',
      icon: BeakerIcon,
      color: 'from-orange-500 to-orange-600',
      link: '/pharmacie'
    },
    {
      title: 'Mon Dashboard',
      description: 'Suivez votre santé',
      icon: HeartIcon,
      color: 'from-purple-500 to-pink-600',
      link: '/dashboard'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-orange-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-32">
        {/* Particules animées en arrière-plan */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-4 h-4 bg-blue-400 rounded-full opacity-60 animate-bounce"></div>
          <div className="absolute top-40 right-20 w-6 h-6 bg-orange-400 rounded-full opacity-50 animate-bounce animate-delay-1000"></div>
          <div className="absolute bottom-40 left-1/4 w-3 h-3 bg-green-400 rounded-full opacity-70 animate-bounce animate-delay-2000"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="mb-8">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Diagnostic de Santé
              <span className="block bg-gradient-to-r from-orange-600 to-blue-600 bg-clip-text text-transparent">
                Intelligent AFRIQUADIS
              </span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Découvrez la puissance de l'intelligence artificielle pour analyser vos symptômes 
              et obtenir un diagnostic préliminaire avec des kits produits AFRIQUADIS personnalisés.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
            <Link href="/diagnostic">
              <button className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-200 flex items-center space-x-2 hover:scale-105">
                <PlayIcon className="w-6 h-6" />
                <span>Commencer le Diagnostic</span>
              </button>
            </Link>
            
            <Link href="/consultation">
              <button className="bg-white text-gray-700 px-8 py-4 rounded-xl font-semibold text-lg border-2 border-gray-200 hover:border-orange-300 hover:text-orange-600 transition-colors duration-200 flex items-center space-x-2 hover:scale-105">
                <UserIcon className="w-6 h-6" />
                <span>Consultation Expert</span>
              </button>
            </Link>
          </div>

          {/* Boutons d'authentification */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/login">
              <button className="px-8 py-4 bg-gradient-to-r from-orange-500 to-blue-600 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 flex items-center space-x-2 hover:scale-105">
                <UserIcon className="w-5 h-5" />
                <span>🔐 Se Connecter</span>
              </button>
            </Link>
            <Link href="/register">
              <button className="px-8 py-4 border-2 border-white/30 text-gray-700 font-bold rounded-xl hover:bg-orange-50 transition-all duration-300 flex items-center space-x-2 hover:scale-105">
                <span>📝 Créer un Compte</span>
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Pourquoi choisir AFRIQUADIS ?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Une approche révolutionnaire du diagnostic médical grâce à l'intelligence artificielle
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Link key={feature.title} href={feature.link}>
                <div className="text-center group cursor-pointer hover:scale-105 transition-transform duration-200">
                  <div className={`w-16 h-16 mx-auto mb-4 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-200 shadow-lg`}>
                    <feature.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-orange-600 transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed mb-3">
                    {feature.description}
                  </p>
                  <div className="text-sm font-medium text-orange-600">
                    {feature.stats}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-r from-gray-50 to-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={stat.label} className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-xl bg-gradient-to-br from-orange-500 to-blue-600 flex items-center justify-center">
                  <stat.icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Actions Rapides Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Accès Rapide
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Commencez votre parcours santé en quelques clics
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {quickActions.map((action, index) => (
              <Link key={action.title} href={action.link}>
                <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-200 cursor-pointer group hover:scale-105">
                  <div className={`w-12 h-12 mx-auto mb-4 rounded-lg bg-gradient-to-br ${action.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-200`}>
                    <action.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-orange-600 transition-colors">
                    {action.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4">
                    {action.description}
                  </p>
                  <div className="flex items-center justify-center text-orange-600 group-hover:text-orange-700 transition-colors">
                    <ArrowRightIcon className="w-4 h-4" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-orange-500 to-blue-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Prêt à découvrir votre santé ?
          </h2>
          <p className="text-xl text-orange-100 mb-8">
            Commencez votre diagnostic intelligent dès maintenant et prenez le contrôle de votre bien-être avec AFRIQUADIS.
          </p>
          <Link href="/diagnostic">
            <button className="bg-white text-orange-600 px-8 py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-200 flex items-center space-x-2 mx-auto hover:scale-105">
              <ArrowRightIcon className="w-6 h-6" />
              <span>Commencer Maintenant</span>
            </button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default HomePage;