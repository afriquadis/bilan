#!/usr/bin/env node

/**
 * 🔧 AFRIQUADIS - DIAGNOSTIC ET CORRECTION DU SYSTÈME DE MODES
 * Script pour diagnostiquer et corriger les problèmes de modes réel/demo
 */

const fs = require('fs');
const path = require('path');

class ModeSystemDiagnostic {
  constructor() {
    this.startTime = Date.now();
    this.issues = [];
    this.fixes = [];
  }

  // Diagnostiquer le système de modes
  diagnoseModeSystem() {
    console.log('🔧 DIAGNOSTIC DU SYSTÈME DE MODES AFRIQUADIS');
    console.log('=' .repeat(60));
    console.log(`⏰ Heure de début: ${new Date().toLocaleString()}`);
    console.log('');

    this.checkModeProvider();
    this.checkModeSelector();
    this.checkModeHook();
    this.checkModeIntegration();
    this.checkModePersistence();
  }

  // Vérifier le ModeProvider
  checkModeProvider() {
    console.log('🔍 Vérification du ModeProvider...');
    
    const modeProviderPath = path.join(process.cwd(), 'src/hooks/useMode.tsx');
    
    if (!fs.existsSync(modeProviderPath)) {
      this.issues.push('ModeProvider manquant');
      console.log('   ❌ ModeProvider manquant');
      return;
    }

    const content = fs.readFileSync(modeProviderPath, 'utf8');
    
    // Vérifications spécifiques
    const checks = [
      { name: 'ModeProvider exporté', pattern: /export function ModeProvider/ },
      { name: 'useMode hook exporté', pattern: /export function useMode/ },
      { name: 'ModeContext créé', pattern: /createContext/ },
      { name: 'localStorage utilisé', pattern: /localStorage/ },
      { name: 'useEffect pour persistance', pattern: /useEffect.*localStorage/ },
      { name: 'toggleMode fonction', pattern: /toggleMode/ }
    ];

    checks.forEach(check => {
      if (check.pattern.test(content)) {
        console.log(`   ✅ ${check.name}`);
      } else {
        this.issues.push(`${check.name} manquant`);
        console.log(`   ❌ ${check.name} manquant`);
      }
    });

    console.log('');
  }

  // Vérifier le ModeSelector
  checkModeSelector() {
    console.log('🔍 Vérification du ModeSelector...');
    
    const modeSelectorPath = path.join(process.cwd(), 'src/components/ModeSelector.tsx');
    
    if (!fs.existsSync(modeSelectorPath)) {
      this.issues.push('ModeSelector manquant');
      console.log('   ❌ ModeSelector manquant');
      return;
    }

    const content = fs.readFileSync(modeSelectorPath, 'utf8');
    
    const checks = [
      { name: 'ModeSelector exporté', pattern: /export default function ModeSelector/ },
      { name: 'useMode hook utilisé', pattern: /useMode/ },
      { name: 'toggleMode appelé', pattern: /toggleMode/ },
      { name: 'isDemoMode utilisé', pattern: /isDemoMode/ },
      { name: 'ModeStatus exporté', pattern: /export function ModeStatus/ },
      { name: 'ModeInfo exporté', pattern: /export function ModeInfo/ }
    ];

    checks.forEach(check => {
      if (check.pattern.test(content)) {
        console.log(`   ✅ ${check.name}`);
      } else {
        this.issues.push(`${check.name} manquant`);
        console.log(`   ❌ ${check.name} manquant`);
      }
    });

    console.log('');
  }

  // Vérifier le hook useMode
  checkModeHook() {
    console.log('🔍 Vérification du hook useMode...');
    
    const modeHookPath = path.join(process.cwd(), 'src/hooks/useMode.tsx');
    
    if (!fs.existsSync(modeHookPath)) {
      this.issues.push('Hook useMode manquant');
      console.log('   ❌ Hook useMode manquant');
      return;
    }

    const content = fs.readFileSync(modeHookPath, 'utf8');
    
    const checks = [
      { name: 'Type AppMode défini', pattern: /export type AppMode/ },
      { name: 'Interface ModeContextType', pattern: /interface ModeContextType/ },
      { name: 'ModeContext créé', pattern: /createContext<ModeContextType/ },
      { name: 'ModeProvider implémenté', pattern: /export function ModeProvider/ },
      { name: 'useMode hook implémenté', pattern: /export function useMode/ },
      { name: 'localStorage persistance', pattern: /localStorage\.setItem/ },
      { name: 'localStorage chargement', pattern: /localStorage\.getItem/ }
    ];

    checks.forEach(check => {
      if (check.pattern.test(content)) {
        console.log(`   ✅ ${check.name}`);
      } else {
        this.issues.push(`${check.name} manquant`);
        console.log(`   ❌ ${check.name} manquant`);
      }
    });

    console.log('');
  }

