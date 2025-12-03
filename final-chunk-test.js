#!/usr/bin/env node

/**
 * 🎯 AFRIQUADIS - TEST FINAL DE CORRECTION DE L'ERREUR CHUNK
 * Script pour vérifier que toutes les corrections sont appliquées
 */

const http = require('http');
const fs = require('fs');
const path = require('path');
const { performance } = require('perf_hooks');

class FinalChunkTest {
  constructor() {
    this.baseUrl = 'http://localhost:3000';
    this.startTime = performance.now();
    this.testResults = [];
    this.corrections = [];
  }

  // Vérifier les corrections appliquées
  checkCorrections() {
    console.log('🔍 VÉRIFICATION DES CORRECTIONS APPLIQUÉES');
    console.log('=' .repeat(70));
    
    // Vérifier la configuration Next.js
    const nextConfigPath = path.join(process.cwd(), 'next.config.js');
    if (fs.existsSync(nextConfigPath)) {
      const config = fs.readFileSync(nextConfigPath, 'utf8');
      if (config.includes('splitChunks: false')) {
        console.log('✅ Configuration Next.js: splitChunks désactivé');
        this.corrections.push('splitChunks désactivé');
      } else {
        console.log('❌ Configuration Next.js: splitChunks non désactivé');
      }
      
      if (config.includes('reactStrictMode: false')) {
        console.log('✅ Configuration Next.js: reactStrictMode désactivé');
        this.corrections.push('reactStrictMode désactivé');
      } else {
        console.log('❌ Configuration Next.js: reactStrictMode non désactivé');
      }
    } else {
      console.log('❌ Configuration Next.js: fichier non trouvé');
    }
    
    // Vérifier l'Error Boundary
    const errorBoundaryPath = path.join(process.cwd(), 'src/components/ChunkErrorBoundary.tsx');
    if (fs.existsSync(errorBoundaryPath)) {
      console.log('✅ Error Boundary: ChunkErrorBoundary créé');
      this.corrections.push('ChunkErrorBoundary créé');
    } else {
      console.log('❌ Error Boundary: ChunkErrorBoundary non trouvé');
    }
    
    // Vérifier l'intégration dans le Layout
    const layoutPath = path.join(process.cwd(), 'src/components/Layout.tsx');
    if (fs.existsSync(layoutPath)) {
      const layout = fs.readFileSync(layoutPath, 'utf8');
      if (layout.includes('ChunkErrorBoundary')) {
        console.log('✅ Layout: ChunkErrorBoundary intégré');
        this.corrections.push('ChunkErrorBoundary intégré');
      } else {
        console.log('❌ Layout: ChunkErrorBoundary non intégré');
      }
    } else {
      console.log('❌ Layout: fichier non trouvé');
    }
    
    // Vérifier le cache .next
    const nextCachePath = path.join(process.cwd(), '.next');
    if (!fs.existsSync(nextCachePath)) {
      console.log('✅ Cache: .next supprimé');
      this.corrections.push('Cache .next supprimé');
    } else {
      console.log('⚠️ Cache: .next existe encore');
    }
    
    console.log('');
  }

  // Tester une page avec détection d'erreur de chunk
  async testPageForChunkError(path, name) {
    return new Promise((resolve) => {
      const startTime = performance.now();
      const url = `${this.baseUrl}${path}`;
      
      const req = http.get(url, (res) => {
        const endTime = performance.now();
        const responseTime = endTime - startTime;
        
        let data = '';
        res.on('data', (chunk) => {
          data += chunk;
        });
        
        res.on('end', () => {
          // Vérifier la présence d'erreurs de chunk
          const hasChunkError = data.includes('ChunkLoadError') || 
                               data.includes('Loading chunk') ||
                               data.includes('chunk failed');
          
          // Vérifier la présence de l'Error Boundary
          const hasErrorBoundary = data.includes('ChunkErrorBoundary') || 
                                  data.includes('Erreur de Chargement');
          
          const result = {
            name,
            path,
            status: 'SUCCESS',
            statusCode: res.statusCode,
            responseTime: Math.round(responseTime),
            hasChunkError,
            hasErrorBoundary,
            contentLength: data.length,
            isHealthy: !hasChunkError && res.statusCode === 200
          };
          
          this.testResults.push(result);
          resolve(result);
        });
      });
      
      req.on('error', (err) => {
        const result = {
          name,
          path,
          status: 'ERROR',
          error: err.message,
          responseTime: Math.round(performance.now() - startTime),
          hasChunkError: false,
          hasErrorBoundary: false,
          isHealthy: false
        };
        
        this.testResults.push(result);
        resolve(result);
      });
      
      req.setTimeout(20000, () => {
        req.destroy();
        const result = {
          name,
          path,
          status: 'TIMEOUT',
          responseTime: Math.round(performance.now() - startTime),
          hasChunkError: false,
          hasErrorBoundary: false,
          isHealthy: false
        };
        
        this.testResults.push(result);
        resolve(result);
      });
    });
  }

