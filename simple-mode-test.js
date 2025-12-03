#!/usr/bin/env node

/**
 * 🧪 AFRIQUADIS - TEST SIMPLE DU SYSTÈME DE MODES
 * Script pour tester rapidement le système de modes
 */

const http = require('http');
const { performance } = require('perf_hooks');

class SimpleModeTester {
  constructor() {
    this.baseUrl = 'http://localhost:3000';
    this.startTime = performance.now();
  }

  // Tester une page
  async testPage(path, name) {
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
          // Vérifier si le système de modes est présent
          const hasModeSystem = data.includes('ModeProvider') || 
                               data.includes('useMode') || 
                               data.includes('ModeSelector') ||
                               data.includes('ModeStatus');
          
          resolve({
            name,
            path,
            status: 'SUCCESS',
            statusCode: res.statusCode,
            responseTime: Math.round(responseTime),
            hasModeSystem,
            contentLength: data.length
          });
        });
      });
      
      req.on('error', (err) => {
        resolve({
          name,
          path,
          status: 'ERROR',
          error: err.message,
          responseTime: Math.round(performance.now() - startTime),
          hasModeSystem: false
        });
      });
      
      req.setTimeout(10000, () => {
        req.destroy();
        resolve({
          name,
          path,
          status: 'TIMEOUT',
          responseTime: Math.round(performance.now() - startTime),
          hasModeSystem: false
        });
      });
    });
  }

  // Afficher le résultat d'un test
  displayResult(result) {
    const statusIcon = result.status === 'SUCCESS' ? '✅' : '❌';
    const modeIcon = result.hasModeSystem ? '🎯' : '⚠️';
    
    console.log(`${statusIcon} ${result.name}:`);
    console.log(`   📊 Status: ${result.status}`);
    if (result.statusCode) {
      console.log(`   📊 Code: ${result.statusCode}`);
    }
    console.log(`   ⚡ Temps: ${result.responseTime}ms`);
    console.log(`   🎯 Système de modes: ${modeIcon} ${result.hasModeSystem ? 'PRÉSENT' : 'MANQUANT'}`);
    if (result.contentLength) {
      console.log(`   📦 Taille: ${result.contentLength} bytes`);
    }
    if (result.error) {
      console.log(`   ❌ Erreur: ${result.error}`);
    }
    console.log('');
  }

  // Tester le système de modes
  async testModeSystem() {
    console.log('🧪 AFRIQUADIS - TEST SIMPLE DU SYSTÈME DE MODES');
    console.log('=' .repeat(60));
    console.log(`⏰ Heure de début: ${new Date().toLocaleString()}`);
    console.log('');

    const pages = [
      { path: '/', name: 'Page d\'accueil' },
      { path: '/test-modes', name: 'Page de test des modes' }
    ];

    console.log('🔍 Test du système de modes...');
    console.log('');

    for (const page of pages) {
      console.log(`⏳ Test de ${page.name}...`);
      const result = await this.testPage(page.path, page.name);
      this.displayResult(result);
      
      // Pause entre les tests
      await new Promise(resolve => setTimeout(resolve, 2000));
    }

    this.generateTestReport();
  }

  // Générer le rapport de test
  generateTestReport() {
    const endTime = performance.now();
    const totalTime = endTime - this.startTime;
    
    console.log('📊 RAPPORT DE TEST DU SYSTÈME DE MODES');
    console.log('=' .repeat(60));
    
    console.log('🎯 Instructions de Test Manuel:');
    console.log('   1. Ouvrez votre navigateur');
    console.log('   2. Allez sur: http://localhost:3000');
    console.log('   3. Cherchez le sélecteur de mode en haut à droite');
    console.log('   4. Cliquez pour basculer entre "Démo" et "Réel"');
    console.log('   5. Vérifiez que les couleurs changent');
    console.log('   6. Rechargez la page pour tester la persistance');
    console.log('');
    
    console.log('🔧 Si le système ne fonctionne pas:');
    console.log('   1. Vérifiez la console du navigateur pour les erreurs');
    console.log('   2. Assurez-vous que l\'application est compilée');
    console.log('   3. Redémarrez l\'application si nécessaire');
    console.log('');
    
    console.log('⏱️ Temps de test: ' + Math.round(totalTime) + 'ms');
    console.log('🎉 TEST TERMINÉ !');
  }
}

// Exécuter le test
const tester = new SimpleModeTester();
tester.testModeSystem().catch(console.error);