  // Vérifier l'intégration dans le Layout
  checkModeIntegration() {
    console.log('🔍 Vérification de l\'intégration dans le Layout...');
    
    const layoutPath = path.join(process.cwd(), 'src/components/Layout.tsx');
    
    if (!fs.existsSync(layoutPath)) {
      this.issues.push('Layout manquant');
      console.log('   ❌ Layout manquant');
      return;
    }

    const content = fs.readFileSync(layoutPath, 'utf8');
    
    const checks = [
      { name: 'ModeProvider importé', pattern: /import.*ModeProvider/ },
      { name: 'ModeProvider utilisé', pattern: /<ModeProvider>/ },
      { name: 'ModeProvider fermé', pattern: /<\/ModeProvider>/ }
    ];

    checks.forEach(check => {
      if (check.pattern.test(content)) {
        console.log(`   ✅ ${check.name}`);
      } else {
        this.issues.push(`${check.name} manquant`);
        console.log(`   ❌ ${check.name} manquant`);
      }
    });

    console.log('');
  }

  // Vérifier la persistance des modes
  checkModePersistence() {
    console.log('🔍 Vérification de la persistance des modes...');
    
    const modeHookPath = path.join(process.cwd(), 'src/hooks/useMode.tsx');
    
    if (!fs.existsSync(modeHookPath)) {
      this.issues.push('Persistance des modes non vérifiable');
      console.log('   ❌ Persistance des modes non vérifiable');
      return;
    }

    const content = fs.readFileSync(modeHookPath, 'utf8');
    
    const checks = [
      { name: 'localStorage sauvegarde', pattern: /localStorage\.setItem.*afriquadis-app-mode/ },
      { name: 'localStorage chargement', pattern: /localStorage\.getItem.*afriquadis-app-mode/ },
      { name: 'useEffect pour chargement', pattern: /useEffect.*localStorage/ },
      { name: 'useEffect pour sauvegarde', pattern: /useEffect.*mode.*localStorage/ },
      { name: 'Validation du mode', pattern: /demo.*real.*includes/ }
    ];

    checks.forEach(check => {
      if (check.pattern.test(content)) {
        console.log(`   ✅ ${check.name}`);
      } else {
        this.issues.push(`${check.name} manquant`);
        console.log(`   ❌ ${check.name} manquant`);
      }
    });

    console.log('');
  }

  // Corriger les problèmes détectés
  fixModeSystem() {
    console.log('🔧 CORRECTION DU SYSTÈME DE MODES');
    console.log('=' .repeat(60));
    
    if (this.issues.length === 0) {
      console.log('✅ Aucun problème détecté dans le système de modes');
      return;
    }

    console.log(`🔍 ${this.issues.length} problème(s) détecté(s):`);
    this.issues.forEach((issue, index) => {
      console.log(`   ${index + 1}. ${issue}`);
    });
    console.log('');

    // Créer un ModeProvider corrigé
    this.createFixedModeProvider();
    
    // Créer un ModeSelector corrigé
    this.createFixedModeSelector();
    
    // Créer un composant de test
    this.createModeTestComponent();
  }

