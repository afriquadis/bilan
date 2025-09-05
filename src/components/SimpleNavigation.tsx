'use client';

import React from 'react';
import Link from 'next/link';
import { HeartIcon } from '@heroicons/react/24/outline';

const SimpleNavigation: React.FC = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-blue-600 rounded-xl flex items-center justify-center">
              <HeartIcon className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-orange-600 to-blue-600 bg-clip-text text-transparent">
              AFRIQUADIS
            </span>
          </Link>
          
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-gray-700 hover:text-orange-600 transition-colors">
              Accueil
            </Link>
            <Link href="/diagnostic" className="text-gray-700 hover:text-orange-600 transition-colors">
              Diagnostic
            </Link>
            <Link href="/catalogue" className="text-gray-700 hover:text-orange-600 transition-colors">
              Catalogue
            </Link>
            <Link href="/consultation" className="text-gray-700 hover:text-orange-600 transition-colors">
              Consultation
            </Link>
          </div>
          
          <div className="flex items-center space-x-4">
            <button className="px-4 py-2 text-gray-700 hover:text-orange-600 transition-colors">
              Connexion
            </button>
            <button className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors">
              Inscription
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default SimpleNavigation;
