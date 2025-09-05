const https = require('https');

async function testAdminDirectAccess() {
  console.log('🔐 Test de l\'accès admin direct...');

  const url = 'https://afriquadis-bilan-express-nbhkrxlep-afriquadis-projects.vercel.app/admin-direct';
  
  const options = {
    hostname: 'afriquadis-bilan-express-nbhkrxlep-afriquadis-projects.vercel.app',
    port: 443,
    path: '/admin-direct',
    method: 'GET',
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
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
        
        if (res.statusCode === 200) {
          console.log('✅ Page admin-direct accessible !');
          console.log('📋 URL admin direct: https://afriquadis-bilan-express-nbhkrxlep-afriquadis-projects.vercel.app/admin-direct');
          console.log('🔑 Mot de passe admin: AFRIQUADIS2024');
        } else {
          console.log('❌ Page admin-direct non accessible');
          console.log('Response:', responseData.substring(0, 200) + '...');
        }
        
        resolve();
      });
    });

    req.on('error', (error) => {
      console.error('❌ Erreur de requête:', error);
      reject(error);
    });

    req.end();
  });
}

async function main() {
  try {
    await testAdminDirectAccess();
  } catch (error) {
    console.error('❌ Erreur lors du test:', error);
  }
}

main();
