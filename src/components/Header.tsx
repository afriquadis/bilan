'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Bars3Icon, 
  XMarkIcon, 
  BellIcon, 
  UserCircleIcon,
  MagnifyingGlassIcon,
  SunIcon,
  MoonIcon,
  BeakerIcon,
  ShieldCheckIcon,
  Cog6ToothIcon,
  ArrowRightOnRectangleIcon
} from '@heroicons/react/24/outline';
import { Home as HomeIcon, Stethoscope, MessageCircle, ShoppingCart } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { useTheme } from '@/components/ThemeProvider';
import { useMode } from '@/hooks/useMode';
import ModeSelector from '@/components/ModeSelector';
import AuthModal from '@/components/AuthModal';
import NotificationCenter from '@/components/NotificationCenter';
import { Button, Input, Avatar, Badge } from '@/components/ui/modern-components';
import { cn } from '@/lib/utils';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'login' | 'register'>('login');
  const [searchQuery, setSearchQuery] = useState('');
  
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const { theme, setTheme, resolvedTheme } = useTheme();
  const { isDemoMode } = useMode();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogin = () => {
    setAuthModalMode('login');
    setShowAuthModal(true);
  };

  const handleRegister = () => {
    setAuthModalMode('register');
    setShowAuthModal(true);
  };

  const handleLogout = () => {
    logout();
    setIsMenuOpen(false);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/diagnostic?q=${encodeURIComponent(searchQuery)}`;
    }
  };

  const navigation = [
    { name: 'Accueil', href: '/', current: pathname === '/', icon: HomeIcon },
    { name: 'Diagnostic', href: '/diagnostic', current: pathname === '/diagnostic', icon: Stethoscope },
    { name: 'Docteur AFRIQUADIS', href: '/consultation', current: pathname === '/consultation', icon: MessageCircle },
    { name: 'Pharmacie', href: '/pharmacie', current: pathname === '/pharmacie', icon: ShoppingCart },
  ] as const;

  return (
    <>
      {/* Skip link pour l'accessibilité */}
      <a 
        href="#main-content" 
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-primary-600 text-white px-4 py-2 rounded-lg z-50"
      >
        Passer au contenu principal
      </a>

      {/* Header moderne */}
      <header className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled 
          ? 'bg-white/95 dark:bg-neutral-900/95 backdrop-blur-xl shadow-lg border-b border-neutral-200 dark:border-neutral-700'
          : 'bg-transparent'
      )}>
        <div className="mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            
            {/* Logo moderne */}
            <Link 
              href="/" 
              className="flex items-center space-x-3 group focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 rounded-lg"
            >
              <img 
                src="/logo/afriquadis-logo.jpeg" 
                alt="AFRIQUADIS" 
                className="h-10 w-auto lg:h-12 rounded-lg shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-105"
              />
              <div className="hidden sm:block">
                <h1 className="text-xl lg:text-2xl font-bold bg-gradient-to-r from-primary-600 to-secondary-500 bg-clip-text text-transparent">
                AFRIQUADIS
                </h1>
                <p className="text-xs text-neutral-500 font-medium">Santé Intelligente</p>
              </div>
            </Link>

            {/* Barre de recherche desktop */}
            <div className="hidden lg:flex flex-1 max-w-md mx-8">
              <form onSubmit={handleSearch} className="w-full">
                <div className="relative">
                  <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-neutral-400" />
                  <Input
                    type="text"
                    placeholder="Rechercher des symptômes..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 pr-4 py-2 text-sm"
                    icon={<MagnifyingGlassIcon className="w-4 h-4" />}
                    iconPosition="left"
                  />
                </div>
              </form>
            </div>

            {/* Navigation desktop */}
            <nav className="hidden lg:flex items-center gap-2">
              {navigation.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={cn(
                      'h-10 md3-touch-target px-3 rounded-xl text-sm font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 flex items-center gap-2',
                      item.current
                        ? 'bg-primary-100 text-primary-700 dark:bg-primary-900/30 dark:text-primary-300'
                        : 'text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100 dark:text-neutral-400 dark:hover:text-neutral-200 dark:hover:bg-neutral-800'
                    )}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="leading-none">{item.name}</span>
                  </Link>
                );
              })}
            </nav>

            {/* Actions desktop */}
            <div className="hidden lg:flex items-center space-x-2">
              
              {/* Mode Selector */}
              <ModeSelector variant="compact" />

              {/* Theme Toggle */}
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  const newTheme = resolvedTheme === 'dark' ? 'light' : 'dark';
                  setTheme(newTheme);
                }}
                className="p-2"
                aria-label="Basculer le thème"
              >
                {resolvedTheme === 'dark' ? (
                  <SunIcon className="w-5 h-5" />
                ) : (
                  <MoonIcon className="w-5 h-5" />
                )}
              </Button>

              {/* Contrast toggle removed per request */}

              {/* Notifications */}
              <NotificationCenter />

              {/* User Actions */}
              {user ? (
                <div className="flex items-center space-x-2">
                  <Avatar 
                    fallback={user.name?.charAt(0) || 'U'}
                    size="sm"
                  />
                  <div className="hidden xl:block">
                    <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100">
                      {user.name}
                    </p>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400">
                      {user.email}
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleLogout}
                    className="p-2"
                    aria-label="Se déconnecter"
                  >
                    <ArrowRightOnRectangleIcon className="w-5 h-5" />
                  </Button>
                </div>
              ) : (
                <div className="flex items-center space-x-2">
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={handleLogin}
                  >
                    Connexion
                  </Button>
                </div>
              )}
            </div>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2"
              aria-label={isMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            >
              {isMenuOpen ? (
                <XMarkIcon className="w-6 h-6" />
              ) : (
                <Bars3Icon className="w-6 h-6" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-white dark:bg-neutral-900 border-t border-neutral-200 dark:border-neutral-700"
            >
              <div className="mx-auto px-4 sm:px-6 lg:px-8 py-4">
                
                {/* Barre de recherche mobile */}
                <div className="mb-4">
                  <form onSubmit={handleSearch}>
                    <div className="relative">
                      <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-neutral-400" />
                      <Input
                        type="text"
                        placeholder="Rechercher des symptômes..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10 pr-4 py-3"
                        icon={<MagnifyingGlassIcon className="w-4 h-4" />}
                        iconPosition="left"
                      />
                    </div>
                  </form>
                </div>

                {/* Navigation mobile */}
                <nav className="space-y-2 mb-6">
                  {navigation.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.name}
                        href={item.href}
                        onClick={() => setIsMenuOpen(false)}
                        className={cn(
                          'flex items-center gap-3 px-3 py-3 rounded-xl text-base font-medium transition-all duration-200',
                          item.current
                            ? 'bg-primary-100 text-primary-700 dark:bg-primary-900/30 dark:text-primary-300'
                            : 'text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100 dark:text-neutral-400 dark:hover:text-neutral-200 dark:hover:bg-neutral-800'
                        )}
                      >
                        <Icon className="w-5 h-5" />
                        <span className="leading-none">{item.name}</span>
                      </Link>
                    );
                  })}
                </nav>

                {/* Actions mobile */}
                <div className="space-y-4 pt-4 border-t border-neutral-200 dark:border-neutral-700">
                  
                  {/* Mode Selector Mobile */}
                  <ModeSelector variant="default" />

                  {/* Theme Toggle Mobile */}
                  <Button
                    variant="ghost"
                    onClick={() => {
                      const newTheme = resolvedTheme === 'dark' ? 'light' : 'dark';
                      setTheme(newTheme);
                    }}
                    className="w-full justify-start"
                  >
                    {resolvedTheme === 'dark' ? (
                      <SunIcon className="w-5 h-5 mr-3" />
                    ) : (
                      <MoonIcon className="w-5 h-5 mr-3" />
                    )}
                    <span>Basculer le thème</span>
                  </Button>

                  {/* Contrast toggle removed on mobile */}

                  {/* User Actions Mobile */}
                  {user ? (
                    <div className="space-y-2">
                      <div className="flex items-center space-x-3 p-3 bg-neutral-50 dark:bg-neutral-800 rounded-lg">
                        <Avatar 
                          fallback={user.name?.charAt(0) || 'U'}
                          size="md"
                        />
                        <div>
                          <p className="font-medium text-neutral-900 dark:text-neutral-100">
                            {user.name}
                          </p>
                          <p className="text-sm text-neutral-500 dark:text-neutral-400">
                            {user.email}
                          </p>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        onClick={handleLogout}
                        className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50"
                      >
                        <ArrowRightOnRectangleIcon className="w-5 h-5 mr-3" />
                        <span>Se déconnecter</span>
                      </Button>
                    </div>
                  ) : (
                <div className="space-y-2">
                  <Button
                    variant="primary"
                    onClick={handleLogin}
                    className="w-full"
                  >
                    <UserCircleIcon className="w-5 h-5 mr-3" />
                    <span>Connexion</span>
                  </Button>
                </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Auth Modal */}
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        initialMode={authModalMode}
      />
    </>
  );
};

export default Header;