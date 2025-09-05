'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { 
  HomeIcon,
  MagnifyingGlassIcon,
  HeartIcon,
  UserIcon,
  PlusIcon,
  ChatBubbleLeftRightIcon,
  ShoppingCartIcon,
  DocumentTextIcon
} from '@heroicons/react/24/outline';

interface NavItem {
  name: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: number;
}

const navItems: NavItem[] = [
  {
    name: 'Accueil',
    href: '/dashboard',
    icon: HomeIcon
  },
  {
    name: 'Diagnostic',
    href: '/diagnostic',
    icon: MagnifyingGlassIcon
  },
  {
    name: 'Consultation',
    href: '/consultation',
    icon: ChatBubbleLeftRightIcon,
    badge: 2
  },
  {
    name: 'Produits',
    href: '/pharmacie',
    icon: ShoppingCartIcon
  },
  {
    name: 'Profil',
    href: '/account',
    icon: UserIcon
  }
];

const ModernBottomNavigation: React.FC = () => {
  const pathname = usePathname();
  const [activeIndex, setActiveIndex] = useState(() => {
    const index = navItems.findIndex(item => item.href === pathname);
    return index >= 0 ? index : 0;
  });

  return (
    <motion.nav
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className="fixed bottom-0 left-0 right-0 z-50 bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl border-t border-gray-200/50 dark:border-gray-700/50"
    >
      <div className="flex items-center justify-around px-2 py-2">
        {navItems.map((item, index) => {
          const isActive = pathname === item.href;
          
          return (
            <Link
              key={item.name}
              href={item.href}
              onClick={() => setActiveIndex(index)}
              className="relative flex flex-col items-center justify-center w-full py-2"
            >
              <motion.div
                className="relative"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <item.icon
                  className={`w-6 h-6 transition-colors duration-200 ${
                    isActive
                      ? 'text-blue-600 dark:text-blue-400'
                      : 'text-gray-500 dark:text-gray-400'
                  }`}
                />
                
                {/* Badge de notification */}
                {item.badge && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center"
                  >
                    <span className="text-xs text-white font-bold">
                      {item.badge > 9 ? '9+' : item.badge}
                    </span>
                  </motion.div>
                )}
              </motion.div>

              <motion.span
                className={`text-xs font-medium mt-1 transition-colors duration-200 ${
                  isActive
                    ? 'text-blue-600 dark:text-blue-400'
                    : 'text-gray-500 dark:text-gray-400'
                }`}
                initial={{ opacity: 0.7 }}
                animate={{ opacity: isActive ? 1 : 0.7 }}
              >
                {item.name}
              </motion.span>

              {/* Indicateur actif */}
              {isActive && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute top-0 left-1/2 transform -translate-x-1/2 w-8 h-1 bg-blue-600 dark:bg-blue-400 rounded-full"
                  initial={false}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
            </Link>
          );
        })}
      </div>

      {/* Bouton d'action flottant */}
      <motion.div
        className="absolute -top-6 left-1/2 transform -translate-x-1/2"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <Link
          href="/diagnostic"
          className="w-12 h-12 bg-gradient-to-r from-blue-600 to-green-600 rounded-full flex items-center justify-center shadow-lg border-4 border-white dark:border-gray-800"
        >
          <PlusIcon className="w-6 h-6 text-white" />
        </Link>
      </motion.div>
    </motion.nav>
  );
};

// Composant de navigation avec onglets
export const TabNavigation: React.FC<{ items: NavItem[] }> = ({ items }) => {
  const pathname = usePathname();
  const [activeIndex, setActiveIndex] = useState(() => {
    const index = items.findIndex(item => item.href === pathname);
    return index >= 0 ? index : 0;
  });

  return (
    <div className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
      <div className="flex overflow-x-auto scrollbar-hide">
        {items.map((item, index) => {
          const isActive = pathname === item.href;
          
          return (
            <Link
              key={item.name}
              href={item.href}
              onClick={() => setActiveIndex(index)}
              className="relative flex-shrink-0 px-6 py-3"
            >
              <motion.div
                className="flex items-center space-x-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <item.icon
                  className={`w-5 h-5 transition-colors duration-200 ${
                    isActive
                      ? 'text-blue-600 dark:text-blue-400'
                      : 'text-gray-500 dark:text-gray-400'
                  }`}
                />
                <span
                  className={`text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? 'text-blue-600 dark:text-blue-400'
                      : 'text-gray-500 dark:text-gray-400'
                  }`}
                >
                  {item.name}
                </span>
              </motion.div>

              {isActive && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 dark:bg-blue-400"
                  initial={false}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default ModernBottomNavigation;
