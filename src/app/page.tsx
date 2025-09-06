'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  HeartIcon, 
  CpuChipIcon, 
  ShieldCheckIcon, 
  ClockIcon,
  UserIcon,
  LockClosedIcon,
  ArrowRightIcon,
  PlayIcon,
  StarIcon,
  CheckCircleIcon,
  BeakerIcon,
  ChatBubbleLeftRightIcon
} from '@heroicons/react/24/outline';
import Link from 'next/link';

const HomePage: React.FC = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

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
    { number: '100%', label: 'Confidentialité', icon: LockClosedIcon }
  ];

  const testimonials = [
    {
      name: 'Marie K.',
      role: 'Patient',
      content: 'Le diagnostic IA AFRIQUADIS m\'a aidée à identifier mes symptômes rapidement. Les recommandations de produits sont très précises.',
      rating: 5,
      avatar: '👩‍⚕️'
    },
    {
      name: 'Dr. Jean M.',
      role: 'Médecin',
      content: 'Excellent outil d\'aide au diagnostic. Les kits produits AFRIQUADIS sont très efficaces pour mes patients.',
      rating: 5,
      avatar: '👨‍⚕️'
    },
    {
      name: 'Fatou S.',
      role: 'Patient',
      content: 'La consultation virtuelle est très pratique. J\'ai pu obtenir des conseils personnalisés depuis chez moi.',
      rating: 5,
      avatar: '👩‍🦱'
    }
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

  useEffect(() => {
    if (testimonials.length === 0) return;
    
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    
    return () => clearInterval(interval);
  }, [testimonials.length]);

  const handleQuickLogin = () => {
    window.location.href = '/admin-dashboard.html';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-orange-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-32">
        {/* Particules animées en arrière-plan */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            animate={{ 
              y: [0, -20, 0],
              rotate: [0, 5, 0]
            }}
            transition={{ 
              duration: 6, 
              repeat: Infinity, 
              ease: "easeInOut" 
            }}
            className="absolute top-20 left-10 w-4 h-4 bg-blue-400 rounded-full opacity-60"
          />
          <motion.div
            animate={{ 
              y: [0, -30, 0],
              rotate: [0, -5, 0]
            }}
            transition={{ 
              duration: 8, 
              repeat: Infinity, 
              ease: "easeInOut",
              delay: 1
            }}
            className="absolute top-40 right-20 w-6 h-6 bg-orange-400 rounded-full opacity-50"
          />
          <motion.div
            animate={{ 
              y: [0, -25, 0],
              rotate: [0, 3, 0]
            }}
            transition={{ 
              duration: 7, 
              repeat: Infinity, 
              ease: "easeInOut",
              delay: 2
            }}
            className="absolute bottom-40 left-1/4 w-3 h-3 bg-green-400 rounded-full opacity-70"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-8"
          >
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
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Link href="/diagnostic">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-200 flex items-center space-x-2"
              >
                <PlayIcon className="w-6 h-6" />
                <span>Commencer le Diagnostic</span>
              </motion.button>
            </Link>
            
            <Link href="/consultation">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-gray-700 px-8 py-4 rounded-xl font-semibold text-lg border-2 border-gray-200 hover:border-orange-300 hover:text-orange-600 transition-colors duration-200 flex items-center space-x-2"
              >
                <UserIcon className="w-6 h-6" />
                <span>Consultation Expert</span>
              </motion.button>
            </Link>

            <motion.button
              onClick={handleQuickLogin}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-green-500 to-green-600 text-white px-6 py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-200 flex items-center space-x-2"
            >
              <UserIcon className="w-6 h-6" />
              <span>Accès Admin</span>
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Pourquoi choisir AFRIQUADIS ?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Une approche révolutionnaire du diagnostic médical grâce à l'intelligence artificielle
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="text-center group cursor-pointer"
                onClick={() => window.location.href = feature.link}
              >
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
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-r from-gray-50 to-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-xl bg-gradient-to-br from-orange-500 to-blue-600 flex items-center justify-center">
                  <stat.icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Témoignages Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Ce que disent nos utilisateurs
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Découvrez les témoignages de nos patients et médecins partenaires
            </p>
          </motion.div>

          <div className="relative">
            {testimonials.length > 0 && (
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentTestimonial}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.5 }}
                  className="max-w-4xl mx-auto text-center"
                >
                  <div className="bg-gradient-to-r from-orange-50 to-blue-50 rounded-2xl p-8 shadow-lg">
                    <div className="text-6xl mb-4">{testimonials[currentTestimonial]?.avatar}</div>
                    <div className="flex justify-center mb-4">
                      {[...Array(testimonials[currentTestimonial]?.rating || 5)].map((_, i) => (
                        <StarIcon key={i} className="w-6 h-6 text-yellow-400 fill-current" />
                      ))}
                    </div>
                    <blockquote className="text-xl text-gray-700 mb-6 italic">
                      "{testimonials[currentTestimonial]?.content}"
                    </blockquote>
                    <div>
                      <div className="font-semibold text-gray-900">
                        {testimonials[currentTestimonial]?.name}
                      </div>
                      <div className="text-orange-600">
                        {testimonials[currentTestimonial]?.role}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            )}

            <div className="flex justify-center mt-8 space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  title={`Voir le témoignage ${index + 1}`}
                  aria-label={`Voir le témoignage ${index + 1}`}
                  className={`w-3 h-3 rounded-full transition-all duration-200 ${
                    index === currentTestimonial
                      ? 'bg-orange-500 scale-125'
                      : 'bg-gray-300 hover:bg-gray-400'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Actions Rapides Section */}
      <section className="py-20 bg-gradient-to-r from-gray-50 to-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Accès Rapide
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Commencez votre parcours santé en quelques clics
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {quickActions.map((action, index) => (
              <motion.div
                key={action.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-200 cursor-pointer group"
                onClick={() => window.location.href = action.link}
              >
                <div className={`w-12 h-12 mx-auto mb-4 rounded-lg bg-gradient-to-br ${action.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-200`}>
                  <action.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-orange-600 transition-colors">
                  {action.title}
                </h3>
                <p className="text-gray-600 text-sm">
                  {action.description}
                </p>
                <div className="mt-4 flex items-center justify-center text-orange-600 group-hover:text-orange-700 transition-colors">
                  <ArrowRightIcon className="w-4 h-4" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-orange-500 to-blue-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-white mb-6">
              Prêt à découvrir votre santé ?
            </h2>
            <p className="text-xl text-orange-100 mb-8">
              Commencez votre diagnostic intelligent dès maintenant et prenez le contrôle de votre bien-être avec AFRIQUADIS.
            </p>
            <Link href="/diagnostic">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-orange-600 px-8 py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-200 flex items-center space-x-2 mx-auto"
              >
                <ArrowRightIcon className="w-6 h-6" />
                <span>Commencer Maintenant</span>
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
