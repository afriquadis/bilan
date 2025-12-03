'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  HomeIcon, 
  MagnifyingGlassIcon, 
  ChatBubbleLeftRightIcon, 
  ShoppingCartIcon, 
  UserIcon,
  ArrowLeftIcon,
  ArrowRightIcon
} from '@heroicons/react/24/outline';
import Button from './Button';

interface HorizontalNavigationAdvancedProps {
  children?: React.ReactNode;
}

interface NavigationItem {
  id: string;
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  href: string;
  color: string;
  gradient: string;
}

const navigation: NavigationItem[] = [
  { 
    id: 'home', 
    name: 'Accueil', 
    icon: HomeIcon, 
    href: '/home',
    color: 'from-klookAccent-cyan to-klookAccent-violet',
    gradient: 'from-klookAccent-cyan via-klookAccent-violet to-klookAccent-pink'
  },
  { 
    id: 'diagnostic', 
    name: 'Diagnostic', 
    icon: MagnifyingGlassIcon, 
    href: '/diagnostic',
    color: 'from-klookAccent-violet to-klookAccent-pink',
    gradient: 'from-klookAccent-violet via-klookAccent-pink to-klookAccent-yellow'
  },
  { 
    id: 'consultation', 
    name: 'Consultation', 
    icon: ChatBubbleLeftRightIcon, 
    href: '/consultation',
    color: 'from-klookAccent-pink to-klookAccent-yellow',
    gradient: 'from-klookAccent-pink via-klookAccent-yellow to-klookAccent-cyan'
  },
  { 
    id: 'products', 
    name: 'Produits', 
    icon: ShoppingCartIcon, 
    href: '/cart',
    color: 'from-klookAccent-yellow to-klookAccent-cyan',
    gradient: 'from-klookAccent-yellow via-klookAccent-cyan to-klookAccent-violet'
  },
  { 
    id: 'account', 
    name: 'Compte', 
    icon: UserIcon, 
    href: '/account',
    color: 'from-klookAccent-cyan to-klookAccent-violet',
    gradient: 'from-klookAccent-cyan via-klookAccent-violet to-klookAccent-pink'
  },
];