  // Créer un ModeProvider corrigé
  createFixedModeProvider() {
    console.log('🔧 Création du ModeProvider corrigé...');
    
    const fixedModeProvider = `'use client';

import React, { useState, useEffect, createContext, useContext, ReactNode } from 'react';
import { useRouter } from 'next/navigation';

export type AppMode = 'demo' | 'real';

interface ModeContextType {
  mode: AppMode;
  setMode: (mode: AppMode) => void;
  toggleMode: () => void;
  isDemoMode: boolean;
  isRealMode: boolean;
}

const ModeContext = createContext<ModeContextType | undefined>(undefined);

export function ModeProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<AppMode>('demo');
  const [isInitialized, setIsInitialized] = useState(false);
  const router = useRouter();

  // Charger le mode depuis localStorage au montage
  useEffect(() => {
    if (typeof window !== 'undefined') {
      try {
        const savedMode = localStorage.getItem('afriquadis-app-mode') as AppMode;
        if (savedMode && ['demo', 'real'].includes(savedMode)) {
          setMode(savedMode);
        }
      } catch (error) {
        console.warn('Erreur lors du chargement du mode:', error);
      }
      setIsInitialized(true);
    }
  }, []);

  // Sauvegarder le mode dans localStorage
  useEffect(() => {
    if (isInitialized && typeof window !== 'undefined') {
      try {
        localStorage.setItem('afriquadis-app-mode', mode);
      } catch (error) {
        console.warn('Erreur lors de la sauvegarde du mode:', error);
      }
    }
  }, [mode, isInitialized]);

  const toggleMode = () => {
    const newMode = mode === 'demo' ? 'real' : 'demo';
    setMode(newMode);
    
    // Rediriger vers la page d'accueil lors du changement de mode
    setTimeout(() => {
      router.push('/');
    }, 100);
  };

  const value = {
    mode,
    setMode,
    toggleMode,
    isDemoMode: mode === 'demo',
    isRealMode: mode === 'real',
  };

  return (
    <ModeContext.Provider value={value}>
      {children}
    </ModeContext.Provider>
  );
}

export function useMode() {
  const context = useContext(ModeContext);
  if (context === undefined) {
    throw new Error('useMode must be used within a ModeProvider');
  }
  return context;
}`;

    const modeProviderPath = path.join(process.cwd(), 'src/hooks/useMode.tsx');
    fs.writeFileSync(modeProviderPath, fixedModeProvider);
    console.log('   ✅ ModeProvider corrigé et sauvegardé');
    this.fixes.push('ModeProvider corrigé');
  }

