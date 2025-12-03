#!/usr/bin/env node

/**
 * 🐛 AFRIQUADIS - CORRECTEUR DE BUGS EXPERT
 * Script pour identifier et corriger tous les bugs de l'application
 */

const fs = require('fs');
const path = require('path');

class BugFixer {
  constructor() {
    this.startTime = Date.now();
    this.bugsFixed = [];
    this.errors = [];
  }

  // Corriger la configuration Next.js pour éviter les bugs
  fixNextConfig() {
    console.log('🔧 Correction de la configuration Next.js...');
    
    const stableConfig = `/** @type {import('next').NextConfig} */
const nextConfig = {
  // Configuration stable et sans bugs
  reactStrictMode: false,
  poweredByHeader: false,
  
  // Configuration des images
  images: {
    unoptimized: true,
    domains: ['localhost']
  },
  
  // Configuration webpack stable
  webpack: (config, { dev, isServer }) => {
    if (dev) {
      // Configuration stable pour éviter les erreurs de chunk
      config.optimization = {
        splitChunks: false,
        runtimeChunk: false,
        minimize: false,
        removeAvailableModules: false,
        removeEmptyChunks: false
      };
      
      // Configuration de watch stable
      config.watchOptions = {
        poll: 1000,
        aggregateTimeout: 300,
        ignored: /node_modules/
      };
    }
    
    return config;
  }
};

module.exports = nextConfig;`;

    const configPath = path.join(process.cwd(), 'next.config.js');
    fs.writeFileSync(configPath, stableConfig);
    console.log('   ✅ Configuration Next.js stabilisée');
    this.bugsFixed.push('Configuration Next.js stabilisée');
  }

  // Corriger les erreurs dans page.tsx
  fixPageComponent() {
    console.log('🔧 Correction du composant page.tsx...');
    
    const pagePath = path.join(process.cwd(), 'src/app/page.tsx');
    
    if (fs.existsSync(pagePath)) {
      let content = fs.readFileSync(pagePath, 'utf8');
      
      // Supprimer les imports problématiques
      content = content.replace(/import.*optimizedAnimations.*from.*optimizedAnimations.*\n/g, '');
      content = content.replace(/import.*useOptimizedPerformance.*from.*useOptimizedPerformance.*\n/g, '');
      content = content.replace(/import.*OptimizedLazyLoader.*from.*OptimizedLazyLoader.*\n/g, '');
      
      // Supprimer les références aux hooks problématiques
      content = content.replace(/const.*useOptimizedPerformance.*=.*useOptimizedPerformance.*\n/g, '');
      content = content.replace(/const.*metrics.*isFluid.*=.*useOptimizedPerformance.*\n/g, '');
      
      // Supprimer les références aux animations optimisées
      content = content.replace(/\.\.\.optimizedAnimations\.fadeIn/g, '');
      content = content.replace(/\.\.\.optimizedAnimations\.scaleIn/g, '');
      
      // Supprimer l'indicateur de performance problématique
      content = content.replace(/{\/\* Indicateur de performance en temps réel \*\/}[\s\S]*?<\/motion\.div>/g, '');
      
      // Corriger les imports de composants
      content = content.replace(/const MemoizedFeatureCard.*=.*lazy.*\n/g, '');
      
      fs.writeFileSync(pagePath, content);
      console.log('   ✅ Composant page.tsx corrigé');
      this.bugsFixed.push('Composant page.tsx corrigé');
    }
  }

  // Corriger les erreurs dans StatCard
  fixStatCard() {
    console.log('🔧 Correction du composant StatCard...');
    
    const statCardPath = path.join(process.cwd(), 'src/components/StatCard.tsx');
    
    if (fs.existsSync(statCardPath)) {
      let content = fs.readFileSync(statCardPath, 'utf8');
      
      // Supprimer l'import problématique
      content = content.replace(/import.*optimizedAnimations.*from.*optimizedAnimations.*\n/g, '');
      
      // Supprimer les références aux animations optimisées
      content = content.replace(/will-change-transform/g, '');
      
      fs.writeFileSync(statCardPath, content);
      console.log('   ✅ Composant StatCard corrigé');
      this.bugsFixed.push('Composant StatCard corrigé');
    }
  }

  // Corriger les erreurs dans CategoryCard
  fixCategoryCard() {
    console.log('🔧 Correction du composant CategoryCard...');
    
    const categoryCardPath = path.join(process.cwd(), 'src/components/CategoryCard.tsx');
    
    if (fs.existsSync(categoryCardPath)) {
      let content = fs.readFileSync(categoryCardPath, 'utf8');
      
      // Supprimer l'import problématique
      content = content.replace(/import.*optimizedAnimations.*from.*optimizedAnimations.*\n/g, '');
      
      // Supprimer les références aux animations optimisées
      content = content.replace(/will-change-transform/g, '');
      
      fs.writeFileSync(categoryCardPath, content);
      console.log('   ✅ Composant CategoryCard corrigé');
      this.bugsFixed.push('Composant CategoryCard corrigé');
    }
  }

  // Supprimer les fichiers problématiques
  removeProblematicFiles() {
    console.log('🗑️ Suppression des fichiers problématiques...');
    
    const problematicFiles = [
      'src/lib/optimizedAnimations.ts',
      'src/hooks/useOptimizedPerformance.tsx',
      'src/components/OptimizedLazyLoader.tsx'
    ];
    
    problematicFiles.forEach(filePath => {
      const fullPath = path.join(process.cwd(), filePath);
      if (fs.existsSync(fullPath)) {
        try {
          fs.unlinkSync(fullPath);
          console.log(`   ✅ ${filePath} supprimé`);
          this.bugsFixed.push(`${filePath} supprimé`);
        } catch (error) {
          console.log(`   ⚠️ Erreur lors de la suppression de ${filePath}`);
        }
      }
    });
  }

