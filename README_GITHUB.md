# 🏥 AFRIQUADIS - Plateforme de Diagnostic IA

[![Deploy Status](https://github.com/[votre-username]/afriquadis-diagnostic-final/workflows/Deploy%20to%20Vercel/badge.svg)](https://github.com/[votre-username]/afriquadis-diagnostic-final/actions)
[![Next.js](https://img.shields.io/badge/Next.js-14-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)](https://www.typescriptlang.org/)
[![Prisma](https://img.shields.io/badge/Prisma-5-2D3748)](https://prisma.io/)

## 🌟 À Propos

AFRIQUADIS est une plateforme de diagnostic médical intelligent utilisant l'intelligence artificielle pour analyser les symptômes et fournir des recommandations personnalisées.

## ✨ Fonctionnalités

- 🔐 **Authentification sécurisée** avec JWT
- 👥 **Gestion des utilisateurs** et profils
- 🩺 **Diagnostic IA** en 3 étapes
- 🛡️ **Panneau d'administration** complet
- 📊 **Statistiques** en temps réel
- 📱 **Interface responsive** et moderne

## 🚀 Déploiement Automatique

Ce projet est configuré pour un déploiement automatique sur Vercel via GitHub Actions.

### 🔄 Workflow de Déploiement

1. **Push sur main/master** → Déclenche le déploiement
2. **Tests automatiques** → Validation du code
3. **Build de production** → Compilation optimisée
4. **Déploiement Vercel** → Mise en ligne automatique

### 📋 Prérequis

- Node.js 18+
- npm ou yarn
- Compte Vercel
- Repository GitHub

## 🛠️ Configuration

### 1. Variables d'Environnement

Configurez ces variables dans Vercel Dashboard :

```env
DATABASE_URL=your_database_url
JWT_SECRET=your_jwt_secret_key
NODE_ENV=production
```

### 2. Secrets GitHub

Ajoutez ces secrets dans GitHub Settings > Secrets :

- `VERCEL_TOKEN` : Token d'API Vercel
- `VERCEL_ORG_ID` : ID de votre organisation Vercel
- `VERCEL_PROJECT_ID` : ID de votre projet Vercel

### 3. Base de Données

Le projet utilise Prisma avec SQLite en développement et PostgreSQL en production.

## 📦 Installation Locale

```bash
# Cloner le repository
git clone https://github.com/[votre-username]/afriquadis-diagnostic-final.git
cd afriquadis-diagnostic-final

# Installer les dépendances
npm install

# Configurer la base de données
npx prisma generate
npx prisma db push

# Créer l'utilisateur admin
node scripts/seed-admin.js

# Démarrer en développement
npm run dev
```

## 🎯 Utilisation

### Accès Admin
- **URL** : `/admin`
- **Email** : `admin@afriquadis.com`
- **Mot de passe** : `admin123`

### Parcours Utilisateur
1. **Inscription** (`/`) → Créer un compte
2. **Connexion** (`/login`) → Se connecter
3. **Dashboard** (`/dashboard`) → Tableau de bord
4. **Diagnostic** (`/diagnostic`) → Analyse IA
5. **Compte** (`/account`) → Gestion du profil

## 🔧 Scripts Disponibles

```bash
npm run dev          # Développement
npm run build        # Build de production
npm run start        # Serveur de production
npm run lint         # Linting
npm test            # Tests
npm run deploy      # Déploiement manuel
```

## 📊 Monitoring

- **GitHub Actions** : Suivi des déploiements
- **Vercel Analytics** : Métriques de performance
- **Logs** : Monitoring des erreurs

## 🤝 Contribution

1. Fork le projet
2. Créer une branche feature (`git checkout -b feature/AmazingFeature`)
3. Commit les changements (`git commit -m 'Add AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrir une Pull Request

## 📄 Licence

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

## 🆘 Support

- **Issues** : [GitHub Issues](https://github.com/[votre-username]/afriquadis-diagnostic-final/issues)
- **Email** : support@afriquadis.com
- **Documentation** : [Wiki du projet](https://github.com/[votre-username]/afriquadis-diagnostic-final/wiki)

## 🎉 Remerciements

- [Next.js](https://nextjs.org/) - Framework React
- [Prisma](https://prisma.io/) - ORM moderne
- [Tailwind CSS](https://tailwindcss.com/) - Framework CSS
- [Vercel](https://vercel.com/) - Plateforme de déploiement

---

**Développé avec ❤️ pour AFRIQUADIS**