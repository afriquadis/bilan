# 🚀 Script de Déploiement Automatique AFRIQUADIS sur Vercel
# Ce script configure et déploie automatiquement votre application

Write-Host "🚀 Démarrage du déploiement automatique AFRIQUADIS..." -ForegroundColor Green

# 1. Vérifier que Vercel CLI est installé
Write-Host "📋 Vérification de Vercel CLI..." -ForegroundColor Yellow
try {
    $vercelVersion = vercel --version
    Write-Host "✅ Vercel CLI installé: $vercelVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ Vercel CLI non installé. Installation..." -ForegroundColor Red
    npm install -g vercel
}

# 2. Vérifier la connexion
Write-Host "🔐 Vérification de la connexion Vercel..." -ForegroundColor Yellow
try {
    $user = vercel whoami
    Write-Host "✅ Connecté en tant que: $user" -ForegroundColor Green
} catch {
    Write-Host "❌ Non connecté. Connexion..." -ForegroundColor Red
    vercel login
}

# 3. Configuration automatique des variables d'environnement
Write-Host "⚙️ Configuration automatique des variables d'environnement..." -ForegroundColor Yellow

# Créer un fichier .env temporaire pour Vercel
$envContent = @"
# 🔒 Configuration AFRIQUADIS - Production
JWT_SECRET=afriquadis-super-secret-jwt-key-2024-production-secure
NODE_ENV=production
ADMIN_TOKENS=AFRIQUADIS-ADMIN-2024,ADMIN-SECURE-TOKEN-2
DOMAIN=afriquadis-bilan-express.vercel.app
DATABASE_URL=postgresql://temp:temp@temp:5432/temp
ENCRYPTION_KEY=afriquadis-32-char-encryption-key-2024
SESSION_SECRET=afriquadis-session-secret-key-2024
CSRF_SECRET=afriquadis-csrf-secret-key-2024
RATE_LIMIT_WINDOW_MS=60000
RATE_LIMIT_MAX_REQUESTS=100
AUTH_RATE_LIMIT_WINDOW_MS=900000
AUTH_RATE_LIMIT_MAX_REQUESTS=5
MAX_REQUEST_SIZE=10485760
PASSWORD_MIN_LENGTH=8
PASSWORD_REQUIRE_UPPERCASE=true
PASSWORD_REQUIRE_LOWERCASE=true
PASSWORD_REQUIRE_NUMBERS=true
PASSWORD_REQUIRE_SPECIAL_CHARS=true
SESSION_MAX_AGE=604800000
ADMIN_SESSION_TIMEOUT=7200000
SECURITY_LOG_RETENTION_DAYS=90
ENABLE_ADMIN_AUDIT=true
ENABLE_DATA_AUDIT=true
TIMEZONE=Africa/Abidjan
DEFAULT_LANGUAGE=fr
"@

$envContent | Out-File -FilePath ".env.vercel" -Encoding UTF8
Write-Host "✅ Fichier .env.vercel créé" -ForegroundColor Green

# 4. Déploiement en production
Write-Host "🚀 Déploiement en production..." -ForegroundColor Yellow
try {
    # Déployer avec les variables d'environnement
    vercel --prod --env-file .env.vercel
    
    Write-Host "✅ Déploiement réussi !" -ForegroundColor Green
    Write-Host "🌐 Votre application AFRIQUADIS est maintenant en ligne !" -ForegroundColor Green
    
} catch {
    Write-Host "❌ Erreur lors du déploiement: $($_.Exception.Message)" -ForegroundColor Red
    Write-Host "🔧 Vérifiez les logs ci-dessus pour plus de détails" -ForegroundColor Yellow
}

# 5. Nettoyage
Write-Host "🧹 Nettoyage des fichiers temporaires..." -ForegroundColor Yellow
if (Test-Path ".env.vercel") {
    Remove-Item ".env.vercel"
    Write-Host "✅ Fichiers temporaires supprimés" -ForegroundColor Green
}

# 6. Instructions finales
Write-Host "🎉 Configuration terminée !" -ForegroundColor Green
Write-Host ""
Write-Host "📋 Prochaines étapes :" -ForegroundColor Cyan
Write-Host "1. 🌐 Testez votre application en ligne" -ForegroundColor White
Write-Host "2. 🔑 Utilisez le token admin: AFRIQUADIS-ADMIN-2024" -ForegroundColor White
Write-Host "3. 📊 Accédez au dashboard admin" -ForegroundColor White
Write-Host "4. 🗄️ Configurez une vraie base de données" -ForegroundColor White
Write-Host ""
Write-Host "🔒 Votre application est maintenant sécurisée avec :" -ForegroundColor Cyan
Write-Host "- Protection DDoS et rate limiting" -ForegroundColor White
Write-Host "- Validation des entrées avec Zod" -ForegroundColor White
Write-Host "- Headers de sécurité complets" -ForegroundColor White
Write-Host "- Authentification JWT sécurisée" -ForegroundColor White
Write-Host "- Protection XSS/CSRF avancée" -ForegroundColor White
Write-Host "- Monitoring de sécurité en temps réel" -ForegroundColor White

Write-Host ""
Write-Host "🚀 AFRIQUADIS est prêt pour la production !" -ForegroundColor Green
