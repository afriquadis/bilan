const fs = require('fs');
const path = require('path');

// Créer une image de test simple (1x1 pixel PNG)
function createTestImage() {
  // PNG minimal 1x1 pixel (base64)
  const testImageBase64 = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==';
  const buffer = Buffer.from(testImageBase64, 'base64');
  
  const testImagePath = path.join(__dirname, 'test-image.png');
  fs.writeFileSync(testImagePath, buffer);
  
  console.log('✅ Image de test créée:', testImagePath);
  return testImagePath;
}

// Test de l'API d'upload
async function testUpload() {
  try {
    console.log('🧪 Test de l\'API d\'upload...');
    
    // Créer une image de test
    const testImagePath = createTestImage();
    
    // Lire l'image
    const imageBuffer = fs.readFileSync(testImagePath);
    
    // Créer FormData
    const FormData = require('form-data');
    const form = new FormData();
    form.append('file', imageBuffer, {
      filename: 'test-image.png',
      contentType: 'image/png'
    });
    
    // URL de l'API
    const apiUrl = 'https://afriquadis-bilan-express-1p12n2qxm-afriquadis-projects.vercel.app/api/upload';
    
    console.log('📤 Envoi de la requête à:', apiUrl);
    
    // Envoyer la requête
    const response = await fetch(apiUrl, {
      method: 'POST',
      body: form,
      headers: {
        ...form.getHeaders(),
        'Authorization': 'Bearer test-token' // Token de test
      }
    });
    
    const result = await response.json();
    
    console.log('📊 Réponse du serveur:');
    console.log('Status:', response.status);
    console.log('Headers:', Object.fromEntries(response.headers.entries()));
    console.log('Body:', JSON.stringify(result, null, 2));
    
    if (response.ok) {
      console.log('✅ Test d\'upload réussi !');
    } else {
      console.log('❌ Test d\'upload échoué');
    }
    
    // Nettoyer
    fs.unlinkSync(testImagePath);
    
  } catch (error) {
    console.error('💥 Erreur lors du test:', error);
  }
}

// Exécuter le test
testUpload()
  .then(() => {
    console.log('\n✨ Test terminé !');
    process.exit(0);
  })
  .catch((error) => {
    console.error('\n💥 Erreur fatale:', error);
    process.exit(1);
  });
