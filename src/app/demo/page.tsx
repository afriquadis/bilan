'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { 
  SparklesIcon, 
  CheckCircleIcon, 
  XMarkIcon, 
  InformationCircleIcon, 
  ArrowRightIcon,
  HeartIcon,
  ShoppingCartIcon,
  UserIcon,
  BellIcon,
  CogIcon,
  LightBulbIcon,
  DocumentTextIcon,
  PhoneIcon,
  FireIcon,
  BeakerIcon
} from '@heroicons/react/24/outline';

export default function DemoPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-orange-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="w-20 h-20 mx-auto bg-gradient-to-br from-orange-500 to-blue-600 rounded-full flex items-center justify-center mb-6">
            <SparklesIcon className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            AFRIQUADIS - Page de Démonstration
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Explorez les différentes fonctionnalités et composants de l'application.
          </p>
        </motion.div>

        {/* Section: Fonctionnalités Principales */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Fonctionnalités Principales</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-white rounded-xl shadow-lg p-6 border border-gray-100 flex flex-col items-center text-center"
            >
              <div className="w-16 h-16 rounded-full flex items-center justify-center bg-gradient-to-r from-red-500 to-pink-600 text-white mb-4 shadow-md">
                <HeartIcon className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Diagnostic IA</h3>
              <p className="text-gray-600 text-sm mb-4">Analysez vos symptômes avec notre intelligence artificielle.</p>
              <Link href="/diagnostic" className="mt-auto">
                <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:border-orange-500 hover:text-orange-600 transition-colors">
                  Voir plus <ArrowRightIcon className="w-4 h-4 ml-2 inline" />
                </button>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-white rounded-xl shadow-lg p-6 border border-gray-100 flex flex-col items-center text-center"
            >
              <div className="w-16 h-16 rounded-full flex items-center justify-center bg-gradient-to-r from-green-500 to-emerald-600 text-white mb-4 shadow-md">
                <BeakerIcon className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Pharmacie</h3>
              <p className="text-gray-600 text-sm mb-4">Découvrez nos produits naturels pour votre bien-être.</p>
              <Link href="/pharmacie" className="mt-auto">
                <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:border-orange-500 hover:text-orange-600 transition-colors">
                  Voir plus <ArrowRightIcon className="w-4 h-4 ml-2 inline" />
                </button>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="bg-white rounded-xl shadow-lg p-6 border border-gray-100 flex flex-col items-center text-center"
            >
              <div className="w-16 h-16 rounded-full flex items-center justify-center bg-gradient-to-r from-blue-500 to-indigo-600 text-white mb-4 shadow-md">
                <UserIcon className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Communauté</h3>
              <p className="text-gray-600 text-sm mb-4">Partagez et échangez avec d'autres utilisateurs.</p>
              <Link href="/social" className="mt-auto">
                <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:border-orange-500 hover:text-orange-600 transition-colors">
                  Voir plus <ArrowRightIcon className="w-4 h-4 ml-2 inline" />
                </button>
              </Link>
            </motion.div>
          </div>
        </section>

        {/* Section: Navigation */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Navigation</h2>
          <div className="flex flex-wrap justify-center gap-6">
            <Link href="/" className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:border-orange-500 hover:text-orange-600 transition-colors flex items-center">
              <LightBulbIcon className="w-5 h-5 mr-2" />
              Accueil
            </Link>
            <Link href="/dashboard" className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:border-orange-500 hover:text-orange-600 transition-colors flex items-center">
              <CogIcon className="w-5 h-5 mr-2" />
              Dashboard
            </Link>
            <Link href="/notifications" className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:border-orange-500 hover:text-orange-600 transition-colors flex items-center">
              <BellIcon className="w-5 h-5 mr-2" />
              Notifications
            </Link>
            <Link href="/settings" className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:border-orange-500 hover:text-orange-600 transition-colors flex items-center">
              <CogIcon className="w-5 h-5 mr-2" />
              Paramètres
            </Link>
          </div>
        </section>

        {/* Section: Consultation Virtuelle */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Consultation Virtuelle</h2>
          <div className="bg-white rounded-xl shadow-lg p-8 max-w-lg mx-auto border border-gray-100 text-center">
            <PhoneIcon className="w-16 h-16 text-blue-500 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Dr. AfriHealth</h3>
            <p className="text-gray-600 mb-4">
              Démarrez une consultation virtuelle interactive pour un diagnostic rapide.
            </p>
            <Link href="/consultation">
              <button className="px-6 py-3 bg-gradient-to-r from-orange-500 to-blue-600 text-white rounded-lg font-semibold hover:from-orange-600 hover:to-blue-700 transition-all duration-200 flex items-center mx-auto">
                Démarrer la consultation
                <ArrowRightIcon className="w-5 h-5 ml-2" />
              </button>
            </Link>
          </div>
        </section>

        {/* Section: Bilans */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Mes Bilans</h2>
          <div className="bg-white rounded-xl shadow-lg p-8 max-w-lg mx-auto border border-gray-100 text-center">
            <DocumentTextIcon className="w-16 h-16 text-orange-500 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Historique des Diagnostics</h3>
            <p className="text-gray-600 mb-4">
              Accédez à tous vos bilans de diagnostic sauvegardés.
            </p>
            <Link href="/dashboard/bilans">
              <button className="px-6 py-3 bg-gradient-to-r from-orange-500 to-blue-600 text-white rounded-lg font-semibold hover:from-orange-600 hover:to-blue-700 transition-all duration-200 flex items-center mx-auto">
                Voir mes bilans
                <ArrowRightIcon className="w-5 h-5 ml-2" />
              </button>
            </Link>
          </div>
        </section>

        {/* Section: Statistiques */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Statistiques de l'Application</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {[
              { label: 'Fonctionnalités', value: '12', icon: SparklesIcon },
              { label: 'Pages créées', value: '25+', icon: DocumentTextIcon },
              { label: 'Composants', value: '50+', icon: BeakerIcon },
              { label: 'Pathologies', value: '27', icon: HeartIcon },
              { label: 'Produits', value: '45+', icon: ShoppingCartIcon },
              { label: 'Langues', value: '3', icon: UserIcon }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg p-6 text-center border border-gray-100"
              >
                <stat.icon className="w-8 h-8 text-orange-500 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}