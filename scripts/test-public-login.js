const https = require('https');

async function testPublicLogin() {
  console.log('🔐 Test de connexion via la route publique...');

  const url = 'https://afriquadis-bilan-express-nbhkrxlep-afriquadis-projects.vercel.app/api/public/login';
  
  const data = JSON.stringify({
    email: 'admin@gmail.com',
    password: 'admin123'
  });

  const options = {
    hostname: 'afriquadis-bilan-express-nbhkrxlep-afriquadis-projects.vercel.app',
    port: 443,
    path: '/api/public/login',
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
            console.log('✅ Connexion réussie via la route publique !');
            console.log('Token:', response.token ? 'Présent' : 'Absent');
            console.log('User:', response.user);
          } else {
            console.log('❌ Échec de la connexion via la route publique');
            console.log('Erreur:', response.error);
          }
        } catch (e) {
          console.log('❌ Erreur parsing response:', e);
          console.log('Raw response:', responseData.substring(0, 200) + '...');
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

async function main() {
  try {
    await testPublicLogin();
  } catch (error) {
    console.error('❌ Erreur lors du test:', error);
  }
}

main();
