#!/usr/bin/env node

/**
 * 🔍 AFRIQUADIS - MONITORING DE COMPILATION EN TEMPS RÉEL
 * Script pour surveiller la compilation et les performances
 */

const http = require('http');
const { performance } = require('perf_hooks');

class CompilationMonitor {
  constructor() {
    this.baseUrl = 'http://localhost:3000';
    this.startTime = performance.now();
    this.attempts = 0;
    this.maxAttempts = 30; // 30 tentatives sur 5 minutes
  }

  // Vérifier si l'application répond
  async checkApplicationStatus() {
    return new Promise((resolve) => {
      const startTime = performance.now();
      
      const req = http.get(this.baseUrl, (res) => {
        const endTime = performance.now();
        const responseTime = endTime - startTime;
        
        resolve({
          status: 'READY',
          statusCode: res.statusCode,
          responseTime: Math.round(responseTime),
          timestamp: new Date().toLocaleString()
        });
      });
      
      req.on('error', (err) => {
        resolve({
          status: 'COMPILING',
          error: err.message,
          timestamp: new Date().toLocaleString()
        });
      });
      
      req.setTimeout(2000, () => {
        req.destroy();
        resolve({
          status: 'TIMEOUT',
          timestamp: new Date().toLocaleString()
        });
      });
    });
  }

  // Surveiller la compilation
  async monitorCompilation() {
    console.log('🔍 AFRIQUADIS - MONITORING DE COMPILATION');
    console.log('=' .repeat(60));
    console.log(`⏰ Heure de début: ${new Date().toLocaleString()}`);
    console.log('');

    while (this.attempts < this.maxAttempts) {
      this.attempts++;
      const currentTime = performance.now();
      const elapsedTime = Math.round((currentTime - this.startTime) / 1000);
      
      console.log(`⏳ Tentative ${this.attempts}/${this.maxAttempts} (${elapsedTime}s écoulés)...`);
      
      const status = await this.checkApplicationStatus();
      
      if (status.status === 'READY') {
        console.log('');
        console.log('🎉 APPLICATION PRÊTE !');
        console.log('=' .repeat(60));
        console.log(`✅ Status: ${status.status}`);
        console.log(`📊 Code: ${status.statusCode}`);
        console.log(`⚡ Temps de réponse: ${status.responseTime}ms`);
        console.log(`⏰ Heure: ${status.timestamp}`);
        console.log(`⏱️ Temps total de compilation: ${elapsedTime}s`);
        
        // Évaluer les performances
        this.evaluatePerformance(status, elapsedTime);
        return true;
      } else {
        console.log(`   🔄 Status: ${status.status}`);
        if (status.error) {
          console.log(`   ❌ Erreur: ${status.error}`);
        }
        console.log(`   ⏰ ${status.timestamp}`);
        console.log('');
        
        // Attendre avant la prochaine tentative
        await new Promise(resolve => setTimeout(resolve, 10000)); // 10 secondes
      }
    }
    
    console.log('');
    console.log('⚠️ TIMEOUT DE COMPILATION');
    console.log('=' .repeat(60));
    console.log('L\'application prend plus de temps que prévu pour compiler.');
    console.log('Cela peut être dû à:');
    console.log('   - Première compilation (plus lente)');
    console.log('   - Optimisations en cours');
    console.log('   - Ressources système limitées');
    console.log('');
    console.log('💡 Recommandations:');
    console.log('   1. Attendre encore quelques minutes');
    console.log('   2. Vérifier les ressources système');
    console.log('   3. Redémarrer si nécessaire');
    
    return false;
  }

  // Évaluer les performances
  evaluatePerformance(status, compilationTime) {
    console.log('');
    console.log('📊 ÉVALUATION DES PERFORMANCES');
    console.log('=' .repeat(60));
    
    // Évaluer le temps de compilation
    let compilationGrade;
    if (compilationTime < 30) {
      compilationGrade = 'A+ - EXCELLENT';
    } else if (compilationTime < 60) {
      compilationGrade = 'A - TRÈS BON';
    } else if (compilationTime < 120) {
      compilationGrade = 'B+ - BON';
    } else {
      compilationGrade = 'B - MOYEN';
    }
    
    // Évaluer le temps de réponse
    let responseGrade;
    if (status.responseTime < 200) {
      responseGrade = 'A+ - EXCEPTIONNEL';
    } else if (status.responseTime < 500) {
      responseGrade = 'A - EXCELLENT';
    } else if (status.responseTime < 1000) {
      responseGrade = 'B+ - TRÈS BON';
    } else {
      responseGrade = 'B - BON';
    }
    
    console.log(`⏱️ Temps de Compilation: ${compilationTime}s (${compilationGrade})`);
    console.log(`⚡ Temps de Réponse: ${status.responseTime}ms (${responseGrade})`);
    console.log('');
    
    // Conclusion
    if (compilationTime < 60 && status.responseTime < 500) {
      console.log('🏆 CONCLUSION: OPTIMISATIONS RÉUSSIES !');
      console.log('   L\'application Afriquadis est maintenant');
      console.log('   beaucoup plus rapide et performante.');
    } else if (compilationTime < 120 && status.responseTime < 1000) {
      console.log('✅ CONCLUSION: OPTIMISATIONS EFFICACES !');
      console.log('   L\'application fonctionne bien avec');
      console.log('   des performances améliorées.');
    } else {
      console.log('⚠️ CONCLUSION: OPTIMISATIONS PARTIELLES');
      console.log('   L\'application fonctionne mais pourrait');
      console.log('   bénéficier d\'optimisations supplémentaires.');
    }
    
    console.log('');
    console.log('🎯 PROCHAINES ÉTAPES:');
    console.log('   1. Tester les différentes pages');
    console.log('   2. Vérifier le dashboard des performances');
    console.log('   3. Profiter de l\'application optimisée !');
  }
}

// Exécuter le monitoring
const monitor = new CompilationMonitor();
monitor.monitorCompilation().catch(console.error);
