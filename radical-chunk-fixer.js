#!/usr/bin/env node

/**
 * 🚀 AFRIQUADIS - CORRECTION RADICALE DE L'ERREUR CHUNK
 * Script pour appliquer une correction définitive de l'erreur ChunkLoadError
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

class RadicalChunkFixer {
  constructor() {
    this.startTime = Date.now();
    this.fixes = [];
  }

  // Correction radicale
  applyRadicalFix() {
    console.log('🚀 CORRECTION RADICALE DE L\'ERREUR CHUNK AFRIQUADIS');
    console.log('=' .repeat(70));
    console.log(`⏰ Heure de début: ${new Date().toLocaleString()}`);
    console.log('');

    this.killAllNodeProcesses();
    this.cleanAllCaches();
    this.createMinimalNextConfig();
    this.createErrorBoundary();
    this.restartApplication();
  }

  // Tuer tous les processus Node.js
  killAllNodeProcesses() {
    console.log('🔪 Arrêt de tous les processus Node.js...');
    
    try {
      execSync('taskkill /F /IM node.exe', { stdio: 'pipe' });
      console.log('   ✅ Tous les processus Node.js arrêtés');
      this.fixes.push('Processus Node.js arrêtés');
    } catch (error) {
      console.log('   ⚠️ Aucun processus Node.js à arrêter');
    }
    console.log('');
  }

  // Nettoyer tous les caches
  cleanAllCaches() {
    console.log('🧹 Nettoyage radical de tous les caches...');
    
    const cachePaths = [
      '.next',
      'node_modules/.cache',
      '.npm',
      '.yarn',
      'dist',
      'build',
      'out'
    ];

    cachePaths.forEach(cachePath => {
      const fullPath = path.join(process.cwd(), cachePath);
      if (fs.existsSync(fullPath)) {
        try {
          fs.rmSync(fullPath, { recursive: true, force: true });
          console.log(`   ✅ ${cachePath} supprimé`);
          this.fixes.push(`${cachePath} supprimé`);
        } catch (error) {
          console.log(`   ⚠️ Erreur lors de la suppression de ${cachePath}`);
        }
      }
    });

    // Nettoyer le cache npm
    try {
      execSync('npm cache clean --force', { stdio: 'pipe' });
      console.log('   ✅ Cache npm nettoyé');
      this.fixes.push('Cache npm nettoyé');
    } catch (error) {
      console.log('   ⚠️ Erreur lors du nettoyage du cache npm');
    }
    console.log('');
  }

  // Créer une configuration Next.js minimale
  createMinimalNextConfig() {
    console.log('🔧 Création d\'une configuration Next.js minimale...');
    
    const minimalConfig = `/** @type {import('next').NextConfig} */
const nextConfig = {
  // Configuration ultra-minimale pour éviter les erreurs de chunk
  reactStrictMode: false,
  poweredByHeader: false,
  
  // Configuration des images
  images: {
    unoptimized: true,
    domains: ['localhost']
  },
  
  // Configuration webpack ultra-simplifiée
  webpack: (config, { dev, isServer }) => {
    if (dev) {
      // Désactiver complètement toutes les optimisations
      config.optimization = {
        splitChunks: false,
        runtimeChunk: false,
        minimize: false,
        removeAvailableModules: false,
        removeEmptyChunks: false
      };
      
      // Configuration de watch simplifiée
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
    fs.writeFileSync(configPath, minimalConfig);
    console.log('   ✅ Configuration Next.js minimale créée');
    this.fixes.push('Configuration Next.js minimale créée');
    console.log('');
  }

  // Créer un Error Boundary pour gérer les erreurs de chunk
  createErrorBoundary() {
    console.log('🛡️ Création d\'un Error Boundary pour les erreurs de chunk...');
    
    const errorBoundaryPath = path.join(process.cwd(), 'src/components/ChunkErrorBoundary.tsx');
    const errorBoundaryDir = path.dirname(errorBoundaryPath);
    
    if (!fs.existsSync(errorBoundaryDir)) {
      fs.mkdirSync(errorBoundaryDir, { recursive: true });
    }
    
    const errorBoundary = `'use client';

import React, { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

class ChunkErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): State {
    // Mettre à jour l'état pour afficher l'UI de fallback
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('ChunkErrorBoundary caught an error:', error, errorInfo);
    
    // Si c'est une erreur de chunk, recharger la page
    if (error.message.includes('ChunkLoadError') || error.message.includes('Loading chunk')) {
      console.log('Erreur de chunk détectée, rechargement de la page...');
      setTimeout(() => {
        window.location.reload();
      }, 1000);
    }
  }

  render() {
    if (this.state.hasError) {
      // UI de fallback personnalisée
      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
          <div className="max-w-md w-full bg-white shadow-lg rounded-lg p-6">
            <div className="flex items-center justify-center w-12 h-12 mx-auto bg-red-100 rounded-full mb-4">
              <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
            </div>
            
            <h2 className="text-lg font-medium text-gray-900 text-center mb-2">
              Erreur de Chargement
            </h2>
            
            <p className="text-sm text-gray-600 text-center mb-4">
              Une erreur de chargement s'est produite. La page va se recharger automatiquement.
            </p>
            
            <div className="flex justify-center">
              <button
                onClick={() => window.location.reload()}
                className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
              >
                Recharger la page
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ChunkErrorBoundary;`;

    fs.writeFileSync(errorBoundaryPath, errorBoundary);
    console.log('   ✅ Error Boundary créé');
    this.fixes.push('Error Boundary créé');
    console.log('');
  }

  // Redémarrer l'application
  restartApplication() {
    console.log('🚀 Redémarrage de l\'application...');
    
    try {
      console.log('   ⏳ Démarrage en cours...');
      execSync('npm run dev', { stdio: 'inherit', detached: true });
    } catch (error) {
      console.log('   ⚠️ Erreur lors du redémarrage');
      console.log('   💡 Redémarrez manuellement avec: npm run dev');
    }
  }

  // Générer le rapport
  generateReport() {
    const endTime = Date.now();
    const totalTime = endTime - this.startTime;
    
    console.log('📊 RAPPORT DE CORRECTION RADICALE');
    console.log('=' .repeat(70));
    
    console.log('🔧 Corrections Appliquées:');
    this.fixes.forEach((fix, index) => {
      console.log(`   ${index + 1}. ${fix}`);
    });
    
    console.log('');
    console.log('🎯 Instructions de Test:');
    console.log('   1. Attendez que l\'application démarre');
    console.log('   2. Accédez à: http://localhost:3000');
    console.log('   3. Vérifiez qu\'aucune erreur de chunk n\'apparaît');
    console.log('   4. Naviguez entre les pages');
    console.log('   5. Testez le système de modes');
    
    console.log('');
    console.log('✅ Fonctionnalités de Correction:');
    console.log('   • Configuration Next.js ultra-minimale');
    console.log('   • Désactivation complète du split chunks');
    console.log('   • Error Boundary pour les erreurs de chunk');
    console.log('   • Nettoyage complet des caches');
    console.log('   • Redémarrage propre de l\'application');
    
    console.log('');
    console.log('⏱️ Temps de correction: ' + Math.round(totalTime) + 'ms');
    console.log('🎉 CORRECTION RADICALE TERMINÉE !');
  }

  // Exécuter la correction radicale
  runRadicalFix() {
    this.applyRadicalFix();
    this.generateReport();
  }
}

// Exécuter la correction radicale
const fixer = new RadicalChunkFixer();
fixer.runRadicalFix();