  // Créer un ModeSelector corrigé
  createFixedModeSelector() {
    console.log('🔧 Création du ModeSelector corrigé...');
    
    const fixedModeSelector = `'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { 
  BeakerIcon, 
  ShieldCheckIcon,
  PlayIcon,
  UserIcon,
  Cog6ToothIcon
} from '@heroicons/react/24/outline';
import { useMode } from '@/hooks/useMode';

interface ModeSelectorProps {
  className?: string;
  showLabel?: boolean;
  variant?: 'default' | 'compact' | 'minimal';
}

export default function ModeSelector({ 
  className = '', 
  showLabel = true,
  variant = 'default' 
}: ModeSelectorProps) {
  const { mode, toggleMode, isDemoMode } = useMode();

  const variants = {
    default: {
      container: "flex items-center space-x-3 px-4 py-2 rounded-xl transition-all duration-300",
      button: "flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-300 min-touch-target focus-visible:ring-2 focus-visible:ring-blue-500",
      icon: "w-4 h-4",
      label: "text-sm font-medium"
    },
    compact: {
      container: "flex items-center space-x-2 px-3 py-2 rounded-lg transition-all duration-300",
      button: "flex items-center space-x-1 px-2 py-1 rounded-md text-xs font-medium transition-all duration-300 min-touch-target focus-visible:ring-2 focus-visible:ring-blue-500",
      icon: "w-3 h-3",
      label: "text-xs font-medium"
    },
    minimal: {
      container: "flex items-center",
      button: "p-2 rounded-lg transition-all duration-300 min-touch-target focus-visible:ring-2 focus-visible:ring-blue-500",
      icon: "w-5 h-5",
      label: "sr-only"
    }
  };

  const currentVariant = variants[variant];

  return (
    <div className={\`\${currentVariant.container} \${className}\`}>
      {showLabel && variant !== 'minimal' && (
        <span className={\`\${currentVariant.label} text-gray-600 dark:text-gray-400\`}>
          Mode:
        </span>
      )}
      
      <button
        onClick={toggleMode}
        className={\`\${currentVariant.button} \${
          isDemoMode
            ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 hover:bg-blue-200 dark:hover:bg-blue-900/50'
            : 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300 hover:bg-orange-200 dark:hover:bg-orange-900/50'
        }\`}
        aria-label={\`Basculer vers le mode \${isDemoMode ? 'réel' : 'démo'}\`}
        title={\`Mode actuel: \${isDemoMode ? 'Démo' : 'Réel'}\`}
      >
        <motion.div
          animate={{ rotate: isDemoMode ? 0 : 180 }}
          transition={{ duration: 0.3 }}
        >
          {isDemoMode ? (
            <BeakerIcon className={currentVariant.icon} />
          ) : (
            <ShieldCheckIcon className={currentVariant.icon} />
          )}
        </motion.div>
        
        {variant !== 'minimal' && (
          <span>
            {isDemoMode ? 'Démo' : 'Réel'}
          </span>
        )}
      </button>
    </div>
  );
}

// Composant pour afficher le statut du mode
export function ModeStatus({ className = '' }: { className?: string }) {
  const { mode, isDemoMode } = useMode();

  return (
    <div className={\`flex items-center space-x-2 \${className}\`}>
      <div className={\`w-2 h-2 rounded-full \${
        isDemoMode ? 'bg-blue-500' : 'bg-orange-500'
      }\`} />
      <span className="text-xs font-medium text-gray-600 dark:text-gray-400">
        {isDemoMode ? 'Mode Démonstration' : 'Mode Production'}
      </span>
    </div>
  );
}

// Composant pour les informations sur le mode
export function ModeInfo({ className = '' }: { className?: string }) {
  const { mode, isDemoMode } = useMode();

  const demoInfo = {
    title: 'Mode Démonstration',
    description: 'Explorez les fonctionnalités avec des données de test',
    features: [
      'Données simulées',
      'Fonctionnalités complètes',
      'Aucune authentification requise',
      'Parfait pour découvrir l\\'application'
    ],
    color: 'blue'
  };

  const realInfo = {
    title: 'Mode Production',
    description: 'Utilisez l\\'application avec vos vraies données',
    features: [
      'Données réelles',
      'Authentification requise',
      'Sauvegarde sécurisée',
      'Accès aux professionnels'
    ],
    color: 'orange'
  };

  const info = isDemoMode ? demoInfo : realInfo;

  return (
    <div className={\`bg-\${info.color}-50 dark:bg-\${info.color}-900/20 p-4 rounded-xl border border-\${info.color}-200 dark:border-\${info.color}-800 \${className}\`}>
      <div className="flex items-center space-x-2 mb-2">
        <div className={\`w-3 h-3 rounded-full bg-\${info.color}-500\`} />
        <h3 className={\`text-sm font-semibold text-\${info.color}-700 dark:text-\${info.color}-300\`}>
          {info.title}
        </h3>
      </div>
      <p className={\`text-xs text-\${info.color}-600 dark:text-\${info.color}-400 mb-3\`}>
        {info.description}
      </p>
      <ul className="space-y-1">
        {info.features.map((feature, index) => (
          <li key={index} className={\`text-xs text-\${info.color}-600 dark:text-\${info.color}-400 flex items-center space-x-1\`}>
            <div className={\`w-1 h-1 rounded-full bg-\${info.color}-500\`} />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

// Composant pour tester le système de modes
export function ModeTester({ className = '' }: { className?: string }) {
  const { mode, isDemoMode, isRealMode, toggleMode } = useMode();

  return (
    <div className={\`bg-white p-6 rounded-xl shadow-sm border border-gray-200 \${className}\`}>
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Test du Système de Modes</h3>
      
      <div className="space-y-4">
        <div className="flex items-center space-x-4">
          <div className={\`w-3 h-3 rounded-full \${isDemoMode ? 'bg-blue-500' : 'bg-orange-500'}\`} />
          <span className="text-sm font-medium text-gray-700">
            Mode actuel: <strong>{isDemoMode ? 'Démo' : 'Réel'}</strong>
          </span>
        </div>
        
        <div className="flex space-x-2">
          <button
            onClick={() => toggleMode()}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
          >
            Basculer vers {isDemoMode ? 'Réel' : 'Démo'}
          </button>
        </div>
        
        <div className="text-xs text-gray-500">
          <p>• Mode Démo: Données simulées, pas d'authentification</p>
          <p>• Mode Réel: Données réelles, authentification requise</p>
        </div>
      </div>
    </div>
  );
}`;

    const modeSelectorPath = path.join(process.cwd(), 'src/components/ModeSelector.tsx');
    fs.writeFileSync(modeSelectorPath, fixedModeSelector);
    console.log('   ✅ ModeSelector corrigé et sauvegardé');
    this.fixes.push('ModeSelector corrigé');
  }

