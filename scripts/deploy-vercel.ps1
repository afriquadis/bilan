# Script PowerShell pour déployer sur Vercel
Write-Host "🚀 Déploiement AFRIQUADIS sur Vercel..." -ForegroundColor Green

# Vérifier si Vercel CLI est installé
try {
    $vercelVersion = vercel --version
    Write-Host "✅ Vercel CLI trouvé: $vercelVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ Vercel CLI non trouvé. Installation..." -ForegroundColor Yellow
    npm install -g vercel
    Write-Host "✅ Vercel CLI installé" -ForegroundColor Green
}

# Vérifier si l'utilisateur est connecté à Vercel
try {
    $vercelWhoami = vercel whoami
    Write-Host "✅ Connecté à Vercel en tant que: $vercelWhoami" -ForegroundColor Green
} catch {
    Write-Host "🔐 Connexion à Vercel requise..." -ForegroundColor Yellow
    vercel login
}

# Build de l'application
Write-Host "🏗️ Construction de l'application..." -ForegroundColor Yellow
npm run build

if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Erreur lors du build" -ForegroundColor Red
    exit 1
}

Write-Host "✅ Build réussi" -ForegroundColor Green

# Déploiement sur Vercel
Write-Host "🚀 Déploiement sur Vercel..." -ForegroundColor Yellow
vercel --prod

if ($LASTEXITCODE -eq 0) {
    Write-Host "🎉 Déploiement réussi!" -ForegroundColor Green
    Write-Host ""
    Write-Host "📋 Prochaines étapes :" -ForegroundColor Cyan
    Write-Host "   1. Vérifiez votre application sur Vercel Dashboard" -ForegroundColor White
    Write-Host "   2. Configurez les variables d'environnement si nécessaire" -ForegroundColor White
    Write-Host "   3. Testez toutes les fonctionnalités" -ForegroundColor White
    Write-Host ""
    Write-Host "🔗 Liens utiles :" -ForegroundColor Cyan
    Write-Host "   - Vercel Dashboard: https://vercel.com/dashboard" -ForegroundColor White
    Write-Host "   - Guide de mise à jour: VERCEL_UPDATE_GUIDE.md" -ForegroundColor White
} else {
    Write-Host "❌ Erreur lors du déploiement" -ForegroundColor Red
    Write-Host "Vérifiez les logs ci-dessus pour plus de détails" -ForegroundColor Yellow
}
