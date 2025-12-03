#!/bin/bash

# Script de nettoyage pour AFRIQUADIS
echo "🧹 Nettoyage des caches et fichiers temporaires..."

# Nettoyer les caches Next.js
echo "📦 Nettoyage du cache Next.js..."
rm -rf .next
rm -rf out
rm -rf dist

# Nettoyer les caches Node.js
echo "🟢 Nettoyage du cache Node.js..."
rm -rf node_modules/.cache
npm cache clean --force

# Nettoyer les fichiers temporaires
echo "🗑️ Nettoyage des fichiers temporaires..."
rm -rf temp
rm -rf tmp
rm -rf *.log
rm -rf *.tmp

# Nettoyer les caches du système
echo "💾 Nettoyage des caches système..."
if command -v yarn &> /dev/null; then
    yarn cache clean
fi

echo "✅ Nettoyage terminé !"
echo "🚀 Vous pouvez maintenant relancer l'application avec de meilleures performances."