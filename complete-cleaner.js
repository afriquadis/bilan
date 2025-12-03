#!/usr/bin/env node

/**
 * 🧹 AFRIQUADIS - NETTOYAGE COMPLET ET REDÉMARRAGE
 * Script pour nettoyer complètement et redémarrer l'application
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

class CompleteCleaner {
  constructor() {
    this.startTime = Date.now();
    this.cleanedItems = [];
  }

  // Nettoyage complet
  completeCleanup() {
    console.log('🧹 NETTOYAGE COMPLET AFRIQUADIS');
    console.log('=' .repeat(50));
    console.log(`⏰ Heure de début: ${new Date().toLocaleString()}`);
    console.log('');

    this.cleanNextCache();
    this.cleanNodeModulesCache();
    this.cleanTempFiles();
    this.cleanLogFiles();
    this.restartApplication();
  }

  // Nettoyer le cache Next.js
  cleanNextCache() {
    console.log('🔧 Nettoyage du cache Next.js...');
    
    const nextCachePath = path.join(process.cwd(), '.next');
    if (fs.existsSync(nextCachePath)) {
      try {
        fs.rmSync(nextCachePath, { recursive: true, force: true });
        console.log('   ✅ Cache Next.js supprimé');
        this.cleanedItems.push('Cache Next.js');
      } catch (error) {
        console.log('   ⚠️ Erreur lors de la suppression du cache Next.js');
      }
    } else {
      console.log('   ✅ Cache Next.js déjà propre');
    }
    console.log('');
  }

  // Nettoyer le cache Node.js
  cleanNodeModulesCache() {
    console.log('🔧 Nettoyage du cache Node.js...');
    
    try {
      execSync('npm cache clean --force', { stdio: 'pipe' });
      console.log('   ✅ Cache Node.js nettoyé');
      this.cleanedItems.push('Cache Node.js');
    } catch (error) {
      console.log('   ⚠️ Erreur lors du nettoyage du cache Node.js');
    }
    console.log('');
  }

  // Nettoyer les fichiers temporaires
  cleanTempFiles() {
    console.log('🔧 Nettoyage des fichiers temporaires...');
    
    const tempFiles = [
      '*.log',
      '*.tmp',
      'temp',
      'tmp',
      '.DS_Store',
      'Thumbs.db'
    ];

    tempFiles.forEach(pattern => {
      try {
        const files = fs.readdirSync(process.cwd());
        files.forEach(file => {
          if (file.match(pattern.replace('*', '.*'))) {
            const filePath = path.join(process.cwd(), file);
            if (fs.existsSync(filePath)) {
              fs.rmSync(filePath, { recursive: true, force: true });
              console.log(`   ✅ ${file} supprimé`);
              this.cleanedItems.push(file);
            }
          }
        });
      } catch (error) {
        // Ignorer les erreurs de lecture
      }
    });
    console.log('');
  }

  // Nettoyer les fichiers de log
  cleanLogFiles() {
    console.log('🔧 Nettoyage des fichiers de log...');
    
    const logFiles = [
      'npm-debug.log',
      'yarn-debug.log',
      'yarn-error.log',
      'lerna-debug.log'
    ];

    logFiles.forEach(logFile => {
      const logPath = path.join(process.cwd(), logFile);
      if (fs.existsSync(logPath)) {
        try {
          fs.rmSync(logPath, { force: true });
          console.log(`   ✅ ${logFile} supprimé`);
          this.cleanedItems.push(logFile);
        } catch (error) {
          console.log(`   ⚠️ Erreur lors de la suppression de ${logFile}`);
        }
      }
    });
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
    
    console.log('📊 RAPPORT DE NETTOYAGE');
    console.log('=' .repeat(50));
    
    console.log('🧹 Éléments Nettoyés:');
    if (this.cleanedItems.length === 0) {
      console.log('   ✅ Aucun élément à nettoyer');
    } else {
      this.cleanedItems.forEach((item, index) => {
        console.log(`   ${index + 1}. ${item}`);
      });
    }
    
    console.log('');
    console.log('🎯 Instructions:');
    console.log('   1. Attendez que l\'application démarre');
    console.log('   2. Accédez à: http://localhost:3000');
    console.log('   3. Testez le système de modes');
    console.log('   4. Vérifiez que l\'erreur de chunk est résolue');
    
    console.log('');
    console.log('⏱️ Temps de nettoyage: ' + Math.round(totalTime) + 'ms');
    console.log('🎉 NETTOYAGE TERMINÉ !');
  }

  // Exécuter le nettoyage complet
  runCompleteCleanup() {
    this.completeCleanup();
    this.generateReport();
  }
}

// Exécuter le nettoyage complet
const cleaner = new CompleteCleaner();
cleaner.runCompleteCleanup();
