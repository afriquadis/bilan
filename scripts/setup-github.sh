#!/bin/bash

# Script pour configurer GitHub et le déploiement automatique
echo "🚀 Configuration GitHub pour AFRIQUADIS..."

# Vérifier si Git est initialisé
if [ ! -d ".git" ]; then
    echo "📁 Initialisation de Git..."
    git init
    git add .
    git commit -m "🎉 Initial commit: AFRIQUADIS Diagnostic Platform"
    echo "✅ Git initialisé"
else
    echo "✅ Git déjà initialisé"
fi

# Demander l'URL du repository GitHub
echo ""
echo "📝 Veuillez créer un nouveau repository sur GitHub :"
echo "   1. Allez sur https://github.com/new"
echo "   2. Nom: afriquadis-diagnostic-final"
echo "   3. Description: AFRIQUADIS - Plateforme de Diagnostic IA"
echo "   4. Public ou Private (selon votre choix)"
echo "   5. Ne pas initialiser avec README, .gitignore, ou licence"
echo ""
read -p "Entrez l'URL de votre repository GitHub (ex: https://github.com/username/afriquadis-diagnostic-final.git): " REPO_URL

if [ -z "$REPO_URL" ]; then
    echo "❌ URL du repository requise"
    exit 1
fi

# Ajouter le remote origin
echo "🔗 Ajout du remote GitHub..."
git remote add origin $REPO_URL

# Push vers GitHub
echo "📤 Push vers GitHub..."
git branch -M main
git push -u origin main

echo ""
echo "🎉 Repository GitHub configuré!"
echo ""
echo "📋 Prochaines étapes :"
echo "   1. Configurez les secrets GitHub :"
echo "      - VERCEL_TOKEN"
echo "      - VERCEL_ORG_ID" 
echo "      - VERCEL_PROJECT_ID"
echo ""
echo "   2. Connectez votre projet à Vercel :"
echo "      - Allez sur https://vercel.com/new"
echo "      - Importez votre repository GitHub"
echo "      - Configurez les variables d'environnement"
echo ""
echo "   3. Testez le déploiement automatique :"
echo "      - Faites un commit et push"
echo "      - Vérifiez GitHub Actions"
echo "      - Vérifiez Vercel Dashboard"
echo ""
echo "🔗 Liens utiles :"
echo "   - Repository: $REPO_URL"
echo "   - GitHub Actions: $REPO_URL/actions"
echo "   - Vercel Dashboard: https://vercel.com/dashboard"
