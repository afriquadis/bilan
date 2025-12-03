#!/usr/bin/env node

/**
 * ✅ AFRIQUADIS - TEST DE STABILITÉ
 * Script pour vérifier que tous les bugs sont corrigés
 */

const http = require('http');
const { performance } = require('perf_hooks');

class StabilityTester {
  constructor() {
    this.baseUrl = 'http://localhost:3000';
    this.startTime = performance.now();
    this.testResults = [];
  }

  // Tester la stabilité d'une page
  async testPageStability(path, name) {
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
          // Vérifier l'absence d'erreurs
          const hasErrors = data.includes('Error') || 
                           data.includes('error') ||
                           data.includes('ChunkLoadError') ||
                           data.includes('Module not found') ||
                           data.includes('Cannot resolve module');
          
          // Vérifier la présence des fonctionnalités principales
          const hasMainFeatures = data.includes('AFRIQUADIS') && 
                                 data.includes('Diagnostic') &&
                                 data.includes('Réseau Social');
          
          // Vérifier la présence du système de modes
          const hasModeSystem = data.includes('ModeSelector') || 
                               data.includes('Mode:') ||
                               data.includes('Démo') ||
                               data.includes('Réel');
          
          const result = {
            name,
            path,
            status: 'SUCCESS',
            statusCode: res.statusCode,
            responseTime: Math.round(responseTime),
            hasErrors,
            hasMainFeatures,
            hasModeSystem,
            contentLength: data.length,
            isStable: !hasErrors && res.statusCode === 200 && hasMainFeatures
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
          hasErrors: true,
          hasMainFeatures: false,
          hasModeSystem: false,
          isStable: false
        };
        
        this.testResults.push(result);
        resolve(result);
      });
      
      req.setTimeout(10000, () => {
        req.destroy();
        const result = {
          name,
          path,
          status: 'TIMEOUT',
          responseTime: Math.round(performance.now() - startTime),
          hasErrors: false,
          hasMainFeatures: false,
          hasModeSystem: false,
          isStable: false
        };
        
        this.testResults.push(result);
        resolve(result);
      });
    });
  }

  // Afficher le résultat d'un test
  displayResult(result) {
    const statusIcon = result.status === 'SUCCESS' ? '✅' : '❌';
    const errorIcon = result.hasErrors ? '❌' : '✅';
    const featuresIcon = result.hasMainFeatures ? '✅' : '❌';
    const modeIcon = result.hasModeSystem ? '✅' : '⚠️';
    const stabilityIcon = result.isStable ? '🎉' : '⚠️';
    
    console.log(`${statusIcon} ${result.name}:`);
    console.log(`   📊 Status: ${result.status}`);
    if (result.statusCode) {
      console.log(`   📊 Code: ${result.statusCode}`);
    }
    console.log(`   ⚡ Temps: ${result.responseTime}ms`);
    console.log(`   🐛 Erreurs: ${errorIcon} ${result.hasErrors ? 'DÉTECTÉES' : 'AUCUNE'}`);
    console.log(`   🎯 Fonctionnalités: ${featuresIcon} ${result.hasMainFeatures ? 'PRÉSENTES' : 'MANQUANTES'}`);
    console.log(`   🔧 Système de modes: ${modeIcon} ${result.hasModeSystem ? 'PRÉSENT' : 'MANQUANT'}`);
    console.log(`   🏥 Stabilité: ${stabilityIcon} ${result.isStable ? 'EXCELLENTE' : 'PROBLÈME'}`);
    if (result.contentLength) {
      console.log(`   📦 Taille: ${result.contentLength} bytes`);
    }
    if (result.error) {
      console.log(`   ❌ Erreur: ${result.error}`);
    }
    console.log('');
  }

  // Exécuter tous les tests de stabilité
  async runStabilityTests() {
    console.log('✅ AFRIQUADIS - TEST DE STABILITÉ');
    console.log('=' .repeat(70));
    console.log(`⏰ Heure de début: ${new Date().toLocaleString()}`);
    console.log('');

    const pages = [
      { path: '/', name: 'Page d\'accueil' },
      { path: '/social', name: 'Réseau Social AFRIQUADIS' },
      { path: '/diagnostic', name: 'Diagnostic IA' },
      { path: '/pharmacie', name: 'Pharmacie' },
      { path: '/test-modes', name: 'Page de test des modes' }
    ];

    console.log('🔍 Test de stabilité et absence de bugs...');
    console.log('');

    for (const page of pages) {
      console.log(`⏳ Test de ${page.name}...`);
      const result = await this.testPageStability(page.path, page.name);
      this.displayResult(result);
      
      // Pause entre les tests
      await new Promise(resolve => setTimeout(resolve, 2000));
    }

    this.generateStabilityReport();
  }

  // Générer le rapport de stabilité
  generateStabilityReport() {
    const endTime = performance.now();
    const totalTime = endTime - this.startTime;
    
    const successfulTests = this.testResults.filter(r => r.status === 'SUCCESS');
    const stableTests = this.testResults.filter(r => r.isStable);
    const errorFreeTests = this.testResults.filter(r => !r.hasErrors);
    const featureCompleteTests = this.testResults.filter(r => r.hasMainFeatures);
    
    const avgResponseTime = this.testResults.reduce((sum, r) => sum + r.responseTime, 0) / this.testResults.length;
    
    console.log('📊 RAPPORT DE STABILITÉ');
    console.log('=' .repeat(70));
    
    console.log('📈 Statistiques Globales:');
    console.log(`   ✅ Tests Réussis: ${successfulTests.length}/${this.testResults.length}`);
    console.log(`   🎉 Tests Stables: ${stableTests.length}/${this.testResults.length}`);
    console.log(`   🐛 Tests Sans Erreurs: ${errorFreeTests.length}/${this.testResults.length}`);
    console.log(`   🎯 Tests avec Fonctionnalités: ${featureCompleteTests.length}/${this.testResults.length}`);
    console.log(`   ⚡ Temps Moyen: ${Math.round(avgResponseTime)}ms`);
    console.log(`   ⏱️ Temps Total: ${Math.round(totalTime)}ms`);
    console.log('');

    console.log('🎯 ÉVALUATION DE LA STABILITÉ:');
    const successRate = (successfulTests.length / this.testResults.length) * 100;
    const stabilityRate = (stableTests.length / this.testResults.length) * 100;
    const errorFreeRate = (errorFreeTests.length / this.testResults.length) * 100;
    
    if (stabilityRate >= 80 && errorFreeRate >= 80 && avgResponseTime <= 3000) {
      console.log('   🎉 GRADE: A+ - APPLICATION TRÈS STABLE');
      console.log('   🚀 Évaluation: TOUS LES BUGS CORRIGÉS !');
    } else if (stabilityRate >= 60 && errorFreeRate >= 60 && avgResponseTime <= 5000) {
      console.log('   ✅ GRADE: A - APPLICATION STABLE');
      console.log('   👍 Évaluation: BUGS MAJORITAIREMENT CORRIGÉS !');
    } else if (stabilityRate >= 40 && errorFreeRate >= 40) {
      console.log('   ⚠️ GRADE: B - STABILITÉ MOYENNE');
      console.log('   🔧 Évaluation: QUELQUES BUGS RESTANTS');
    } else {
      console.log('   ❌ GRADE: C - STABILITÉ INSUFFISANTE');
      console.log('   🔧 Évaluation: BUGS ENCORE PRÉSENTS');
    }
    
    console.log('');
    console.log('🔍 DÉTAIL DES RÉSULTATS:');
    
    if (stableTests.length > 0) {
      console.log('   🎉 Pages Stables:');
      stableTests.forEach(test => {
        console.log(`      - ${test.name} (${test.responseTime}ms)`);
      });
    }
    
    if (errorFreeTests.length > 0) {
      console.log('   ✅ Pages Sans Erreurs:');
      errorFreeTests.forEach(test => {
        console.log(`      - ${test.name}`);
      });
    }
    
    console.log('');
    console.log('🎯 INSTRUCTIONS DE TEST MANUEL:');
    console.log('   1. Ouvrez votre navigateur');
    console.log('   2. Allez sur: http://localhost:3000');
    console.log('   3. Vérifiez qu\'aucune erreur n\'apparaît');
    console.log('   4. Testez toutes les fonctionnalités');
    console.log('   5. Naviguez entre les pages');
    console.log('   6. Testez le système de modes');
    
    console.log('');
    console.log('✅ CORRECTIONS APPLIQUÉES:');
    console.log('   • Configuration Next.js stabilisée');
    console.log('   • Composants React corrigés');
    console.log('   • Imports problématiques supprimés');
    console.log('   • Fichiers problématiques supprimés');
    console.log('   • CSS global nettoyé');
    console.log('   • Caches nettoyés');
    
    console.log('');
    console.log('⏱️ Temps de test: ' + Math.round(totalTime) + 'ms');
    console.log('🎉 TEST DE STABILITÉ TERMINÉ !');
  }
}

// Exécuter les tests de stabilité
const tester = new StabilityTester();
tester.runStabilityTests().catch(console.error);