  // Créer un composant de test
  createModeTestComponent() {
    console.log('🔧 Création du composant de test des modes...');
    
    const testComponentPath = path.join(process.cwd(), 'src/app/test-modes/page.tsx');
    const testDir = path.dirname(testComponentPath);
    
    if (!fs.existsSync(testDir)) {
      fs.mkdirSync(testDir, { recursive: true });
    }
    
    const testComponent = `'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { BeakerIcon, ShieldCheckIcon } from '@heroicons/react/24/outline';
import { useMode } from '@/hooks/useMode';
import ModeSelector, { ModeStatus, ModeInfo, ModeTester } from '@/components/ModeSelector';

export default function TestModesPage() {
  const { mode, isDemoMode, isRealMode, toggleMode } = useMode();

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-blue-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <BeakerIcon className="w-8 h-8 text-white" />
            </div>
            
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Test du Système de Modes AFRIQUADIS
            </h1>
            
            <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-6">
              Vérifiez le bon fonctionnement du système de basculement entre modes Démo et Réel
            </p>

            {/* Mode Status */}
            <ModeStatus className="justify-center" />
          </motion.div>
        </div>

        {/* Contenu principal */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Mode Selector */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Sélecteur de Mode</h2>
              <ModeSelector variant="default" />
            </div>
          </motion.div>

          {/* Mode Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <ModeInfo />
          </motion.div>

          {/* Mode Tester */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="lg:col-span-2"
          >
            <ModeTester />
          </motion.div>
        </div>

        {/* Instructions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-12 bg-blue-50 p-6 rounded-xl border border-blue-200"
        >
          <h3 className="text-lg font-semibold text-blue-900 mb-4">Instructions de Test</h3>
          <div className="space-y-2 text-blue-800">
            <p>1. <strong>Test du basculement</strong> : Cliquez sur le bouton de mode pour basculer entre Démo et Réel</p>
            <p>2. <strong>Test de persistance</strong> : Rechargez la page pour vérifier que le mode est sauvegardé</p>
            <p>3. <strong>Test visuel</strong> : Vérifiez que les couleurs et icônes changent selon le mode</p>
            <p>4. <strong>Test de redirection</strong> : Le changement de mode doit rediriger vers la page d'accueil</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}`;

    fs.writeFileSync(testComponentPath, testComponent);
    console.log('   ✅ Composant de test créé');
    this.fixes.push('Composant de test créé');
  }

  // Générer le rapport final
  generateReport() {
    const endTime = Date.now();
    const totalTime = endTime - this.startTime;
    
    console.log('📊 RAPPORT DE DIAGNOSTIC ET CORRECTION');
    console.log('=' .repeat(60));
    
    console.log('🔍 Problèmes Détectés:');
    if (this.issues.length === 0) {
      console.log('   ✅ Aucun problème détecté');
    } else {
      this.issues.forEach((issue, index) => {
        console.log(`   ${index + 1}. ${issue}`);
      });
    }
    
    console.log('');
    console.log('🔧 Corrections Appliquées:');
    if (this.fixes.length === 0) {
      console.log('   ✅ Aucune correction nécessaire');
    } else {
      this.fixes.forEach((fix, index) => {
        console.log(`   ${index + 1}. ${fix}`);
      });
    }
    
    console.log('');
    console.log('🎯 Instructions de Test:');
    console.log('   1. Redémarrez l\'application: npm run dev');
    console.log('   2. Accédez à: http://localhost:3000/test-modes');
    console.log('   3. Testez le basculement entre modes');
    console.log('   4. Vérifiez la persistance après rechargement');
    
    console.log('');
    console.log('⏱️ Temps de diagnostic: ' + totalTime + 'ms');
    console.log('🎉 DIAGNOSTIC ET CORRECTION TERMINÉS !');
  }

  // Exécuter le diagnostic complet
  runDiagnostic() {
    this.diagnoseModeSystem();
    this.fixModeSystem();
    this.generateReport();
  }
}

// Exécuter le diagnostic
const diagnostic = new ModeSystemDiagnostic();
diagnostic.runDiagnostic();
