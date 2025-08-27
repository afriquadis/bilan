# Script PowerShell pour configurer GitHub et le déploiement automatique
Write-Host "🚀 Configuration GitHub pour AFRIQUADIS..." -ForegroundColor Green

# Vérifier si Git est initialisé
if (-not (Test-Path ".git")) {
    Write-Host "📁 Initialisation de Git..." -ForegroundColor Yellow
    git init
    git add .
    git commit -m "🎉 Initial commit: AFRIQUADIS Diagnostic Platform"
    Write-Host "✅ Git initialisé" -ForegroundColor Green
} else {
    Write-Host "✅ Git déjà initialisé" -ForegroundColor Green
}

Write-Host ""
Write-Host "📝 Veuillez créer un nouveau repository sur GitHub :" -ForegroundColor Cyan
Write-Host "   1. Allez sur https://github.com/new" -ForegroundColor White
Write-Host "   2. Nom: afriquadis-diagnostic-final" -ForegroundColor White
Write-Host "   3. Description: AFRIQUADIS - Plateforme de Diagnostic IA" -ForegroundColor White
Write-Host "   4. Public ou Private (selon votre choix)" -ForegroundColor White
Write-Host "   5. Ne pas initialiser avec README, .gitignore, ou licence" -ForegroundColor White
Write-Host ""

$repoUrl = Read-Host "Entrez l'URL de votre repository GitHub (ex: https://github.com/username/afriquadis-diagnostic-final.git)"

if ([string]::IsNullOrEmpty($repoUrl)) {
    Write-Host "❌ URL du repository requise" -ForegroundColor Red
    exit 1
}

# Ajouter le remote origin
Write-Host "🔗 Ajout du remote GitHub..." -ForegroundColor Yellow
git remote add origin $repoUrl

# Push vers GitHub
Write-Host "📤 Push vers GitHub..." -ForegroundColor Yellow
git branch -M main
git push -u origin main

Write-Host ""
Write-Host "🎉 Repository GitHub configuré!" -ForegroundColor Green
Write-Host ""
Write-Host "📋 Prochaines étapes :" -ForegroundColor Cyan
Write-Host "   1. Configurez les secrets GitHub :" -ForegroundColor White
Write-Host "      - VERCEL_TOKEN" -ForegroundColor Gray
Write-Host "      - VERCEL_ORG_ID" -ForegroundColor Gray
Write-Host "      - VERCEL_PROJECT_ID" -ForegroundColor Gray
Write-Host ""
Write-Host "   2. Connectez votre projet à Vercel :" -ForegroundColor White
Write-Host "      - Allez sur https://vercel.com/new" -ForegroundColor Gray
Write-Host "      - Importez votre repository GitHub" -ForegroundColor Gray
Write-Host "      - Configurez les variables d'environnement" -ForegroundColor Gray
Write-Host ""
Write-Host "   3. Testez le déploiement automatique :" -ForegroundColor White
Write-Host "      - Faites un commit et push" -ForegroundColor Gray
Write-Host "      - Vérifiez GitHub Actions" -ForegroundColor Gray
Write-Host "      - Vérifiez Vercel Dashboard" -ForegroundColor Gray
Write-Host ""
Write-Host "🔗 Liens utiles :" -ForegroundColor Cyan
Write-Host "   - Repository: $repoUrl" -ForegroundColor White
Write-Host "   - GitHub Actions: $repoUrl/actions" -ForegroundColor White
Write-Host "   - Vercel Dashboard: https://vercel.com/dashboard" -ForegroundColor White
