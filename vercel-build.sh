#!/bin/bash

# Script de build pour Vercel
echo "🚀 Début du build Vercel..."

# Nettoyer les fichiers Prisma
echo "🧹 Nettoyage des fichiers Prisma..."
rm -rf src/generated/prisma
rm -rf .prisma

# Installer les dépendances
echo "📦 Installation des dépendances..."
npm install

# Build de l'application
echo "🔨 Build de l'application..."
npm run build

echo "✅ Build terminé avec succès!"
