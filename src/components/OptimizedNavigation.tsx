'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  HomeIcon,
  MagnifyingGlassIcon,
  ChatBubbleLeftRightIcon,
  ShoppingCartIcon,
  UserIcon,
  Bars3Icon,
  XMarkIcon,
  BellIcon,
  CogIcon
} from '@heroicons/react/24/outline';

interface NavigationItem {
  id: string;
  name: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  gradient: string;
}

const navigationItems: NavigationItem[] = [
  {
    id: 'home',
    name: 'Accueil',
    href: '/dashboard',
    icon: HomeIcon,
    color: 'text-orange-600',
    gradient: 'from-orange-400 to-orange-600'
  },
  {
    id: 'diagnostic',
    name: 'Diagnostic',
    href: '/diagnostic',
    icon: MagnifyingGlassIcon,
    color: 'text-blue-600',
    gradient: 'from-blue-400 to-blue-600'
  },
  {
    id: 'consultation',
    name: 'Consultation',
    href: '/consultation',
    icon: ChatBubbleLeftRightIcon,
    color: 'text-green-600',
    gradient: 'from-green-400 to-green-600'
  },
  {
    id: 'products',
    name: 'Produits',
    href: '/cart',
    icon: ShoppingCartIcon,
    color: 'text-orange-500',
    gradient: 'from-orange-300 to-orange-500'
  },
  {
    id: 'account',
    name: 'Compte',
    href: '/account',
    icon: UserIcon,
    color: 'text-blue-500',
    gradient: 'from-blue-300 to-blue-500'
  }
];

interface OptimizedNavigationProps {
  showHeader?: boolean;
  showBottomNav?: boolean;
  className?: string;
}

export default function OptimizedNavigation({ 
  showHeader = true, 
  showBottomNav = true,
  className = '' 
}: OptimizedNavigationProps) {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (href: string) => pathname === href;

  // Header Navigation Component
  const HeaderNav = () => (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-xl shadow-lg border-b border-orange-100' 
          : 'bg-white/80 backdrop-blur-md'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <motion.div 
            className="flex items-center space-x-3"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <div className="w-10 h-10 bg-gradient-to-r from-orange-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-sm">AF</span>
            </div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-orange-600 to-blue-600 bg-clip-text text-transparent">
              AFRIQUADIS
            </h1>
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);
              
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  className="relative group"
                >
                  <motion.div
                    className={`flex items-center space-x-2 px-4 py-2 rounded-xl transition-all duration-200 ${
                      active
                        ? `bg-gradient-to-r ${item.gradient} text-white shadow-lg`
                        : `text-gray-600 hover:text-white hover:bg-gradient-to-r ${item.gradient}`
                    }`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="font-medium text-sm">{item.name}</span>
                  </motion.div>
                  
                  {active && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-orange-500 to-blue-600 rounded-full"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.3 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="hidden md:flex items-center space-x-3">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="p-2 rounded-full text-gray-600 hover:text-orange-600 hover:bg-orange-50 transition-colors"
            >
              <BellIcon className="w-5 h-5" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="p-2 rounded-full text-gray-600 hover:text-blue-600 hover:bg-blue-50 transition-colors"
            >
              <CogIcon className="w-5 h-5" />
            </motion.button>
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            className="md:hidden p-2 rounded-xl text-gray-600 hover:text-orange-600 hover:bg-orange-50"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            whileTap={{ scale: 0.9 }}
          >
            {isMobileMenuOpen ? (
              <XMarkIcon className="w-6 h-6" />
            ) : (
              <Bars3Icon className="w-6 h-6" />
            )}
          </motion.button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden overflow-hidden bg-white/95 backdrop-blur-xl rounded-2xl mt-2 shadow-xl border border-orange-100"
            >
              <div className="px-4 py-6 space-y-3">
                {navigationItems.map((item) => {
                  const Icon = item.icon;
                  const active = isActive(item.href);
                  
                  return (
                    <Link
                      key={item.id}
                      href={item.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block"
                    >
                      <motion.div
                        className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                          active
                            ? `bg-gradient-to-r ${item.gradient} text-white shadow-lg`
                            : `text-gray-600 hover:text-white hover:bg-gradient-to-r ${item.gradient}`
                        }`}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <Icon className="w-6 h-6" />
                        <span className="font-medium">{item.name}</span>
                      </motion.div>
                    </Link>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );

  // Bottom Navigation Component
  const BottomNav = () => (
    <motion.nav
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut', delay: 0.2 }}
      className="fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-xl border-t border-orange-100 shadow-2xl md:hidden"
    >
      <div className="flex justify-around items-center h-20 px-2">
        {navigationItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.href);
          
          return (
            <Link
              key={item.id}
              href={item.href}
              className="relative flex flex-col items-center justify-center flex-1 py-2"
            >
              <motion.div
                className={`flex flex-col items-center justify-center p-2 rounded-xl transition-all duration-300 ${
                  active ? 'scale-110' : 'scale-100'
                }`}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <div className={`p-2 rounded-xl transition-all duration-300 ${
                  active ? `bg-gradient-to-r ${item.gradient} shadow-lg` : 'bg-transparent'
                }`}>
                  <Icon className={`w-6 h-6 transition-all duration-300 ${
                    active ? 'text-white' : item.color
                  }`} />
                </div>
                <span className={`text-xs font-medium mt-1 transition-all duration-300 ${
                  active ? `bg-gradient-to-r ${item.gradient} bg-clip-text text-transparent font-semibold` : 'text-gray-500'
                }`}>
                  {item.name}
                </span>
              </motion.div>
              
              {/* Active Indicator */}
              {active && (
                <motion.div
                  layoutId="bottomActiveTab"
                  className="absolute bottom-1 w-6 h-1 bg-gradient-to-r from-orange-500 to-blue-600 rounded-full"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                />
              )}
            </Link>
          );
        })}
      </div>
    </motion.nav>
  );

  return (
    <div className={className}>
      {showHeader && <HeaderNav />}
      {showBottomNav && <BottomNav />}
    </div>
  );
}

// Export individual components for flexibility
export { OptimizedNavigation };
