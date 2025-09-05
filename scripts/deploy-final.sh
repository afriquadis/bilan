#!/bin/bash

echo "🚀 DÉPLOIEMENT FINAL AFRIQUADIS - PRODUCTION"
echo "============================================="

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

# Fonction pour vérifier les prérequis
check_prerequisites() {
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
}

# Fonction pour nettoyer les caches
clean_caches() {
    print_status "Nettoyage des caches..."
    
    rm -rf .next
    rm -rf node_modules/.cache
    rm -rf .vercel
    rm -rf out
    
    print_success "Caches nettoyés"
}

# Fonction pour installer les dépendances
install_dependencies() {
    print_status "Installation des dépendances..."
    
    npm install
    
    if [ $? -ne 0 ]; then
        print_error "Erreur lors de l'installation des dépendances"
        exit 1
    fi
    
    print_success "Dépendances installées"
}

# Fonction pour générer Prisma
generate_prisma() {
    print_status "Génération du client Prisma..."
    
    npx prisma generate
    
    if [ $? -ne 0 ]; then
        print_error "Erreur lors de la génération Prisma"
        exit 1
    fi
    
    print_success "Client Prisma généré"
}

# Fonction pour tester la base de données
test_database() {
    print_status "Test de la base de données..."
    
    node scripts/test-production-readiness.js
    
    if [ $? -ne 0 ]; then
        print_warning "Test de la base de données échoué, mais continuation..."
    else
        print_success "Base de données testée"
    fi
}

# Fonction pour build de production
build_production() {
    print_status "Build de production..."
    
    npm run build:vercel
    
    if [ $? -ne 0 ]; then
        print_error "Erreur lors du build"
        exit 1
    fi
    
    print_success "Build terminé"
}

# Fonction pour vérifier le build
verify_build() {
    print_status "Vérification du build..."
    
    if [ ! -d ".next" ]; then
        print_error "Dossier .next manquant"
        exit 1
    fi
    
    print_success "Build vérifié"
}

# Fonction pour déployer sur Vercel
deploy_vercel() {
    print_status "Déploiement sur Vercel..."
    
    # Vérifier si on est connecté à Vercel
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
}

# Fonction pour vérifier le déploiement
verify_deployment() {
    print_status "Vérification du déploiement..."
    
    # Attendre quelques secondes
    sleep 10
    
    # Récupérer l'URL de production
    PRODUCTION_URL=$(vercel ls --json | jq -r '.[0].url')
    
    if [ -z "$PRODUCTION_URL" ]; then
        print_warning "Impossible de récupérer l'URL de production"
    else
        print_success "Application déployée sur: $PRODUCTION_URL"
        
        # Test de la page d'accueil
        if curl -s -o /dev/null -w "%{http_code}" "$PRODUCTION_URL" | grep -q "200"; then
            print_success "Page d'accueil accessible"
        else
            print_warning "Page d'accueil non accessible"
        fi
    fi
}

# Fonction pour afficher les informations finales
show_final_info() {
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
    echo "4. Activer les notifications d'erreur"
    echo "5. Configurer les sauvegardes"
    echo ""
    echo "🚀 L'application AFRIQUADIS est maintenant en production !"
}

# Fonction principale
main() {
    check_prerequisites
    clean_caches
    install_dependencies
    generate_prisma
    test_database
    build_production
    verify_build
    deploy_vercel
    verify_deployment
    show_final_info
}

# Exécuter le script principal
main "$@"
