# 🚀 Guide de Déploiement Automatique - AFRIQUADIS

## 📋 Vue d'ensemble

Ce guide vous explique comment configurer le déploiement automatique de votre application AFRIQUADIS sur GitHub et Vercel.

## 🎯 Objectif

Configurer un système de déploiement automatique qui :
- ✅ Déploie automatiquement à chaque push sur `main`
- ✅ Exécute des tests avant le déploiement
- ✅ Build l'application en production
- ✅ Déploie sur Vercel avec les bonnes variables d'environnement

## 🔧 Configuration GitHub

### 1. Créer un Repository GitHub

1. Allez sur [GitHub](https://github.com/new)
2. Nom : `afriquadis-diagnostic-final`
3. Description : `AFRIQUADIS - Plateforme de Diagnostic IA`
4. Public ou Private (selon votre choix)
5. **Ne pas** initialiser avec README, .gitignore, ou licence

### 2. Connecter votre Projet Local

```bash
# Ajouter le remote GitHub
git remote add origin https://github.com/[votre-username]/afriquadis-diagnostic-final.git

# Push vers GitHub
git branch -M main
git push -u origin main
```

## 🔑 Configuration Vercel

### 1. Créer un Compte Vercel

1. Allez sur [Vercel](https://vercel.com/signup)
2. Connectez-vous avec votre compte GitHub
3. Importez votre repository `afriquadis-diagnostic-final`

### 2. Configuration du Projet

- **Framework Preset** : Next.js
- **Root Directory** : `./` (par défaut)
- **Build Command** : `npm run build`
- **Output Directory** : `.next` (par défaut)

### 3. Variables d'Environnement

Ajoutez ces variables dans Vercel Dashboard > Settings > Environment Variables :

```env
DATABASE_URL=postgresql://username:password@host:port/database
JWT_SECRET=your-super-secret-jwt-key-for-production
NODE_ENV=production
```

## 🔐 Secrets GitHub

Ajoutez ces secrets dans GitHub > Settings > Secrets and variables > Actions :

### Secrets Requis

1. **VERCEL_TOKEN**
   - Allez sur Vercel > Settings > Tokens
   - Créez un nouveau token
   - Copiez le token et ajoutez-le comme secret

2. **VERCEL_ORG_ID**
   - Allez sur Vercel > Settings > General
   - Copiez l'ID de votre équipe/organisation

3. **VERCEL_PROJECT_ID**
   - Allez sur votre projet Vercel > Settings > General
   - Copiez l'ID du projet

## 🗄️ Base de Données de Production

### Option 1: Vercel Postgres (Recommandé)

1. Allez sur Vercel Dashboard
2. Cliquez sur "Storage" > "Create Database"
3. Choisissez "Postgres"
4. Configurez votre base de données
5. Copiez l'URL de connexion

### Option 2: Supabase (Alternative)

1. Créez un compte sur [Supabase](https://supabase.com)
2. Créez un nouveau projet
3. Allez dans Settings > Database
4. Copiez l'URL de connexion

### Option 3: Railway (Alternative)

1. Créez un compte sur [Railway](https://railway.app)
2. Créez un nouveau projet
3. Ajoutez une base de données PostgreSQL
4. Copiez l'URL de connexion

## 🔄 Workflow de Déploiement

### Déclencheurs Automatiques

Le déploiement se déclenche automatiquement :
- ✅ Push sur la branche `main`
- ✅ Pull Request vers `main`
- ✅ Push de tags (optionnel)

### Étapes du Workflow

1. **Checkout** : Récupération du code
2. **Setup Node.js** : Installation de Node.js 18
3. **Install Dependencies** : `npm ci`
4. **Generate Prisma** : `npx prisma generate`
5. **Run Tests** : `npm test` (si configuré)
6. **Build** : `npm run build`
7. **Deploy** : Déploiement sur Vercel

## 📊 Monitoring et Logs

### GitHub Actions

- **URL** : `https://github.com/[username]/afriquadis-diagnostic-final/actions`
- **Fonctionnalités** : Logs de build, statut des déploiements

### Vercel Dashboard

- **URL** : `https://vercel.com/dashboard`
- **Fonctionnalités** : Analytics, logs, domaines

## 🧪 Test du Déploiement

### 1. Test Local

```bash
# Build de production local
npm run build
npm run start

# Vérifier que l'application fonctionne
curl http://localhost:3000
```

### 2. Test de Déploiement

```bash
# Faire un petit changement
echo "// Test deployment" >> src/app/page.tsx

# Commit et push
git add .
git commit -m "🧪 Test deployment"
git push origin main

# Vérifier GitHub Actions
# Vérifier Vercel Dashboard
```

## 🚨 Résolution de Problèmes

### Erreurs Communes

1. **Build Failed**
   - Vérifiez les logs GitHub Actions
   - Vérifiez les variables d'environnement
   - Testez le build local

2. **Database Connection Error**
   - Vérifiez l'URL de la base de données
   - Vérifiez que la base de données est accessible
   - Vérifiez les migrations Prisma

3. **Authentication Error**
   - Vérifiez le JWT_SECRET
   - Vérifiez la configuration des cookies

### Logs Utiles

```bash
# Logs Vercel
vercel logs [deployment-url]

# Logs GitHub Actions
# Disponibles dans l'onglet Actions de GitHub
```

## 🔄 Mise à Jour de l'Application

### Processus Standard

1. **Développement Local**
   ```bash
   git checkout -b feature/nouvelle-fonctionnalite
   # Développement...
   git add .
   git commit -m "✨ Ajout nouvelle fonctionnalité"
   ```

2. **Pull Request**
   ```bash
   git push origin feature/nouvelle-fonctionnalite
   # Créer une PR sur GitHub
   ```

3. **Merge et Déploiement**
   ```bash
   # Merge la PR sur main
   # Le déploiement se déclenche automatiquement
   ```

### Déploiement Manuel

```bash
# Si nécessaire, déploiement manuel
npm run deploy
```

## 📈 Optimisations

### Performance

- ✅ **Build Optimization** : Next.js optimise automatiquement
- ✅ **Image Optimization** : Utilisation de `next/image`
- ✅ **Code Splitting** : Automatique avec Next.js

### Sécurité

- ✅ **Environment Variables** : Secrets dans Vercel
- ✅ **HTTPS** : Automatique avec Vercel
- ✅ **Security Headers** : Configurés dans `next.config.js`

## 🎉 Félicitations !

Votre application AFRIQUADIS est maintenant configurée pour un déploiement automatique ! 

### Liens Utiles

- **Application** : `https://afriquadis-diagnostic-final.vercel.app`
- **GitHub** : `https://github.com/[username]/afriquadis-diagnostic-final`
- **Vercel Dashboard** : `https://vercel.com/dashboard`
- **GitHub Actions** : `https://github.com/[username]/afriquadis-diagnostic-final/actions`

### Support

- **Documentation** : Ce guide et les README
- **Issues** : GitHub Issues
- **Logs** : Vercel et GitHub Actions

---

**🚀 Votre application AFRIQUADIS est prête pour la production !**
