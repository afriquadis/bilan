# 🚀 Déploiement Manuel sur Vercel

## 📋 Guide de Déploiement Manuel

Si vous rencontrez des problèmes avec le déploiement automatique via GitHub, voici comment déployer manuellement sur Vercel.

## 🔧 Méthode 1 : Vercel CLI (Recommandé)

### 1. Installation de Vercel CLI

```bash
# Installer Vercel CLI globalement
npm install -g vercel

# Vérifier l'installation
vercel --version
```

### 2. Connexion à Vercel

```bash
# Se connecter à Vercel
vercel login

# Suivre les instructions dans le terminal
# Ouvrir le navigateur et autoriser l'accès
```

### 3. Déploiement

```bash
# Dans le dossier de votre projet
cd C:\Users\ASUS\Desktop\afriquadis-diagnostic-final

# Déploiement initial
vercel

# Déploiement en production
vercel --prod
```

### 4. Script PowerShell Automatique

```powershell
# Exécuter le script de déploiement
.\scripts\deploy-vercel.ps1
```

## 🌐 Méthode 2 : Vercel Dashboard

### 1. Connexion au Dashboard

1. Allez sur [vercel.com](https://vercel.com)
2. **Sign in** avec votre compte GitHub
3. **Dashboard** → **New Project**

### 2. Import du Projet

1. **"Import Git Repository"**
2. **Sélectionnez** : `afriquadis/-afriquadis-bilan-express`
3. **Framework Preset** : Next.js
4. **Root Directory** : `./` (par défaut)
5. **Build Command** : `npm run build`
6. **Output Directory** : `.next`

### 3. Configuration

1. **Project Name** : `afriquadis-diagnostic-final`
2. **Team** : Votre équipe (si applicable)
3. **Cliquez "Deploy"**

## 🔑 Configuration des Variables d'Environnement

### Variables Requises

Dans Vercel Dashboard > Settings > Environment Variables :

```env
DATABASE_URL=postgresql://username:password@host:port/database
JWT_SECRET=your-super-secret-jwt-key-for-production
NODE_ENV=production
```

### Comment Ajouter

1. **Vercel Dashboard** → Votre Projet → **Settings**
2. **Environment Variables** (menu gauche)
3. **Add New** pour chaque variable :
   - **Name** : `DATABASE_URL`
   - **Value** : Votre URL de base de données
   - **Environments** : Production, Preview, Development
4. **Save**

## 🗄️ Configuration de la Base de Données

### Option 1 : Vercel Postgres

1. **Vercel Dashboard** → **Storage**
2. **Create Database** → **Postgres**
3. **Nom** : `afriquadis-db`
4. **Région** : Choisir la plus proche
5. **Copier l'URL** de connexion
6. **Ajouter comme variable** `DATABASE_URL`

### Option 2 : Supabase

1. [supabase.com](https://supabase.com) → **New Project**
2. **Nom** : `afriquadis-production`
3. **Mot de passe** : Générer un mot de passe fort
4. **Settings** → **Database** → **Connection string**
5. **Copier l'URL** et l'ajouter comme `DATABASE_URL`

### Option 3 : Railway

1. [railway.app](https://railway.app) → **New Project**
2. **Database** → **PostgreSQL**
3. **Copier l'URL** de connexion
4. **Ajouter comme variable** `DATABASE_URL`

## 🧪 Test du Déploiement

### 1. Vérification de l'URL

Une fois déployé, vous obtiendrez une URL comme :
`https://afriquadis-diagnostic-final.vercel.app`

### 2. Tests Fonctionnels

1. **Page d'accueil** : Vérifier que l'inscription fonctionne
2. **Connexion** : Tester avec `admin@afriquadis.com` / `admin123`
3. **Dashboard** : Vérifier l'interface utilisateur
4. **Diagnostic** : Tester l'IA médicale
5. **Admin** : `https://votre-url.vercel.app/admin`

### 3. Tests de Performance

1. **Temps de chargement** : Vérifier la vitesse
2. **Responsive** : Tester sur mobile/tablette
3. **Fonctionnalités** : Toutes les features marchent

## 🔄 Mise à Jour de l'Application

### Via Vercel CLI

```bash
# Faire des modifications dans le code
# Puis redéployer
vercel --prod
```

### Via Vercel Dashboard

1. **Vercel Dashboard** → Votre Projet
2. **Deployments** → **Redeploy**
3. **Sélectionner la version** à redéployer

### Via GitHub (une fois le token corrigé)

```bash
# Modifier le code
git add .
git commit -m "✨ Nouvelle fonctionnalité"
git push origin main
# Déploiement automatique
```

## 🚨 Résolution de Problèmes

### Erreurs Communes

#### 1. **Build Failed**
- **Cause** : Erreur dans le code
- **Solution** : Vérifier les logs Vercel et corriger

#### 2. **Database Connection Error**
- **Cause** : URL de base de données incorrecte
- **Solution** : Vérifier la variable `DATABASE_URL`

#### 3. **Authentication Error**
- **Cause** : JWT_SECRET manquant
- **Solution** : Ajouter la variable `JWT_SECRET`

### Logs Utiles

```bash
# Logs Vercel CLI
vercel logs [deployment-url]

# Logs dans Vercel Dashboard
# Projet → Deployments → Cliquer sur un déploiement → View Function Logs
```

## 📊 Monitoring

### Vercel Analytics

1. **Vercel Dashboard** → Votre Projet → **Analytics**
2. **Métriques** : Visiteurs, pages vues, performance
3. **Erreurs** : Monitoring en temps réel

### Domaines Personnalisés

1. **Vercel Dashboard** → Votre Projet → **Settings** → **Domains**
2. **Add Domain** : Votre nom de domaine
3. **Configuration DNS** : Suivre les instructions

## 🎉 Félicitations !

Votre application AFRIQUADIS est maintenant déployée sur Vercel !

### 🔗 Liens Utiles

- **Application** : `https://votre-projet.vercel.app`
- **Vercel Dashboard** : `https://vercel.com/dashboard`
- **Documentation** : `VERCEL_UPDATE_GUIDE.md`

### 📱 Fonctionnalités Disponibles

- ✅ **Inscription/Connexion** : Système d'authentification
- ✅ **Diagnostic IA** : Analyse médicale intelligente
- ✅ **Panneau Admin** : Gestion complète
- ✅ **Interface Responsive** : Mobile et desktop
- ✅ **Base de Données** : Stockage sécurisé

---

**🚀 Votre AFRIQUADIS est maintenant en ligne et accessible au monde entier !**
