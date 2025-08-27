// Test script pour vérifier l'authentification
const fetch = require('node-fetch');

async function testAuth() {
  try {
    console.log('🔐 Test de connexion admin...');
    
    // 1. Connexion
    const loginResponse = await fetch('http://localhost:3001/api/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: 'admin@afriquadis.com',
        password: 'admin123'
      })
    });
    
    const loginData = await loginResponse.json();
    console.log('✅ Connexion:', loginData.success ? 'Succès' : 'Échec');
    
    if (!loginData.success) {
      console.log('❌ Erreur de connexion:', loginData);
      return;
    }
    
    // 2. Récupérer les cookies
    const cookies = loginResponse.headers.get('set-cookie');
    console.log('🍪 Cookies reçus:', cookies ? 'Oui' : 'Non');
    
    // 3. Test API pathologies avec cookies
    const pathologiesResponse = await fetch('http://localhost:3001/api/admin/pathologies', {
      method: 'GET',
      headers: {
        'Cookie': cookies || '',
        'Content-Type': 'application/json'
      }
    });
    
    const pathologiesData = await pathologiesResponse.json();
    console.log('📊 API Pathologies:', pathologiesResponse.status, pathologiesData);
    
  } catch (error) {
    console.error('❌ Erreur:', error.message);
  }
}

testAuth();