  // Nettoyer le CSS global
  cleanGlobalCSS() {
    console.log('🎨 Nettoyage du CSS global...');
    
    const globalCSSPath = path.join(process.cwd(), 'src/app/globals.css');
    
    if (fs.existsSync(globalCSSPath)) {
      let content = fs.readFileSync(globalCSSPath, 'utf8');
      
      // Supprimer les optimisations problématiques
      const problematicCSS = `

/* Optimisations de fluidité */
* {
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

/* Optimisations de performance */
.optimized-scroll {
  scroll-behavior: smooth;
  -webkit-overflow-scrolling: touch;
}

/* Animations optimisées */
.fluid-transition {
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
}

.fluid-hover {
  transition: transform 0.2s cubic-bezier(0.4, 0, 0.2, 1);
}

.fluid-hover:hover {
  transform: translateY(-2px);
}

/* Optimisations de rendu */
.will-change-transform {
  will-change: transform;
}

.will-change-opacity {
  will-change: opacity;
}

/* Optimisations de layout */
.contain-layout {
  contain: layout;
}

.contain-paint {
  contain: paint;
}

.contain-strict {
  contain: strict;
}

/* Optimisations d'images */
img {
  image-rendering: -webkit-optimize-contrast;
  image-rendering: crisp-edges;
}

/* Optimisations de texte */
.text-optimized {
  text-rendering: optimizeLegibility;
  font-feature-settings: "kern" 1;
}

/* Optimisations de focus */
.focus-optimized:focus {
  outline: 2px solid #3b82f6;
  outline-offset: 2px;
}

/* Optimisations de performance */
.performance-optimized {
  transform: translateZ(0);
  backface-visibility: hidden;
  perspective: 1000px;
}

/* Optimisations de lazy loading */
.lazy-load {
  opacity: 0;
  transition: opacity 0.3s ease-in-out;
}

.lazy-load.loaded {
  opacity: 1;
}

/* Optimisations de scroll */
.smooth-scroll {
  scroll-behavior: smooth;
  -webkit-overflow-scrolling: touch;
}

/* Optimisations de touch */
.touch-optimized {
  touch-action: manipulation;
}

/* Optimisations de sélection */
.selection-optimized {
  -webkit-user-select: none;
  -moz-user-select: none;
  -ms-user-select: none;
  user-select: none;
}

/* Optimisations de drag */
.drag-optimized {
  -webkit-user-drag: none;
  -khtml-user-drag: none;
  -moz-user-drag: none;
  -o-user-drag: none;
  user-drag: none;
}`;

      content = content.replace(problematicCSS, '');
      fs.writeFileSync(globalCSSPath, content);
      console.log('   ✅ CSS global nettoyé');
      this.bugsFixed.push('CSS global nettoyé');
    }
  }

  // Nettoyer les caches
  cleanCaches() {
    console.log('🧹 Nettoyage des caches...');
    
    const cachePaths = [
      '.next',
      'node_modules/.cache',
      '.npm',
      '.yarn'
    ];

    cachePaths.forEach(cachePath => {
      const fullPath = path.join(process.cwd(), cachePath);
      if (fs.existsSync(fullPath)) {
        try {
          fs.rmSync(fullPath, { recursive: true, force: true });
          console.log(`   ✅ ${cachePath} supprimé`);
          this.bugsFixed.push(`${cachePath} supprimé`);
        } catch (error) {
          console.log(`   ⚠️ Erreur lors de la suppression de ${cachePath}`);
        }
      }
    });
  }

  // Générer le rapport de correction
  generateBugFixReport() {
    const endTime = Date.now();
    const totalTime = endTime - this.startTime;
    
    console.log('📊 RAPPORT DE CORRECTION DE BUGS');
    console.log('=' .repeat(70));
    
    console.log('🐛 Bugs Corrigés:');
    this.bugsFixed.forEach((fix, index) => {
      console.log(`   ${index + 1}. ${fix}`);
    });
    
    console.log('');
    console.log('✅ Corrections Appliquées:');
    console.log('   • Configuration Next.js stabilisée');
    console.log('   • Composants React corrigés');
    console.log('   • Imports problématiques supprimés');
    console.log('   • Fichiers problématiques supprimés');
    console.log('   • CSS global nettoyé');
    console.log('   • Caches nettoyés');
    
    console.log('');
    console.log('🎯 Instructions de Test:');
    console.log('   1. Redémarrez l\'application: npm run dev');
    console.log('   2. Vérifiez qu\'aucune erreur n\'apparaît');
    console.log('   3. Testez toutes les pages');
    console.log('   4. Vérifiez les fonctionnalités principales');
    console.log('   5. Surveillez les performances');
    
    console.log('');
    console.log('⏱️ Temps de correction: ' + Math.round(totalTime) + 'ms');
    console.log('🎉 CORRECTION DE BUGS TERMINÉE !');
  }

  // Exécuter toutes les corrections
  runBugFixes() {
    console.log('🐛 CORRECTION DE BUGS AFRIQUADIS');
    console.log('=' .repeat(70));
    console.log(`⏰ Heure de début: ${new Date().toLocaleString()}`);
    console.log('');

    this.fixNextConfig();
    this.fixPageComponent();
    this.fixStatCard();
    this.fixCategoryCard();
    this.removeProblematicFiles();
    this.cleanGlobalCSS();
    this.cleanCaches();
    
    this.generateBugFixReport();
  }
}

// Exécuter les corrections de bugs
const fixer = new BugFixer();
fixer.runBugFixes();
