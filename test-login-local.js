const http = require('http');

async function testLocalLogin() {
  console.log('🔐 Test de connexion locale...');
  
  const data = JSON.stringify({
    email: 'admin@gmail.com',
    password: 'admin123'
  });

  const options = {
    hostname: 'localhost',
    port: 3000,
    path: '/api/auth/login',
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Content-Length': data.length
    }
  };

  return new Promise((resolve, reject) => {
    const req = http.request(options, (res) => {
      let responseData = '';

      res.on('data', (chunk) => {
        responseData += chunk;
      });

      res.on('end', () => {
        console.log(`📡 Status: ${res.statusCode}`);
        
        try {
          const response = JSON.parse(responseData);
          console.log('📡 Response:', response);
          
          if (res.statusCode === 200) {
            console.log('✅ Connexion locale réussie !');
            console.log('Token:', response.token ? 'Présent' : 'Absent');
            console.log('User:', response.user);
          } else {
            console.log('❌ Échec de la connexion locale');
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
    await testLocalLogin();
  } catch (error) {
    console.error('❌ Erreur lors du test:', error);
  }
}

main();
