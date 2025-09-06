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
import { useSession, signOut } from 'next-auth/react';
import { motion } from 'framer-motion';
import LanguageSelector from './LanguageSelector';
import { ThemeToggle } from './ThemeProvider';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [language, setLanguage] = useState('fr');
  const pathname = usePathname();
  const { data: session } = useSession();



  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigation = [
    { name: 'Accueil', href: '/' },
    { name: 'Diagnostic', href: '/diagnostic' },
    { name: 'Consultation', href: '/consultation' },
    { name: 'Produits', href: '/cart' },
    { name: 'Contact', href: '/contact' },
  ];

  const isActive = (href: string) => pathname === href;

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-white/95 backdrop-blur-xl shadow-xl border-b border-orange-200' 
        : 'bg-transparent'
    }`}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-3">
              <Logo size="md" />
              <span className={`text-xl md:text-2xl font-bold transition-colors duration-300 ${
                isScrolled ? 'text-orange-600' : 'text-white'
              }`}>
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
                    ? isScrolled ? 'text-orange-600' : 'text-white'
                    : isScrolled ? 'text-gray-700 hover:text-orange-600' : 'text-white/80 hover:text-white'
                }`}
              >
                {item.name}
                {isActive(item.href) && (
                  <motion.div
                    className={`absolute bottom-0 left-0 right-0 h-0.5 ${
                      isScrolled ? 'bg-orange-600' : 'bg-white'
                    }`}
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
            <LanguageSelector
              value={language}
              onChange={setLanguage}
              variant="header"
            />

            {/* Bouton de thème */}
            <ThemeToggle />

            {/* Bouton de notification */}
            <button
              className={`p-2 rounded-full transition-all duration-300 ${
                isScrolled 
                  ? 'text-gray-600 hover:text-orange-600 hover:bg-orange-50' 
                  : 'text-white/80 hover:text-white hover:bg-white/10'
              }`}
              aria-label="Notifications"
            >
              <BellIcon className="w-6 h-6" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-orange-500 rounded-full animate-pulse"></span>
            </button>

            {/* Compte utilisateur ou connexion */}
            {session ? (
              <div className="flex items-center space-x-3">
                <div className={`w-8 h-8 rounded-full bg-gradient-to-r from-orange-500 to-blue-600 flex items-center justify-center`}>
                  <UserCircleIcon className="w-6 h-6 text-white" />
                </div>
                <span className={`text-sm font-medium ${
                  isScrolled ? 'text-gray-700' : 'text-white'
                }`}>
                  {session.user?.name || 'Utilisateur'}
                </span>
                <button
                  onClick={() => signOut()}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                    isScrolled 
                      ? 'text-gray-600 hover:text-orange-600 border border-gray-300 hover:border-orange-300' 
                      : 'text-white/80 hover:text-white border border-white/30 hover:border-white/50'
                  }`}
                >
                  Déconnexion
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-3">
                <Link href="/admin.html">
                  <Button
                    variant="ghost"
                    className={`px-6 py-2 rounded-lg transition-all duration-300 ${
                      isScrolled 
                        ? 'text-gray-700 hover:text-orange-600 hover:bg-orange-50' 
                        : 'text-white/80 hover:text-white hover:bg-white/10'
                    }`}
                  >
                Connexion
                  </Button>
                </Link>
                <Link href="/register">
                  <Button
                    className="px-6 py-2 bg-gradient-to-r from-orange-500 to-blue-600 text-white hover:from-orange-600 hover:to-blue-700 rounded-lg transition-all duration-300 transform hover:scale-105"
                  >
                    Inscription
                  </Button>
              </Link>
              </div>
            )}
          </div>

          {/* Bouton menu mobile */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={`md:hidden p-2 rounded-lg transition-all duration-300 ${
              isScrolled 
                ? 'text-gray-600 hover:text-orange-600 hover:bg-orange-50' 
                : 'text-white hover:bg-white/10'
            }`}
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
                 <LanguageSelector
                   value={language}
                   onChange={setLanguage}
                   variant="mobile"
                 />
               </div>

              {/* Actions mobile */}
              <div className="px-3 py-2 space-y-2">
                {session ? (
                  <>
                    <div className="flex items-center space-x-3 p-2">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-r from-orange-500 to-blue-600 flex items-center justify-center">
                        <UserCircleIcon className="w-6 h-6 text-white" />
                      </div>
                      <span className="text-sm font-medium text-gray-700">
                        {session.user?.name || 'Utilisateur'}
                      </span>
                    </div>
                    <button
                      onClick={() => {
                        signOut();
                        setIsMenuOpen(false);
                      }}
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
