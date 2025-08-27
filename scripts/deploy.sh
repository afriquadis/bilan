#!/bin/bash

# Script de déploiement automatique pour AFRIQUADIS
echo "🚀 Déploiement de AFRIQUADIS..."

# Vérifier que nous sommes sur la branche main
CURRENT_BRANCH=$(git branch --show-current)
if [ "$CURRENT_BRANCH" != "main" ] && [ "$CURRENT_BRANCH" != "master" ]; then
    echo "❌ Erreur: Vous devez être sur la branche main pour déployer"
    exit 1
fi

# Vérifier que le working directory est clean
if [ -n "$(git status --porcelain)" ]; then
    echo "❌ Erreur: Il y a des modifications non commitées"
    echo "Veuillez commiter vos changements avant de déployer"
    exit 1
fi

echo "✅ Branche et working directory OK"

# Installer les dépendances
echo "📦 Installation des dépendances..."
npm ci

# Générer le client Prisma
echo "🔧 Génération du client Prisma..."
npx prisma generate

# Construire l'application
echo "🏗️ Construction de l'application..."
npm run build

# Tests (optionnel)
if [ -f "package.json" ] && grep -q '"test"' package.json; then
    echo "🧪 Exécution des tests..."
    npm test
fi

echo "✅ Build réussi!"

# Push vers GitHub (déclenchera le déploiement automatique)
echo "📤 Push vers GitHub..."
git push origin $CURRENT_BRANCH

echo "🎉 Déploiement initié!"
echo "📊 Suivez le déploiement sur:"
echo "   - GitHub Actions: https://github.com/[votre-username]/afriquadis-diagnostic-final/actions"
echo "   - Vercel Dashboard: https://vercel.com/dashboard"
