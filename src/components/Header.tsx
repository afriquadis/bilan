'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  Bars3Icon, 
  XMarkIcon, 
  BellIcon, 
  UserCircleIcon,
  GlobeAltIcon
} from '@heroicons/react/24/outline';
import Logo from './Logo';
import Button from './Button';
import AuthButtons from './AuthButtons';
// next-auth n'est pas utilisé pour l'auth locale par cookie; on lit /api/auth/me
// import { useSession, signOut } from 'next-auth/react';
import { motion } from 'framer-motion';
import LanguageSelector from './LanguageSelector';
import { ThemeToggle } from './ThemeProvider';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  // Language now driven by context inside LanguageSelector
  const pathname = usePathname();
  const [currentUser, setCurrentUser] = useState<any>(null);


  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Récupérer l'utilisateur courant via l'API quand un cookie est présent
  useEffect(() => {
    let cancelled = false;
    const loadUser = async () => {
      try {
        const res = await fetch('/api/auth/me', { credentials: 'include' });
        if (!res.ok) return;
        const data = await res.json().catch(() => null);
        if (!cancelled && data?.user) setCurrentUser(data.user);
      } catch {}
    };
    loadUser();
    return () => {
      cancelled = true;
    };
  }, [pathname]);

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST', credentials: 'include' });
    } catch {}
    setCurrentUser(null);
    window.location.href = '/';
  };

  const navigation = [
    { name: 'Accueil', href: '/' },
    { name: 'Diagnostic', href: '/diagnostic' },
    { name: 'Consultation', href: '/consultation' },
    { name: 'Produits', href: '/cart' },
    { name: 'Contact', href: '/contact' },
  ];

  const isActive = (href: string) => pathname === href;

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-white/95 backdrop-blur-xl shadow-xl border-b border-orange-200`}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-3">
              <Logo size="md" />
              <span className={`text-xl md:text-2xl font-bold transition-colors duration-300 text-orange-600`}>
                AFRIQUADIS
              </span>
          </Link>
          </div>

          {/* Navigation Desktop */}
          <nav className="hidden md:flex items-center space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`relative px-3 py-2 text-sm font-medium transition-all duration-300 ${
                  isActive(item.href)
                    ? 'text-orange-600'
                    : 'text-gray-700 hover:text-orange-600'
                }`}
              >
                {item.name}
                {isActive(item.href) && (
                  <motion.div
                    className={`absolute bottom-0 left-0 right-0 h-0.5 bg-orange-600`}
                    layoutId="activeTab"
                    initial={false}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
            </Link>
            ))}
          </nav>

          {/* Actions Desktop */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Sélecteur de langue */}
            <LanguageSelector variant="header" />

            {/* Bouton de thème */}
            <ThemeToggle />

            {/* Bouton de notification */}
            <button
              className={`relative p-2 rounded-full transition-all duration-300 text-gray-600 hover:text-orange-600 hover:bg-orange-50`}
              aria-label="Notifications"
            >
              <BellIcon className="w-6 h-6" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-orange-500 rounded-full animate-pulse"></span>
            </button>

            {/* Compte utilisateur ou connexion */}
            {currentUser ? (
              <div className="flex items-center space-x-3">
                <div className={`w-8 h-8 rounded-full bg-gradient-to-r from-orange-500 to-blue-600 flex items-center justify-center`}>
                  <UserCircleIcon className="w-6 h-6 text-white" />
                </div>
                <span className={`text-sm font-medium text-gray-700`}>
                  {currentUser.name || 'Utilisateur'}
                </span>
                <button
                  onClick={handleLogout}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 text-gray-600 hover:text-orange-600 border border-gray-300 hover:border-orange-300`}
                >
                  Déconnexion
                </button>
              </div>
            ) : (
              <AuthButtons variant="header" />
            )}
          </div>

          {/* Bouton menu mobile */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={`md:hidden p-2 rounded-lg transition-all duration-300 text-gray-600 hover:text-orange-600 hover:bg-orange-50`}
          >
            {isMenuOpen ? (
              <XMarkIcon className="w-6 h-6" />
            ) : (
              <Bars3Icon className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Menu mobile */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-white/95 backdrop-blur-md rounded-lg mt-2 shadow-lg border border-orange-200">
              {navigation.map((item) => (
                <Link 
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={`block px-3 py-2 rounded-md text-base font-medium transition-colors duration-300 ${
                    isActive(item.href)
                      ? 'text-orange-600 bg-orange-50'
                      : 'text-gray-700 hover:text-orange-600 hover:bg-orange-50'
                  }`}
                >
                  {item.name}
                </Link>
              ))}
              
                                            {/* Sélecteur de langue mobile */}
               <div className="px-3 py-2">
                 <LanguageSelector variant="mobile" />
               </div>

              {/* Actions mobile */}
              <div className="px-3 py-2 space-y-2">
                {currentUser ? (
                  <>
                    <div className="flex items-center space-x-3 p-2">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-r from-orange-500 to-blue-600 flex items-center justify-center">
                        <UserCircleIcon className="w-6 h-6 text-white" />
                      </div>
                      <span className="text-sm font-medium text-gray-700">
                        {currentUser.name || 'Utilisateur'}
                      </span>
                    </div>
                    <button
                      onClick={() => { handleLogout(); setIsMenuOpen(false); }}
                      className="w-full text-left px-3 py-2 text-gray-700 hover:text-orange-600 hover:bg-orange-50 rounded-md transition-colors duration-300"
                    >
                    Déconnexion
                  </button>
                </>
              ) : (
                <>
                  <Link 
                    href="/login" 
                    onClick={() => setIsMenuOpen(false)}
                    className="block px-3 py-2 text-gray-700 hover:text-orange-600 hover:bg-orange-50 rounded-md transition-colors duration-300"
                  >
                    Connexion
                  </Link>
                  <Link
                    href="/register"
                    onClick={() => setIsMenuOpen(false)}
                    className="block px-3 py-2 bg-gradient-to-r from-orange-500 to-blue-600 text-white rounded-md text-center transition-all duration-300 transform hover:scale-105"
                  >
                    Inscription
                  </Link>
                </>
              )}
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
