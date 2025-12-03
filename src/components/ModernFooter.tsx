'use client';

import React from 'react';
import { Mail, Phone } from 'lucide-react';

const ModernFooter: React.FC = () => {
  return (
    <footer className="border-t border-neutral-200 dark:border-neutral-800 bg-white/80 dark:bg-neutral-900/80 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-neutral-600 dark:text-neutral-400">
          <div className="flex items-center gap-4">
            <img 
              src="/logo/afriquadis-logo.jpeg" 
              alt="AFRIQUADIS" 
              className="h-6 w-auto"
            />
            <span className="hidden sm:inline">•</span>
            <span className="hidden sm:inline">© {new Date().getFullYear()}</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="mailto:contact@afriquadis.com" className="flex items-center gap-1.5 hover:text-orange-600 dark:hover:text-orange-400 transition-colors">
              <Mail className="w-4 h-4" />
              <span className="hidden sm:inline">contact@afriquadis.com</span>
            </a>
            <a href="tel:+33123456789" className="flex items-center gap-1.5 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
              <Phone className="w-4 h-4" />
              <span className="hidden sm:inline">+33 1 23 45 67 89</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default ModernFooter;