export default function HorizontalNavigationAdvanced({ children }: HorizontalNavigationAdvancedProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Gestion du swipe tactile
  const handleTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true);
    const t = e.touches && e.touches.length > 0 ? e.touches[0] : null;
    setDragStart(t ? t.clientX : 0);
    setDragOffset(0);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    e.preventDefault();
    const t = e.touches && e.touches.length > 0 ? e.touches[0] : null;
    const currentX = t ? t.clientX : dragStart;
    const offset = currentX - dragStart;
    setDragOffset(offset);
  };

  const handleTouchEnd = () => {
    if (!isDragging) return;
    setIsDragging(false);
    
    const threshold = 100; // Seuil minimum pour déclencher la navigation
    if (Math.abs(dragOffset) > threshold) {
      if (dragOffset > 0 && currentIndex > 0) {
        // Swipe vers la droite
        handleTabClick(currentIndex - 1);
      } else if (dragOffset < 0 && currentIndex < navigation.length - 1) {
        // Swipe vers la gauche
        handleTabClick(currentIndex + 1);
      }
    }
    setDragOffset(0);
  };

  // Navigation par onglets
  const handleTabClick = (index: number) => {
    if (index === currentIndex || isTransitioning) return;
    
    setIsTransitioning(true);
    setCurrentIndex(index);
    
    // Délai pour permettre l'animation
    setTimeout(() => setIsTransitioning(false), 500);
    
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
  }, [currentIndex, isTransitioning]);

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

  const currentNav = navigation[currentIndex] ?? navigation[0];

  return (
    <div className="min-h-screen bg-gradient-to-br from-klook-from via-klook-via to-klook-to relative overflow-hidden">
      {/* Éléments décoratifs flottants */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-20 left-10 w-32 h-32 bg-klookAccent-violet/20 rounded-full mix-blend-multiply filter blur-xl"
          animate={{
            y: [0, -20, 0],
            x: [0, 10, 0],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute top-40 right-10 w-24 h-24 bg-klookAccent-cyan/20 rounded-full mix-blend-multiply filter blur-xl"
          animate={{
            y: [0, 20, 0],
            x: [0, -10, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
        />
        <motion.div
          className="absolute bottom-20 left-1/4 w-20 h-20 bg-klookAccent-pink/20 rounded-full mix-blend-multiply filter blur-xl"
          animate={{
            y: [0, -15, 0],
            x: [0, 15, 0],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 4
          }}
        />
      </div>

      {/* Container principal avec scroll horizontal */}
      <div 
        ref={containerRef}
        className="flex overflow-x-scroll snap-x snap-mandatory scrollbar-hide h-screen [scrollbar-width:none] [-ms-overflow-style:none]"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {/* Section Accueil */}
        <div className="min-w-full h-screen snap-start flex-shrink-0 relative">
          <div className="h-full flex items-center justify-center p-8">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-center text-white max-w-4xl"
            >
              <motion.div
                className="w-32 h-32 bg-gradient-to-br from-klookAccent-cyan to-klookAccent-violet rounded-full mx-auto mb-8 flex items-center justify-center shadow-2xl"
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <HomeIcon className="w-16 h-16 text-white" />
              </motion.div>
              
              <h1 className="text-7xl font-black mb-6 bg-gradient-to-r from-white to-klookAccent-cyan bg-clip-text text-transparent">
                🏠 Accueil
              </h1>
              
              <p className="text-2xl opacity-90 mb-8 leading-relaxed">
                Bienvenue sur <span className="font-bold text-klookAccent-cyan">AFRIQUADIS</span>
              </p>
              
              <p className="text-lg opacity-80 mb-12 max-w-2xl mx-auto leading-relaxed">
                Votre partenaire santé de confiance. Découvrez nos solutions naturelles et notre diagnostic intelligent basé sur l'IA.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Button
                  variant="primary"
                  size="lg"
                  className="bg-gradient-to-r from-klookAccent-cyan to-klookAccent-violet hover:from-klookAccent-violet hover:to-klookAccent-cyan"
                >
                  🚀 Commencer
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="border-2 border-white/30 text-white hover:bg-white/10"
                >
                  📖 En savoir plus
                </Button>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Section Diagnostic */}
        <div className="min-w-full h-screen snap-start flex-shrink-0 relative">
          <div className="h-full flex items-center justify-center p-8">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-center text-white max-w-4xl"
            >
              <motion.div
                className="w-32 h-32 bg-gradient-to-br from-klookAccent-violet to-klookAccent-pink rounded-full mx-auto mb-8 flex items-center justify-center shadow-2xl"
                whileHover={{ scale: 1.1, rotate: -5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <MagnifyingGlassIcon className="w-16 h-16 text-white" />
              </motion.div>
              
              <h1 className="text-7xl font-black mb-6 bg-gradient-to-r from-white to-klookAccent-pink bg-clip-text text-transparent">
                🔍 Diagnostic
              </h1>
              
              <p className="text-2xl opacity-90 mb-8 leading-relaxed">
                Analysez vos symptômes avec l'<span className="font-bold text-klookAccent-pink">IA</span>
              </p>
              
              <p className="text-lg opacity-80 mb-12 max-w-2xl mx-auto leading-relaxed">
                Notre système de diagnostic intelligent analyse vos symptômes et vous propose des recommandations personnalisées de produits AFRIQUADIS.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Button
                  variant="primary"
                  size="lg"
                  className="bg-gradient-to-r from-klookAccent-violet to-klookAccent-pink hover:from-klookAccent-pink hover:to-klookAccent-violet"
                >
                  🔍 Commencer le Diagnostic
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="border-2 border-white/30 text-white hover:bg-white/10"
                >
                  📋 Voir les Symptômes
                </Button>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Section Consultation */}
        <div className="min-w-full h-screen snap-start flex-shrink-0 relative">
          <div className="h-full flex items-center justify-center p-8">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-center text-white max-w-4xl"
            >
              <motion.div
                className="w-32 h-32 bg-gradient-to-br from-klookAccent-pink to-klookAccent-yellow rounded-full mx-auto mb-8 flex items-center justify-center shadow-2xl"
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <ChatBubbleLeftRightIcon className="w-16 h-16 text-white" />
              </motion.div>
              
              <h1 className="text-7xl font-black mb-6 bg-gradient-to-r from-white to-klookAccent-yellow bg-clip-text text-transparent">
                💬 Consultation
              </h1>
              
              <p className="text-2xl opacity-90 mb-8 leading-relaxed">
                <span className="font-bold text-klookAccent-yellow">Dr. AfriHealth</span> vous attend
              </p>
              
              <p className="text-lg opacity-80 mb-12 max-w-2xl mx-auto leading-relaxed">
                Consultez notre médecin virtuel intelligent pour des conseils personnalisés et des recommandations adaptées à votre situation.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Button
                  variant="primary"
                  size="lg"
                  className="bg-gradient-to-r from-klookAccent-pink to-klookAccent-yellow hover:from-klookAccent-yellow hover:to-klookAccent-pink"
                >
                  🩺 Consulter Dr. AfriHealth
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="border-2 border-white/30 text-white hover:bg-white/10"
                >
                  📅 Prendre RDV
                </Button>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Section Produits */}
        <div className="min-w-full h-screen snap-start flex-shrink-0 relative">
          <div className="h-full flex items-center justify-center p-8">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-center text-white max-w-4xl"
            >
              <motion.div
                className="w-32 h-32 bg-gradient-to-br from-klookAccent-yellow to-klookAccent-cyan rounded-full mx-auto mb-8 flex items-center justify-center shadow-2xl"
                whileHover={{ scale: 1.1, rotate: -5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <ShoppingCartIcon className="w-16 h-16 text-white" />
              </motion.div>
              
              <h1 className="text-7xl font-black mb-6 bg-gradient-to-r from-white to-klookAccent-cyan bg-clip-text text-transparent">
                🛍️ Produits
              </h1>
              
              <p className="text-2xl opacity-90 mb-8 leading-relaxed">
                Découvrez nos <span className="font-bold text-klookAccent-cyan">solutions naturelles</span>
              </p>
              
              <p className="text-lg opacity-80 mb-12 max-w-2xl mx-auto leading-relaxed">
                Explorez notre gamme complète de produits AFRIQUADIS, tous naturels et adaptés à vos besoins spécifiques identifiés par notre diagnostic.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Button
                  variant="primary"
                  size="lg"
                  className="bg-gradient-to-r from-klookAccent-yellow to-klookAccent-cyan hover:from-klookAccent-cyan hover:to-klookAccent-yellow"
                >
                  🛒 Voir les Produits
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="border-2 border-white/30 text-white hover:bg-white/10"
                >
                  📋 Comparer
                </Button>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Section Compte */}
        <div className="min-w-full h-screen snap-start flex-shrink-0 relative">
          <div className="h-full flex items-center justify-center p-8">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-center text-white max-w-4xl"
            >
              <motion.div
                className="w-32 h-32 bg-gradient-to-br from-klookAccent-cyan to-klookAccent-violet rounded-full mx-auto mb-8 flex items-center justify-center shadow-2xl"
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <UserIcon className="w-16 h-16 text-white" />
              </motion.div>
              
              <h1 className="text-7xl font-black mb-6 bg-gradient-to-r from-white to-klookAccent-violet bg-clip-text text-transparent">
                👤 Compte
              </h1>
              
              <p className="text-2xl opacity-90 mb-8 leading-relaxed">
                Gérez votre <span className="font-bold text-klookAccent-violet">profil santé</span>
              </p>
              
              <p className="text-lg opacity-80 mb-12 max-w-2xl mx-auto leading-relaxed">
                Accédez à votre historique médical, vos diagnostics précédents, vos commandes et personnalisez vos préférences pour une expérience optimale.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Button
                  variant="primary"
                  size="lg"
                  className="bg-gradient-to-r from-klookAccent-cyan to-klookAccent-violet hover:from-klookAccent-violet hover:to-klookAccent-cyan"
                >
                  🔐 Se Connecter
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="border-2 border-white/30 text-white hover:bg-white/10"
                >
                  📝 Créer un Compte
                </Button>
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
                    className={`absolute top-0 left-1/2 transform -translate-x-1/2 w-12 h-1 bg-gradient-to-r ${item.gradient} rounded-b-full`}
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
                    <div className={`absolute inset-0 w-7 h-7 bg-gradient-to-r ${item.color} rounded-full blur-md animate-pulse opacity-30`} />
                  )}
                </div>

                {/* Label */}
                <span className={`text-xs font-medium transition-all duration-300 ${
                  isActive ? 'font-semibold text-klookAccent-violet' : 'font-normal text-gray-500 group-hover:text-klookAccent-violet/70'
                }`}>
                  {item.name}
                </span>

                {/* Effet de hover */}
                <div className={`absolute inset-0 bg-gradient-to-r ${item.color} rounded-xl opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
              </motion.button>
            );
          })}
        </div>
      </nav>

      {/* Indicateur de progression */}
      <div className="fixed top-8 left-1/2 transform -translate-x-1/2 z-50">
        <div className="flex space-x-3">
          {navigation.map((item, index) => (
            <motion.button
              key={index}
              onClick={() => handleTabClick(index)}
              className={`w-4 h-4 rounded-full transition-all duration-300 cursor-pointer ${
                index === currentIndex 
                  ? 'bg-white scale-125 shadow-lg' 
                  : 'bg-white/40 scale-100 hover:bg-white/60'
              }`}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
            />
          ))}
        </div>
      </div>

      {/* Boutons de navigation latéraux */}
      <div className="fixed top-1/2 left-4 transform -translate-y-1/2 z-40">
        <motion.button
          onClick={() => currentIndex > 0 && handleTabClick(currentIndex - 1)}
          className={`w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 text-white flex items-center justify-center transition-all duration-300 ${
            currentIndex === 0 ? 'opacity-50 cursor-not-allowed' : 'opacity-100 hover:bg-white/30 hover:scale-110'
          }`}
          whileHover={currentIndex > 0 ? { scale: 1.1 } : {}}
          whileTap={currentIndex > 0 ? { scale: 0.9 } : {}}
        >
          <ArrowLeftIcon className="w-6 h-6" />
        </motion.button>
      </div>

      <div className="fixed top-1/2 right-4 transform -translate-y-1/2 z-40">
        <motion.button
          onClick={() => currentIndex < navigation.length - 1 && handleTabClick(currentIndex + 1)}
          className={`w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 text-white flex items-center justify-center transition-all duration-300 ${
            currentIndex === navigation.length - 1 ? 'opacity-50 cursor-not-allowed' : 'opacity-100 hover:bg-white/30 hover:scale-110'
          }`}
          whileHover={currentIndex < navigation.length - 1 ? { scale: 1.1 } : {}}
          whileTap={currentIndex < navigation.length - 1 ? { scale: 0.9 } : {}}
        >
          <ArrowRightIcon className="w-6 h-6" />
        </motion.button>
      </div>

      {/* Instructions de navigation */}
      <div className="fixed top-20 left-1/2 transform -translate-x-1/2 z-40 text-center">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="bg-white/10 backdrop-blur-sm rounded-full px-6 py-3 text-white/80 text-sm border border-white/20"
        >
          <span className="mr-2">👆</span>
          Swipez horizontalement ou utilisez les onglets
        </motion.div>
      </div>

      {/* Indicateur de section actuelle */}
      <div className="fixed top-32 left-1/2 transform -translate-x-1/2 z-40 text-center">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="bg-gradient-to-r from-white/20 to-white/10 backdrop-blur-sm rounded-full px-4 py-2 text-white/90 text-sm border border-white/20"
        >
          Section {currentIndex + 1} sur {navigation.length} • {currentNav?.name ?? ''}
        </motion.div>
      </div>
    </div>
  );
}
