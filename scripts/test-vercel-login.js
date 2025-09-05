const https = require('https');

async function testVercelLogin() {
  console.log('🔐 Test de connexion sur Vercel...');

  const url = 'https://afriquadis-bilan-express-68vawwp9g-afriquadis-projects.vercel.app/api/auth/login';
  
  const data = JSON.stringify({
    email: 'admin@gmail.com',
    password: 'admin123'
  });

  const options = {
    hostname: 'afriquadis-bilan-express-68vawwp9g-afriquadis-projects.vercel.app',
    port: 443,
    path: '/api/auth/login',
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Content-Length': data.length
    }
  };

  return new Promise((resolve, reject) => {
    const req = https.request(options, (res) => {
      let responseData = '';

      res.on('data', (chunk) => {
        responseData += chunk;
      });

      res.on('end', () => {
        console.log(`📡 Status: ${res.statusCode}`);
        console.log(`📡 Headers:`, res.headers);
        
        try {
          const response = JSON.parse(responseData);
          console.log('📡 Response:', response);
          
          if (res.statusCode === 200) {
            console.log('✅ Connexion réussie sur Vercel !');
            console.log('Token:', response.token ? 'Présent' : 'Absent');
            console.log('User:', response.user);
          } else {
            console.log('❌ Échec de la connexion sur Vercel');
            console.log('Erreur:', response.error);
          }
        } catch (e) {
          console.log('❌ Erreur parsing response:', e);
          console.log('Raw response:', responseData);
        }
        
        resolve();
      });
    });

    req.on('error', (error) => {
      console.error('❌ Erreur de requête:', error);
      reject(error);
    });

    req.write(data);
    req.end();
  });
}

// Test de réinitialisation du rate limiting
async function testResetRateLimit() {
  console.log('\n🔄 Test de réinitialisation du rate limiting...');

  const url = 'https://afriquadis-bilan-express-68vawwp9g-afriquadis-projects.vercel.app/api/auth/reset-rate-limit';
  
  const options = {
    hostname: 'afriquadis-bilan-express-68vawwp9g-afriquadis-projects.vercel.app',
    port: 443,
    path: '/api/auth/reset-rate-limit',
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Content-Length': '0'
    }
  };

  return new Promise((resolve, reject) => {
    const req = https.request(options, (res) => {
      let responseData = '';

      res.on('data', (chunk) => {
        responseData += chunk;
      });

      res.on('end', () => {
        console.log(`📡 Reset Status: ${res.statusCode}`);
        
        try {
          const response = JSON.parse(responseData);
          console.log('📡 Reset Response:', response);
          
          if (res.statusCode === 200) {
            console.log('✅ Rate limiting réinitialisé sur Vercel !');
          } else {
            console.log('❌ Échec de la réinitialisation');
          }
        } catch (e) {
          console.log('❌ Erreur parsing reset response:', e);
          console.log('Raw reset response:', responseData);
        }
        
        resolve();
      });
    });

    req.on('error', (error) => {
      console.error('❌ Erreur de requête reset:', error);
      reject(error);
    });

    req.end();
  });
}

async function main() {
  try {
    await testResetRateLimit();
    await new Promise(resolve => setTimeout(resolve, 2000)); // Attendre 2 secondes
    await testVercelLogin();
  } catch (error) {
    console.error('❌ Erreur lors des tests:', error);
  }
}

main();
