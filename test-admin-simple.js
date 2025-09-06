const http = require('http');

function testAdminSimple() {
  console.log('🔐 Test de la page admin-simple...');
  
  const options = {
    hostname: 'localhost',
    port: 3000,
    path: '/admin-simple',
    method: 'GET'
  };

  const req = http.request(options, (res) => {
    console.log(`📡 Status: ${res.statusCode}`);
    
    if (res.statusCode === 200) {
      console.log('✅ Page admin-simple accessible !');
      console.log('📋 URL locale: http://localhost:3000/admin-simple');
      console.log('🔑 Mot de passe test: admin123');
    } else {
      console.log('❌ Page admin-simple non accessible');
    }
  });

  req.on('error', (error) => {
    console.log('❌ Erreur:', error.message);
    console.log('💡 Assurez-vous que l\'application est démarrée avec: npm run dev');
  });

  req.end();
}

testAdminSimple();
