const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 Building AFRIQUADIS for Android...\n');

try {
  // 1. Build Next.js
  console.log('📦 Step 1: Building Next.js application...');
  execSync('npm run build', { stdio: 'inherit' });

  // 2. Créer le dossier out si nécessaire (pour export statique)
  const outDir = path.join(process.cwd(), 'out');
  if (!fs.existsSync(outDir)) {
    console.log('📁 Creating out directory...');
    fs.mkdirSync(outDir, { recursive: true });
    
    // Copier les fichiers publics
    const publicDir = path.join(process.cwd(), 'public');
    if (fs.existsSync(publicDir)) {
      execSync(`xcopy "${publicDir}" "${outDir}\\public\\" /E /I /Y`, { stdio: 'inherit' });
    }
    
    // Créer un index.html de base pour Capacitor
    const indexHtml = `
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>AFRIQUADIS</title>
  <meta http-equiv="refresh" content="0; url=http://localhost:3000">
</head>
<body>
  <script>
    // En production, remplacez par votre URL de déploiement
    window.location.href = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
  </script>
  <p>Chargement de l'application AFRIQUADIS...</p>
</body>
</html>
    `.trim();
    
    fs.writeFileSync(path.join(outDir, 'index.html'), indexHtml);
  }

  // 3. Sync Capacitor
  console.log('\n🔄 Step 2: Syncing Capacitor...');
  execSync('npx cap sync android', { stdio: 'inherit' });

  console.log('\n✅ Build completed successfully!');
  console.log('\n📱 Next steps:');
  console.log('   1. Run: npm run android:open');
  console.log('   2. In Android Studio: Build → Build APK(s)');
  console.log('   3. Find your APK in: android/app/build/outputs/apk/');
  console.log('\n💡 Tip: For production, deploy your Next.js app and update capacitor.config.ts with your URL');
  
} catch (error) {
  console.error('\n❌ Build failed:', error.message);
  process.exit(1);
}

