'use client';

import React from 'react';
import Link from 'next/link';
import { HeartIcon } from '@heroicons/react/24/outline';

const SimpleFooter: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-blue-600 rounded-xl flex items-center justify-center">
                <HeartIcon className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-orange-400 to-blue-400 bg-clip-text text-transparent">
                AFRIQUADIS
              </span>
            </Link>
            <p className="text-gray-300 mb-4">
              Votre partenaire de confiance pour un diagnostic de santé intelligent et personnalisé.
            </p>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Services</h3>
            <ul className="space-y-2">
              <li><Link href="/diagnostic" className="text-gray-300 hover:text-orange-400 transition-colors">Diagnostic IA</Link></li>
              <li><Link href="/consultation" className="text-gray-300 hover:text-orange-400 transition-colors">Consultations</Link></li>
              <li><Link href="/catalogue" className="text-gray-300 hover:text-orange-400 transition-colors">Produits Santé</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Support</h3>
            <ul className="space-y-2">
              <li><Link href="/contact" className="text-gray-300 hover:text-orange-400 transition-colors">Contact</Link></li>
              <li><Link href="/help" className="text-gray-300 hover:text-orange-400 transition-colors">Aide</Link></li>
              <li><Link href="/faq" className="text-gray-300 hover:text-orange-400 transition-colors">FAQ</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            © {currentYear} AFRIQUADIS. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default SimpleFooter;