  // Afficher le résultat d'un test
  displayResult(result) {
    const statusIcon = result.status === 'SUCCESS' ? '✅' : '❌';
    const chunkIcon = result.hasChunkError ? '❌' : '✅';
    const boundaryIcon = result.hasErrorBoundary ? '✅' : '⚠️';
    const healthIcon = result.isHealthy ? '🎉' : '⚠️';
    
    console.log(`${statusIcon} ${result.name}:`);
    console.log(`   📊 Status: ${result.status}`);
    if (result.statusCode) {
      console.log(`   📊 Code: ${result.statusCode}`);
    }
    console.log(`   ⚡ Temps: ${result.responseTime}ms`);
    console.log(`   🔧 Chunk Error: ${chunkIcon} ${result.hasChunkError ? 'DÉTECTÉ' : 'AUCUN'}`);
    console.log(`   🛡️ Error Boundary: ${boundaryIcon} ${result.hasErrorBoundary ? 'PRÉSENT' : 'MANQUANT'}`);
    console.log(`   🏥 Santé: ${healthIcon} ${result.isHealthy ? 'EXCELLENTE' : 'PROBLÈME'}`);
    if (result.contentLength) {
      console.log(`   📦 Taille: ${result.contentLength} bytes`);
    }
    if (result.error) {
      console.log(`   ❌ Erreur: ${result.error}`);
    }
    console.log('');
  }

  // Exécuter tous les tests
  async runFinalTests() {
    console.log('🎯 AFRIQUADIS - TEST FINAL DE CORRECTION DE L\'ERREUR CHUNK');
    console.log('=' .repeat(70));
    console.log(`⏰ Heure de début: ${new Date().toLocaleString()}`);
    console.log('');

    // Vérifier les corrections
    this.checkCorrections();

    const pages = [
      { path: '/', name: 'Page d\'accueil' },
      { path: '/test-modes', name: 'Page de test des modes' },
      { path: '/social', name: 'Réseau Social AFRIQUADIS' }
    ];

    console.log('🔍 Test final de correction de l\'erreur ChunkLoadError...');
    console.log('');

    for (const page of pages) {
      console.log(`⏳ Test de ${page.name}...`);
      const result = await this.testPageForChunkError(page.path, page.name);
      this.displayResult(result);
      
      // Pause entre les tests
      await new Promise(resolve => setTimeout(resolve, 3000));
    }

    this.generateFinalReport();
  }

  // Générer le rapport final
  generateFinalReport() {
    const endTime = performance.now();
    const totalTime = endTime - this.startTime;
    
    const successfulTests = this.testResults.filter(r => r.status === 'SUCCESS');
    const healthyTests = this.testResults.filter(r => r.isHealthy);
    const chunkErrorTests = this.testResults.filter(r => r.hasChunkError);
    const errorBoundaryTests = this.testResults.filter(r => r.hasErrorBoundary);
    
    console.log('📊 RAPPORT FINAL DE CORRECTION');
    console.log('=' .repeat(70));
    
    console.log('🔧 Corrections Appliquées:');
    this.corrections.forEach((correction, index) => {
      console.log(`   ${index + 1}. ${correction}`);
    });
    
    console.log('');
    console.log('📈 Statistiques de Test:');
    console.log(`   ✅ Tests Réussis: ${successfulTests.length}/${this.testResults.length}`);
    console.log(`   🏥 Tests Sains: ${healthyTests.length}/${this.testResults.length}`);
    console.log(`   ❌ Erreurs de Chunk: ${chunkErrorTests.length}/${this.testResults.length}`);
    console.log(`   🛡️ Error Boundaries: ${errorBoundaryTests.length}/${this.testResults.length}`);
    console.log(`   ⏱️ Temps Total: ${Math.round(totalTime)}ms`);
    console.log('');

    console.log('🎯 ÉVALUATION FINALE:');
    const successRate = (successfulTests.length / this.testResults.length) * 100;
    const healthRate = (healthyTests.length / this.testResults.length) * 100;
    const chunkErrorRate = (chunkErrorTests.length / this.testResults.length) * 100;
    
    if (chunkErrorRate === 0 && healthRate >= 80 && this.corrections.length >= 4) {
      console.log('   🎉 GRADE: A+ - CORRECTION COMPLÈTE ET DÉFINITIVE');
      console.log('   🚀 Évaluation: ERREUR CHUNK DÉFINITIVEMENT RÉSOLUE !');
    } else if (chunkErrorRate <= 20 && healthRate >= 60 && this.corrections.length >= 3) {
      console.log('   ✅ GRADE: A - CORRECTION MAJORITAIRE');
      console.log('   👍 Évaluation: CORRECTION EFFICACE !');
    } else if (chunkErrorRate <= 40 && healthRate >= 40) {
      console.log('   ⚠️ GRADE: B - CORRECTION PARTIELLE');
      console.log('   🔧 Évaluation: AMÉLIORATIONS NÉCESSAIRES');
    } else {
      console.log('   ❌ GRADE: C - CORRECTION INSUFFISANTE');
      console.log('   🔧 Évaluation: CORRECTIONS URGENTES NÉCESSAIRES');
    }
    
    console.log('');
    console.log('🎯 INSTRUCTIONS DE TEST MANUEL:');
    console.log('   1. Ouvrez votre navigateur');
    console.log('   2. Allez sur: http://localhost:3000');
    console.log('   3. Vérifiez qu\'aucune erreur de chunk n\'apparaît');
    console.log('   4. Si une erreur apparaît, l\'Error Boundary devrait la gérer');
    console.log('   5. Naviguez entre les différentes pages');
    console.log('   6. Testez le système de modes');
    
    console.log('');
    console.log('✅ FONCTIONNALITÉS DE CORRECTION:');
    console.log('   • Configuration Next.js ultra-minimale');
    console.log('   • Désactivation complète du split chunks');
    console.log('   • Error Boundary spécialisé pour les erreurs de chunk');
    console.log('   • Nettoyage complet des caches');
    console.log('   • Redémarrage propre de l\'application');
    
    console.log('');
    console.log('⏱️ Temps de test: ' + Math.round(totalTime) + 'ms');
    console.log('🎉 TEST FINAL TERMINÉ !');
  }
}

// Exécuter les tests finaux
const tester = new FinalChunkTest();
tester.runFinalTests().catch(console.error);
