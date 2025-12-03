'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  HomeIcon, 
  MagnifyingGlassIcon, 
  ChatBubbleLeftRightIcon, 
  ShoppingCartIcon, 
  UserIcon 
} from '@heroicons/react/24/outline';

interface HorizontalNavigationProps {
  children: React.ReactNode;
}

interface NavigationItem {
  id: string;
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  href: string;
}

const navigation: NavigationItem[] = [
  { id: 'home', name: 'Accueil', icon: HomeIcon, href: '/home' },
  { id: 'diagnostic', name: 'Diagnostic', icon: MagnifyingGlassIcon, href: '/diagnostic' },
  { id: 'consultation', name: 'Consultation', icon: ChatBubbleLeftRightIcon, href: '/consultation' },
  { id: 'products', name: 'Produits', icon: ShoppingCartIcon, href: '/cart' },
  { id: 'account', name: 'Compte', icon: UserIcon, href: '/account' },
];

export default function HorizontalNavigation({ children }: HorizontalNavigationProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  // Gestion du swipe tactile et souris
  const handleTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true);
    const left = containerRef.current ? containerRef.current.offsetLeft : 0;
    const scroll = containerRef.current ? containerRef.current.scrollLeft : 0;
    const t = e.touches && e.touches.length > 0 ? e.touches[0] : null;
    setStartX((t ? t.pageX : 0) - left);
    setScrollLeft(scroll);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    e.preventDefault();
    const left = containerRef.current ? containerRef.current.offsetLeft : 0;
    const t = e.touches && e.touches.length > 0 ? e.touches[0] : null;
    const x = (t ? t.pageX : 0) - left;
    const walk = (x - startX) * 2;
    if (containerRef.current) {
      containerRef.current.scrollLeft = scrollLeft - walk;
    }
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
    // Détecter la direction du swipe et naviguer
    if (containerRef.current) {
      const container = containerRef.current;
      const scrollPosition = container.scrollLeft;
      const containerWidth = container.offsetWidth;
      const currentScrollIndex = Math.round(scrollPosition / containerWidth);
      
      if (currentScrollIndex !== currentIndex) {
        setCurrentIndex(currentScrollIndex);
        smoothScrollTo(currentScrollIndex);
      }
    }
  };

  // Gestion de la souris
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    const left = containerRef.current ? containerRef.current.offsetLeft : 0;
    const scroll = containerRef.current ? containerRef.current.scrollLeft : 0;
    setStartX(e.pageX - left);
    setScrollLeft(scroll);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    e.preventDefault();
    const left = containerRef.current ? containerRef.current.offsetLeft : 0;
    const x = e.pageX - left;
    const walk = (x - startX) * 2;
    if (containerRef.current) {
      containerRef.current.scrollLeft = scrollLeft - walk;
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    if (containerRef.current) {
      const container = containerRef.current;
      const scrollPosition = container.scrollLeft;
      const containerWidth = container.offsetWidth;
      const currentScrollIndex = Math.round(scrollPosition / containerWidth);
      
      if (currentScrollIndex !== currentIndex) {
        setCurrentIndex(currentScrollIndex);
        smoothScrollTo(currentScrollIndex);
      }
    }
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
  };

  // Navigation par onglets
  const handleTabClick = (index: number) => {
    setCurrentIndex(index);
    smoothScrollTo(index);
  };

  // Scroll fluide vers une section
  const smoothScrollTo = (index: number) => {
    if (containerRef.current) {
      const container = containerRef.current;
      const targetScroll = index * container.offsetWidth;
      
      container.scrollTo({
        left: targetScroll,
        behavior: 'smooth'
      });
    }
  };

  // Gestion du scroll automatique
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleScroll = () => {
      const scrollPosition = container.scrollLeft;
      const containerWidth = container.offsetWidth;
      const newIndex = Math.round(scrollPosition / containerWidth);
      
      if (newIndex !== currentIndex) {
        setCurrentIndex(newIndex);
      }
    };

    container.addEventListener('scroll', handleScroll);
    return () => container.removeEventListener('scroll', handleScroll);
  }, [currentIndex]);

  // Navigation au clavier
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' && currentIndex > 0) {
        handleTabClick(currentIndex - 1);
      } else if (e.key === 'ArrowRight' && currentIndex < navigation.length - 1) {
        handleTabClick(currentIndex + 1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-klook-from via-klook-via to-klook-to">
      {/* Container principal avec scroll horizontal */}
      <div 
        ref={containerRef}
        className="flex overflow-x-scroll snap-x snap-mandatory scrollbar-hide"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseLeave}
      >
        {/* Section Accueil */}
        <div className="min-w-full h-screen snap-start flex-shrink-0">
          <div className="h-full flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="text-center text-white"
            >
              <h1 className="text-6xl font-bold mb-6">🏠 Accueil</h1>
              <p className="text-xl opacity-90">Bienvenue sur AFRIQUADIS</p>
              <div className="mt-8">
                <div className="w-24 h-24 bg-white/20 rounded-full mx-auto backdrop-blur-sm flex items-center justify-center">
                  <HomeIcon className="w-12 h-12 text-white" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Section Diagnostic */}
        <div className="min-w-full h-screen snap-start flex-shrink-0">
          <div className="h-full flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="text-center text-white"
            >
              <h1 className="text-6xl font-bold mb-6">🔍 Diagnostic</h1>
              <p className="text-xl opacity-90">Analysez vos symptômes</p>
              <div className="mt-8">
                <div className="w-24 h-24 bg-white/20 rounded-full mx-auto backdrop-blur-sm flex items-center justify-center">
                  <MagnifyingGlassIcon className="w-12 h-12 text-white" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Section Consultation */}
        <div className="min-w-full h-screen snap-start flex-shrink-0">
          <div className="h-full flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="text-center text-white"
            >
              <h1 className="text-6xl font-bold mb-6">💬 Consultation</h1>
              <p className="text-xl opacity-90">Dr. AfriHealth vous attend</p>
              <div className="mt-8">
                <div className="w-24 h-24 bg-white/20 rounded-full mx-auto backdrop-blur-sm flex items-center justify-center">
                  <ChatBubbleLeftRightIcon className="w-12 h-12 text-white" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Section Produits */}
        <div className="min-w-full h-screen snap-start flex-shrink-0">
          <div className="h-full flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="text-center text-white"
            >
              <h1 className="text-6xl font-bold mb-6">🛍️ Produits</h1>
              <p className="text-xl opacity-90">Découvrez nos solutions</p>
              <div className="mt-8">
                <div className="w-24 h-24 bg-white/20 rounded-full mx-auto backdrop-blur-sm flex items-center justify-center">
                  <ShoppingCartIcon className="w-12 h-12 text-white" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Section Compte */}
        <div className="min-w-full h-screen snap-start flex-shrink-0">
          <div className="h-full flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="text-center text-white"
            >
              <h1 className="text-6xl font-bold mb-6">👤 Compte</h1>
              <p className="text-xl opacity-90">Gérez votre profil</p>
              <div className="mt-8">
                <div className="w-24 h-24 bg-white/20 rounded-full mx-auto backdrop-blur-sm flex items-center justify-center">
                  <UserIcon className="w-12 h-12 text-white" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Navigation par onglets fixée en bas */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-xl border-t border-klookAccent-violet/20 shadow-2xl">
        <div className="flex justify-around items-center h-20 px-4">
          {navigation.map((item, index) => {
            const Icon = item.icon;
            const isActive = currentIndex === index;
            
            return (
              <motion.button
                key={item.id}
                onClick={() => handleTabClick(index)}
                className={`flex flex-col items-center justify-center flex-1 py-3 transition-all duration-300 relative group ${
                  isActive 
                    ? 'text-klookAccent-violet' 
                    : 'text-gray-500 hover:text-klookAccent-violet/70'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {/* Indicateur actif */}
                {isActive && (
                  <motion.div
                    className="absolute top-0 left-1/2 transform -translate-x-1/2 w-12 h-1 bg-gradient-to-r from-klookAccent-violet to-klookAccent-cyan rounded-b-full"
                    layoutId="activeTab"
                    initial={false}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}

                {/* Icône */}
                <div className={`relative mb-2 transition-all duration-300 ${
                  isActive ? 'scale-110' : 'scale-100'
                }`}>
                  <Icon className={`w-7 h-7 transition-all duration-300 ${
                    isActive ? 'text-klookAccent-violet' : 'text-gray-500 group-hover:text-klookAccent-violet/70'
                  }`} />
                  
                  {/* Glow effect pour l'onglet actif */}
                  {isActive && (
                    <div className="absolute inset-0 w-7 h-7 bg-klookAccent-violet/20 rounded-full blur-md animate-pulse" />
                  )}
                </div>

                {/* Label */}
                <span className={`text-xs font-medium transition-all duration-300 ${
                  isActive ? 'font-semibold text-klookAccent-violet' : 'font-normal text-gray-500 group-hover:text-klookAccent-violet/70'
                }`}>
                  {item.name}
                </span>

                {/* Effet de hover */}
                <div className="absolute inset-0 bg-gradient-to-r from-klookAccent-violet/5 to-klookAccent-cyan/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.button>
            );
          })}
        </div>
      </nav>

      {/* Indicateur de progression */}
      <div className="fixed top-8 left-1/2 transform -translate-x-1/2 z-50">
        <div className="flex space-x-2">
          {navigation.map((_, index) => (
            <motion.div
              key={index}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentIndex 
                  ? 'bg-white scale-125' 
                  : 'bg-white/40 scale-100'
              }`}
              layoutId={`progress-${index}`}
            />
          ))}
        </div>
      </div>

      {/* Instructions de navigation */}
      <div className="fixed top-20 left-1/2 transform -translate-x-1/2 z-40 text-center">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="bg-white/10 backdrop-blur-sm rounded-full px-6 py-3 text-white/80 text-sm"
        >
          <span className="mr-2">👆</span>
          Swipez horizontalement ou utilisez les onglets
        </motion.div>
      </div>
    </div>
  );
}
