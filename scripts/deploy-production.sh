#!/bin/bash

echo "🚀 DÉPLOIEMENT PRODUCTION AFRIQUADIS"
echo "=================================="

# Couleurs pour les messages
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Fonction pour afficher les messages
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# 1. Vérifier les prérequis
print_status "Vérification des prérequis..."

# Vérifier Node.js
if ! command -v node &> /dev/null; then
    print_error "Node.js n'est pas installé"
    exit 1
fi

# Vérifier npm
if ! command -v npm &> /dev/null; then
    print_error "npm n'est pas installé"
    exit 1
fi

# Vérifier Vercel CLI
if ! command -v vercel &> /dev/null; then
    print_warning "Vercel CLI n'est pas installé. Installation..."
    npm install -g vercel
fi

print_success "Prérequis vérifiés"

# 2. Nettoyer les caches
print_status "Nettoyage des caches..."

rm -rf .next
rm -rf node_modules/.cache
rm -rf .vercel

print_success "Caches nettoyés"

# 3. Installer les dépendances
print_status "Installation des dépendances..."

npm install

if [ $? -ne 0 ]; then
    print_error "Erreur lors de l'installation des dépendances"
    exit 1
fi

print_success "Dépendances installées"

# 4. Générer Prisma
print_status "Génération du client Prisma..."

npx prisma generate

if [ $? -ne 0 ]; then
    print_error "Erreur lors de la génération Prisma"
    exit 1
fi

print_success "Client Prisma généré"

# 5. Finaliser la production
print_status "Finalisation de la production..."

node scripts/finalize-production.js

if [ $? -ne 0 ]; then
    print_error "Erreur lors de la finalisation"
    exit 1
fi

print_success "Production finalisée"

# 6. Build de production
print_status "Build de production..."

npm run build:vercel

if [ $? -ne 0 ]; then
    print_error "Erreur lors du build"
    exit 1
fi

print_success "Build terminé"

# 7. Déploiement sur Vercel
print_status "Déploiement sur Vercel..."

# Vérifier si on est déjà connecté à Vercel
if ! vercel whoami &> /dev/null; then
    print_warning "Connexion à Vercel requise"
    vercel login
fi

# Déployer
vercel --prod --yes

if [ $? -ne 0 ]; then
    print_error "Erreur lors du déploiement"
    exit 1
fi

print_success "Déploiement terminé"

# 8. Vérification post-déploiement
print_status "Vérification post-déploiement..."

# Attendre quelques secondes pour que le déploiement soit actif
sleep 10

# Récupérer l'URL de production
PRODUCTION_URL=$(vercel ls --json | jq -r '.[0].url')

if [ -z "$PRODUCTION_URL" ]; then
    print_warning "Impossible de récupérer l'URL de production"
else
    print_success "Application déployée sur: $PRODUCTION_URL"
fi

# 9. Tests de santé
print_status "Tests de santé..."

# Test de la page d'accueil
if curl -s -o /dev/null -w "%{http_code}" "$PRODUCTION_URL" | grep -q "200"; then
    print_success "Page d'accueil accessible"
else
    print_warning "Page d'accueil non accessible"
fi

# Test de l'API de santé
if curl -s -o /dev/null -w "%{http_code}" "$PRODUCTION_URL/api/health" | grep -q "200"; then
    print_success "API de santé accessible"
else
    print_warning "API de santé non accessible"
fi

echo ""
echo "🎉 DÉPLOIEMENT TERMINÉ AVEC SUCCÈS !"
echo "====================================="
echo ""
echo "📋 Informations importantes:"
echo "• URL de production: $PRODUCTION_URL"
echo "• Identifiants admin: admin@gmail.com / admin123"
echo "• Identifiants test: medecin@afriquadis.com / test123"
echo ""
echo "🔧 Prochaines étapes:"
echo "1. Vérifier les variables d'environnement sur Vercel"
echo "2. Configurer le domaine personnalisé"
echo "3. Tester toutes les fonctionnalités"
echo "4. Configurer les notifications d'erreur"
echo "5. Mettre en place les sauvegardes"
echo ""
echo "🚀 L'application AFRIQUADIS est maintenant en production !"
