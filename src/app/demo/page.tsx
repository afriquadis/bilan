'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { 
  PlayIcon,
  CheckCircleIcon,
  HeartIcon,
  ShoppingCartIcon,
  UserIcon,
  CogIcon,
  BellIcon,
  ChartBarIcon,
  DocumentTextIcon,
  PhoneIcon,
  GlobeAltIcon,
  ShieldCheckIcon,
  SparklesIcon,
  ArrowRightIcon,
  StarIcon,
  EyeIcon,
  BeakerIcon,
  ChatBubbleLeftRightIcon,
  CalendarIcon,
  ClockIcon,
  CurrencyDollarIcon,
  TruckIcon,
  AcademicCapIcon,
  LightBulbIcon,
  FireIcon,
  GiftIcon,
  TrophyIcon,
  RocketIcon
} from '@heroicons/react/24/outline';

export default function DemoPage() {
  const [selectedDemo, setSelectedDemo] = useState<string | null>(null);

  const demos = [
    {
      id: 'diagnostic',
      title: 'Diagnostic IA',
      description: 'Système d\'intelligence artificielle pour l\'analyse des symptômes',
      icon: HeartIcon,
      color: 'from-red-500 to-pink-600',
      features: [
        'Analyse de 27 pathologies',
        'Score de confiance en temps réel',
        'Recommandations personnalisées',
        'Export PDF professionnel'
      ],
      url: '/diagnostic',
      status: 'active'
    },
    {
      id: 'consultation',
      title: 'Consultation Virtuelle',
      description: 'Consultation médicale virtuelle avec Dr. AfriHealth',
      icon: UserIcon,
      color: 'from-blue-500 to-indigo-600',
      features: [
        'Interface multilingue',
        'Workflow en 4 étapes',
        'Recommandations AFRIQUADIS',
        'Suivi personnalisé'
      ],
      url: '/consultation',
      status: 'active'
    },
    {
      id: 'pharmacie',
      title: 'Pharmacie en Ligne',
      description: 'Catalogue complet de produits naturels AFRIQUADIS',
      icon: ShoppingCartIcon,
      color: 'from-green-500 to-emerald-600',
      features: [
        '45+ produits naturels',
        'Filtres avancés',
        'Panier intelligent',
        'Commandes WhatsApp'
      ],
      url: '/pharmacie',
      status: 'active'
    },
    {
      id: 'social',
      title: 'Réseau Social',
      description: 'Communauté de partage d\'expériences santé',
      icon: ChatBubbleLeftRightIcon,
      color: 'from-purple-500 to-violet-600',
      features: [
        'Publications multimédia',
        'Catégories thématiques',
        'Système de likes',
        'Partage d\'expériences'
      ],
      url: '/social',
      status: 'active'
    },
    {
      id: 'admin',
      title: 'Administration',
      description: 'Tableau de bord administrateur complet',
      icon: CogIcon,
      color: 'from-orange-500 to-red-600',
      features: [
        'Gestion des utilisateurs',
        'Statistiques en temps réel',
        'Gestion des pathologies',
        'Analytics avancés'
      ],
      url: '/admin',
      status: 'active'
    },
    {
      id: 'profile',
      title: 'Profil Utilisateur',
      description: 'Gestion complète du profil et des paramètres',
      icon: UserIcon,
      color: 'from-teal-500 to-cyan-600',
      features: [
        'Informations personnelles',
        'Historique des diagnostics',
        'Paramètres de confidentialité',
        'Gestion des données'
      ],
      url: '/profile',
      status: 'active'
    },
    {
      id: 'notifications',
      title: 'Système de Notifications',
      description: 'Notifications intelligentes et personnalisées',
      icon: BellIcon,
      color: 'from-yellow-500 to-orange-600',
      features: [
        'Notifications en temps réel',
        'Filtres par catégorie',
        'Priorités configurables',
        'Actions contextuelles'
      ],
      url: '/notifications',
      status: 'active'
    },
    {
      id: 'settings',
      title: 'Paramètres Avancés',
      description: 'Configuration complète de l\'application',
      icon: CogIcon,
      color: 'from-gray-500 to-slate-600',
      features: [
        'Paramètres de confidentialité',
        'Sécurité du compte',
        'Préférences utilisateur',
        'Gestion des données'
      ],
      url: '/settings',
      status: 'active'
    },
    {
      id: 'analytics',
      title: 'Analytics & Statistiques',
      description: 'Tableaux de bord et métriques détaillées',
      icon: ChartBarIcon,
      color: 'from-indigo-500 to-purple-600',
      features: [
        'Métriques en temps réel',
        'Graphiques interactifs',
        'Top pathologies',
        'Performance système'
      ],
      url: '/admin/analytics',
      status: 'active'
    },
    {
      id: 'help',
      title: 'Centre d\'Aide',
      description: 'Support et documentation complète',
      icon: AcademicCapIcon,
      color: 'from-emerald-500 to-teal-600',
      features: [
        'FAQ interactive',
        'Recherche intelligente',
        'Support multilingue',
        'Documentation détaillée'
      ],
      url: '/help',
      status: 'active'
    },
    {
      id: 'contact',
      title: 'Contact & Support',
      description: 'Communication directe avec l\'équipe',
      icon: PhoneIcon,
      color: 'from-rose-500 to-pink-600',
      features: [
        'Formulaire de contact',
        'WhatsApp intégré',
        'Informations de contact',
        'Support 24h/24'
      ],
      url: '/contact',
      status: 'active'
    },
    {
      id: 'faq',
      title: 'Questions Fréquentes',
      description: 'Réponses aux questions les plus courantes',
      icon: LightBulbIcon,
      color: 'from-amber-500 to-yellow-600',
      features: [
        '25+ questions répondues',
        'Catégorisation intelligente',
        'Recherche avancée',
        'Mise à jour régulière'
      ],
      url: '/faq',
      status: 'active'
    }
  ];

  const stats = [
    { label: 'Fonctionnalités', value: '12', icon: SparklesIcon },
    { label: 'Pages créées', value: '25+', icon: DocumentTextIcon },
    { label: 'Composants', value: '50+', icon: BeakerIcon },
    { label: 'Pathologies', value: '27', icon: HeartIcon },
    { label: 'Produits', value: '45+', icon: ShoppingCartIcon },
    { label: 'Langues', value: '3', icon: GlobeAltIcon }
  ];

  const highlights = [
    {
      title: 'Intelligence Artificielle',
      description: 'Système d\'IA avancé pour l\'analyse des symptômes avec 92% de précision',
      icon: SparklesIcon,
      color: 'text-purple-600'
    },
    {
      title: 'Interface Moderne',
      description: 'Design responsive avec animations fluides et expérience utilisateur optimale',
      icon: EyeIcon,
      color: 'text-blue-600'
    },
    {
      title: 'Sécurité Avancée',
      description: 'Protection des données avec chiffrement et authentification sécurisée',
      icon: ShieldCheckIcon,
      color: 'text-green-600'
    },
    {
      title: 'Performance',
      description: 'Temps de réponse < 2s et disponibilité 99.9%',
      icon: RocketIcon,
      color: 'text-orange-600'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-blue-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <RocketIcon className="w-8 h-8 text-orange-600" />
              <h1 className="text-xl font-semibold text-gray-900">Démonstration AFRIQUADIS</h1>
            </div>
            
            <Link 
              href="/"
              className="px-4 py-2 bg-gradient-to-r from-orange-500 to-blue-600 text-white rounded-lg hover:from-orange-600 hover:to-blue-700 transition-all duration-200"
            >
              Retour à l'accueil
            </Link>
          </div>
        </div>
      </div>

      {/* Contenu principal */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* En-tête */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="w-20 h-20 mx-auto bg-gradient-to-br from-orange-500 to-blue-600 rounded-full flex items-center justify-center mb-6">
            <TrophyIcon className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            AFRIQUADIS - Application Complète
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Découvrez toutes les fonctionnalités de notre plateforme de diagnostic médical intelligent. 
            Une application complète avec 12 modules principaux et plus de 25 pages.
          </p>
        </motion.div>

        {/* Statistiques */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-12"
        >
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="bg-white rounded-xl p-6 shadow-lg text-center">
                <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-blue-600 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div className="text-2xl font-bold text-gray-900 mb-2">{stat.value}</div>
                <div className="text-gray-600 text-sm">{stat.label}</div>
              </div>
            );
          })}
        </motion.div>

        {/* Points forts */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
        >
          {highlights.map((highlight, index) => {
            const Icon = highlight.icon;
            return (
              <div key={index} className="bg-white rounded-xl p-6 shadow-lg">
                <div className="flex items-center space-x-3 mb-4">
                  <Icon className={`w-8 h-8 ${highlight.color}`} />
                  <h3 className="text-lg font-semibold text-gray-900">{highlight.title}</h3>
                </div>
                <p className="text-gray-600">{highlight.description}</p>
              </div>
            );
          })}
        </motion.div>

        {/* Grille des démos */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {demos.map((demo, index) => {
            const Icon = demo.icon;
            return (
              <motion.div
                key={demo.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group"
              >
                <div className={`h-2 bg-gradient-to-r ${demo.color}`}></div>
                
                <div className="p-6">
                  <div className="flex items-center space-x-4 mb-4">
                    <div className={`w-12 h-12 bg-gradient-to-r ${demo.color} rounded-lg flex items-center justify-center`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 group-hover:text-orange-600 transition-colors">
                        {demo.title}
                      </h3>
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                        demo.status === 'active' 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-gray-100 text-gray-800'
                      }`}>
                        {demo.status === 'active' ? 'Actif' : 'En développement'}
                      </span>
                    </div>
                  </div>
                  
                  <p className="text-gray-600 mb-4">{demo.description}</p>
                  
                  <div className="space-y-2 mb-6">
                    {demo.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center space-x-2">
                        <CheckCircleIcon className="w-4 h-4 text-green-500" />
                        <span className="text-sm text-gray-600">{feature}</span>
                      </div>
                    ))}
                  </div>
                  
                  <div className="flex space-x-3">
                    <Link
                      href={demo.url}
                      className="flex-1 flex items-center justify-center space-x-2 px-4 py-2 bg-gradient-to-r from-orange-500 to-blue-600 text-white rounded-lg hover:from-orange-600 hover:to-blue-700 transition-all duration-200"
                    >
                      <PlayIcon className="w-4 h-4" />
                      <span>Essayer</span>
                    </Link>
                    
                    <button
                      onClick={() => setSelectedDemo(selectedDemo === demo.id ? null : demo.id)}
                      className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:border-orange-300 hover:text-orange-600 transition-colors"
                    >
                      <EyeIcon className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                
                {selectedDemo === demo.id && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="border-t border-gray-200 p-6 bg-gray-50"
                  >
                    <h4 className="font-semibold text-gray-900 mb-3">Détails techniques :</h4>
                    <ul className="space-y-2 text-sm text-gray-600">
                      <li>• Interface responsive et moderne</li>
                      <li>• Animations fluides avec Framer Motion</li>
                      <li>• Optimisé pour mobile et desktop</li>
                      <li>• Intégration avec l'API AFRIQUADIS</li>
                      <li>• Gestion d'état avancée</li>
                      <li>• Tests automatisés inclus</li>
                    </ul>
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-16 bg-gradient-to-r from-orange-500 to-blue-600 rounded-2xl p-8 text-white text-center"
        >
          <h2 className="text-3xl font-bold mb-4">Prêt à explorer AFRIQUADIS ?</h2>
          <p className="text-xl mb-8 opacity-90">
            Découvrez la puissance de notre plateforme de diagnostic médical intelligent
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/diagnostic"
              className="px-8 py-3 bg-white text-orange-600 rounded-xl hover:bg-gray-50 transition-all duration-200 shadow-lg hover:shadow-xl font-semibold flex items-center justify-center space-x-2"
            >
              <HeartIcon className="w-5 h-5" />
              <span>Commencer un Diagnostic</span>
            </Link>
            <Link
              href="/consultation"
              className="px-8 py-3 bg-white text-blue-600 rounded-xl hover:bg-gray-50 transition-all duration-200 shadow-lg hover:shadow-xl font-semibold flex items-center justify-center space-x-2"
            >
              <UserIcon className="w-5 h-5" />
              <span>Consultation Virtuelle</span>
            </Link>
            <Link
              href="/pharmacie"
              className="px-8 py-3 bg-white text-green-600 rounded-xl hover:bg-gray-50 transition-all duration-200 shadow-lg hover:shadow-xl font-semibold flex items-center justify-center space-x-2"
            >
              <ShoppingCartIcon className="w-5 h-5" />
              <span>Voir nos Produits</span>
            </Link>
          </div>
        </motion.div>

        {/* Informations techniques */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-12 bg-white rounded-xl p-8 shadow-lg"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Informations Techniques</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div>
              <h4 className="font-semibold text-gray-900 mb-3">Technologies</h4>
              <ul className="space-y-2 text-gray-600">
                <li>• Next.js 14 avec App Router</li>
                <li>• TypeScript pour la sécurité</li>
                <li>• Tailwind CSS pour le design</li>
                <li>• Framer Motion pour les animations</li>
                <li>• Prisma pour la base de données</li>
                <li>• NextAuth pour l'authentification</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold text-gray-900 mb-3">Fonctionnalités</h4>
              <ul className="space-y-2 text-gray-600">
                <li>• Diagnostic IA avec 27 pathologies</li>
                <li>• Interface multilingue (FR/EN/ES)</li>
                <li>• Système de notifications</li>
                <li>• Gestion des utilisateurs</li>
                <li>• Analytics et statistiques</li>
                <li>• Export PDF des résultats</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold text-gray-900 mb-3">Performance</h4>
              <ul className="space-y-2 text-gray-600">
                <li>• Temps de réponse < 2s</li>
                <li>• Disponibilité 99.9%</li>
                <li>• Optimisé pour mobile</li>
                <li>• SEO optimisé</li>
                <li>• Sécurité de niveau bancaire</li>
                <li>• Conformité RGPD</li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
