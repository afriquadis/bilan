#!/usr/bin/env node

/**
 * 🔍 AFRIQUADIS - TEST DE CORRECTION DE L'ERREUR CHUNK
 * Script pour vérifier que l'erreur ChunkLoadError est résolue
 */

const http = require('http');
const { performance } = require('perf_hooks');

class ChunkErrorTester {
  constructor() {
    this.baseUrl = 'http://localhost:3000';
    this.startTime = performance.now();
    this.testResults = [];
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
          
          // Vérifier la présence du système de modes
          const hasModeSystem = data.includes('ModeProvider') || 
                               data.includes('useMode') || 
                               data.includes('ModeSelector');
          
          const result = {
            name,
            path,
            status: 'SUCCESS',
            statusCode: res.statusCode,
            responseTime: Math.round(responseTime),
            hasChunkError,
            hasModeSystem,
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
          hasModeSystem: false,
          isHealthy: false
        };
        
        this.testResults.push(result);
        resolve(result);
      });
      
      req.setTimeout(15000, () => {
        req.destroy();
        const result = {
          name,
          path,
          status: 'TIMEOUT',
          responseTime: Math.round(performance.now() - startTime),
          hasChunkError: false,
          hasModeSystem: false,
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
    const modeIcon = result.hasModeSystem ? '✅' : '⚠️';
    const healthIcon = result.isHealthy ? '🎉' : '⚠️';
    
    console.log(`${statusIcon} ${result.name}:`);
    console.log(`   📊 Status: ${result.status}`);
    if (result.statusCode) {
      console.log(`   📊 Code: ${result.statusCode}`);
    }
    console.log(`   ⚡ Temps: ${result.responseTime}ms`);
    console.log(`   🔧 Chunk Error: ${chunkIcon} ${result.hasChunkError ? 'DÉTECTÉ' : 'AUCUN'}`);
    console.log(`   🎯 Système de modes: ${modeIcon} ${result.hasModeSystem ? 'PRÉSENT' : 'MANQUANT'}`);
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
  async runChunkErrorTests() {
    console.log('🔍 AFRIQUADIS - TEST DE CORRECTION DE L\'ERREUR CHUNK');
    console.log('=' .repeat(70));
    console.log(`⏰ Heure de début: ${new Date().toLocaleString()}`);
    console.log('');

    const pages = [
      { path: '/', name: 'Page d\'accueil' },
      { path: '/test-modes', name: 'Page de test des modes' },
      { path: '/social', name: 'Réseau Social AFRIQUADIS' },
      { path: '/diagnostic', name: 'Diagnostic IA' },
      { path: '/pharmacie', name: 'Pharmacie' }
    ];

    console.log('🔍 Test de correction de l\'erreur ChunkLoadError...');
    console.log('');

    for (const page of pages) {
      console.log(`⏳ Test de ${page.name}...`);
      const result = await this.testPageForChunkError(page.path, page.name);
      this.displayResult(result);
      
      // Pause entre les tests
      await new Promise(resolve => setTimeout(resolve, 2000));
    }

    this.generateChunkErrorReport();
  }

  // Générer le rapport de test
  generateChunkErrorReport() {
    const endTime = performance.now();
    const totalTime = endTime - this.startTime;
    
    const successfulTests = this.testResults.filter(r => r.status === 'SUCCESS');
    const healthyTests = this.testResults.filter(r => r.isHealthy);
    const chunkErrorTests = this.testResults.filter(r => r.hasChunkError);
    const modeSystemTests = this.testResults.filter(r => r.hasModeSystem);
    
    console.log('📊 RAPPORT DE CORRECTION DE L\'ERREUR CHUNK');
    console.log('=' .repeat(70));
    
    console.log('📈 Statistiques Globales:');
    console.log(`   ✅ Tests Réussis: ${successfulTests.length}/${this.testResults.length}`);
    console.log(`   🏥 Tests Sains: ${healthyTests.length}/${this.testResults.length}`);
    console.log(`   ❌ Erreurs de Chunk: ${chunkErrorTests.length}/${this.testResults.length}`);
    console.log(`   🎯 Système de Modes: ${modeSystemTests.length}/${this.testResults.length}`);
    console.log(`   ⏱️ Temps Total: ${Math.round(totalTime)}ms`);
    console.log('');

    console.log('🎯 ÉVALUATION DE LA CORRECTION:');
    const successRate = (successfulTests.length / this.testResults.length) * 100;
    const healthRate = (healthyTests.length / this.testResults.length) * 100;
    const chunkErrorRate = (chunkErrorTests.length / this.testResults.length) * 100;
    
    if (chunkErrorRate === 0 && healthRate >= 80) {
      console.log('   🎉 GRADE: A+ - ERREUR CHUNK COMPLÈTEMENT RÉSOLUE');
      console.log('   🚀 Évaluation: CORRECTION RÉUSSIE !');
    } else if (chunkErrorRate <= 20 && healthRate >= 60) {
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
    console.log('🔍 DÉTAIL DES RÉSULTATS:');
    
    if (healthyTests.length > 0) {
      console.log('   ✅ Pages Saines:');
      healthyTests.forEach(test => {
        console.log(`      - ${test.name} (${test.responseTime}ms)`);
      });
    }
    
    if (chunkErrorTests.length > 0) {
      console.log('   ❌ Pages avec Erreurs de Chunk:');
      chunkErrorTests.forEach(test => {
        console.log(`      - ${test.name}`);
      });
    }
    
    console.log('');
    console.log('🎯 INSTRUCTIONS DE TEST MANUEL:');
    console.log('   1. Ouvrez votre navigateur');
    console.log('   2. Allez sur: http://localhost:3000');
    console.log('   3. Vérifiez qu\'aucune erreur de chunk n\'apparaît');
    console.log('   4. Testez le système de modes');
    console.log('   5. Naviguez entre les différentes pages');
    
    console.log('');
    console.log('⏱️ Temps de test: ' + Math.round(totalTime) + 'ms');
    console.log('🎉 TEST DE CORRECTION TERMINÉ !');
  }
}

// Exécuter les tests
const tester = new ChunkErrorTester();
tester.runChunkErrorTests().catch(console.error);
