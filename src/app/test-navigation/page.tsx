'use client';

import { HeartIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';

const testPages = [
  {
    name: 'Test de Connexion',
    description: 'Test de l\'authentification admin',
    path: '/test-login',
    color: 'from-purple-500 to-indigo-600'
  },
  {
    name: 'Test de Base',
    description: 'Vérification du fonctionnement de base',
    path: '/test-basic',
    color: 'from-green-500 to-blue-600'
  },
  {
    name: 'Test Upload',
    description: 'Test de l\'upload d\'images',
    path: '/test-upload',
    color: 'from-orange-500 to-red-600'
  },
  {
    name: 'Test Réseaux Sociaux',
    description: 'Test des fonctionnalités sociales',
    path: '/test-social',
    color: 'from-purple-500 to-pink-600'
  },
  {
    name: 'Test Responsive',
    description: 'Test de l\'affichage mobile',
    path: '/test-responsive',
    color: 'from-blue-500 to-cyan-600'
  },
  {
    name: 'Page d\'Accueil',
    description: 'Page principale de l\'application',
    path: '/',
    color: 'from-orange-500 to-blue-600'
  },
  {
    name: 'Diagnostic',
    description: 'Système de diagnostic IA',
    path: '/diagnostic',
    color: 'from-green-500 to-emerald-600'
  },
  {
    name: 'Catalogue',
    description: 'Produits et kits AFRIQUADIS',
    path: '/catalogue',
    color: 'from-blue-500 to-indigo-600'
  },
  {
    name: 'Réseaux Sociaux',
    description: 'Plateforme sociale AFRIQUADIS',
    path: '/social',
    color: 'from-purple-500 to-violet-600'
  },
  {
    name: 'Dashboard',
    description: 'Tableau de bord utilisateur',
    path: '/dashboard',
    color: 'from-gray-500 to-slate-600'
  }
];

export default function TestNavigationPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-50 to-neutral-100 pt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="w-24 h-24 mx-auto bg-gradient-to-br from-orange-500 to-blue-600 rounded-full flex items-center justify-center mb-6">
            <HeartIcon className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-orange-600 to-blue-600 bg-clip-text text-transparent">
            Navigation de Test AFRIQUADIS
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Accédez à toutes les pages et fonctionnalités de votre application pour vérifier leur bon fonctionnement
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testPages.map((page, index) => (
            <Link
              key={index}
              href={page.path}
              className="group block"
            >
              <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100 overflow-hidden">
                <div className={`h-2 bg-gradient-to-r ${page.color}`}></div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-orange-600 transition-colors">
                    {page.name}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">
                    {page.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">
                      {page.path}
                    </span>
                    <div className="w-8 h-8 bg-gradient-to-r from-orange-500 to-blue-600 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-12 bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-2xl font-bold text-center mb-6 text-gray-900">
            Instructions de Test
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">🧪 Pages de Test</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• <strong>Test de Base</strong> - Vérification générale</li>
                <li>• <strong>Test Upload</strong> - Fonctionnalité d'images</li>
                <li>• <strong>Test Social</strong> - Réseaux sociaux</li>
                <li>• <strong>Test Responsive</strong> - Affichage mobile</li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">🚀 Pages Principales</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• <strong>Accueil</strong> - Page principale</li>
                <li>• <strong>Diagnostic</strong> - Système IA</li>
                <li>• <strong>Catalogue</strong> - Produits AFRIQUADIS</li>
                <li>• <strong>Dashboard</strong> - Espace utilisateur</li>
              </ul>
            </div>
          </div>

          <div className="mt-6 p-4 bg-gradient-to-r from-orange-50 to-blue-50 rounded-lg border border-orange-200">
            <h4 className="font-semibold text-orange-800 mb-2">💡 Conseil de Test</h4>
            <p className="text-sm text-orange-700">
              Commencez par les pages de test pour vérifier les fonctionnalités de base, 
              puis testez les pages principales pour vérifier l'intégration complète.
            </p>
          </div>
        </div>

        <div className="mt-8 text-center">
          <div className="inline-flex items-center space-x-2 text-sm text-gray-500">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span>Application en cours d'exécution sur localhost:3001</span>
          </div>
        </div>
      </div>
    </div>
  );
}
