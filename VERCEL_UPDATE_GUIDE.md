# 🚀 Mise à Jour de l'Application sur Vercel

## 📋 Étapes pour Mettre à Jour AFRIQUADIS sur Vercel

### 1. **Vérifier que votre Repository GitHub est Connecté**

Si vous n'avez pas encore connecté votre projet à GitHub, suivez d'abord le guide `QUICK_START_GITHUB.md`.

### 2. **Push des Modifications vers GitHub**

```bash
# Vérifier le statut
git status

# Ajouter tous les fichiers modifiés
git add .

# Commit avec un message descriptif
git commit -m "✨ Description de vos modifications"

# Push vers GitHub
git push origin main
```

### 3. **Déploiement Automatique sur Vercel**

Si votre projet est déjà connecté à Vercel :

✅ **Le déploiement se fait automatiquement** à chaque push sur la branche `main` !

### 4. **Vérifier le Déploiement**

1. **Vercel Dashboard** : Allez sur [vercel.com/dashboard](https://vercel.com/dashboard)
2. **Sélectionnez votre projet** : `afriquadis-diagnostic-final`
3. **Vérifiez les déploiements** : Onglet "Deployments"
4. **Statut** : ✅ "Ready" = Déploiement réussi

### 5. **Si le Projet n'est Pas Encore sur Vercel**

#### Option A : Connexion via Vercel Dashboard
1. Allez sur [vercel.com/new](https://vercel.com/new)
2. Cliquez **"Import Git Repository"**
3. Sélectionnez votre repository GitHub
4. **Framework Preset** : Next.js
5. Cliquez **"Deploy"**

#### Option B : Connexion via CLI Vercel
```bash
# Installer Vercel CLI
npm i -g vercel

# Se connecter à Vercel
vercel login

# Déployer le projet
vercel

# Déployer en production
vercel --prod
```

## 🔧 Configuration des Variables d'Environnement

### Variables Requises sur Vercel

Dans Vercel Dashboard > Settings > Environment Variables :

```env
DATABASE_URL=postgresql://username:password@host:port/database
JWT_SECRET=your-super-secret-jwt-key-for-production
NODE_ENV=production
```

### Comment Ajouter les Variables

1. **Vercel Dashboard** → Votre Projet → **Settings**
2. **Environment Variables** (menu de gauche)
3. **Add New** pour chaque variable
4. **Name** : `DATABASE_URL`
5. **Value** : Votre URL de base de données
6. **Environments** : Production, Preview, Development
7. **Save**

## 🗄️ Base de Données de Production

### Option 1 : Vercel Postgres (Recommandé)
1. **Vercel Dashboard** → **Storage** → **Create Database**
2. **Type** : Postgres
3. **Nom** : `afriquadis-db`
4. **Région** : Choisir la plus proche
5. **Copier l'URL** de connexion

### Option 2 : Supabase (Alternative)
1. Créer un compte sur [supabase.com](https://supabase.com)
2. **New Project** → Créer un projet
3. **Settings** → **Database** → Copier l'URL

### Option 3 : Railway (Alternative)
1. Créer un compte sur [railway.app](https://railway.app)
2. **New Project** → **Database** → **PostgreSQL**
3. Copier l'URL de connexion

## 🧪 Test de la Mise à Jour

### 1. Test Local
```bash
# Build de production
npm run build

# Test local
npm run start

# Vérifier que tout fonctionne
curl http://localhost:3000
```

### 2. Test sur Vercel
1. **Vérifier l'URL** : `https://votre-projet.vercel.app`
2. **Tester l'inscription** : Créer un compte
3. **Tester la connexion** : Se connecter
4. **Tester le diagnostic** : Utiliser l'IA
5. **Tester l'admin** : `https://votre-projet.vercel.app/admin`

## 🚨 Résolution de Problèmes

### Erreurs Communes

#### 1. **Build Failed**
- **Cause** : Erreur dans le code ou variables manquantes
- **Solution** : Vérifier les logs Vercel et corriger les erreurs

#### 2. **Database Connection Error**
- **Cause** : URL de base de données incorrecte
- **Solution** : Vérifier la variable `DATABASE_URL` dans Vercel

#### 3. **Authentication Error**
- **Cause** : JWT_SECRET manquant ou incorrect
- **Solution** : Vérifier la variable `JWT_SECRET` dans Vercel

### Logs Utiles

```bash
# Logs Vercel (si CLI installé)
vercel logs [deployment-url]

# Logs dans Vercel Dashboard
# Projet → Deployments → Cliquer sur un déploiement → View Function Logs
```

## 📊 Monitoring

### Vercel Analytics
1. **Vercel Dashboard** → Votre Projet → **Analytics**
2. **Métriques** : Visiteurs, pages vues, performance
3. **Erreurs** : Monitoring des erreurs en temps réel

### GitHub Actions (si configuré)
1. **GitHub** → Votre Repository → **Actions**
2. **Workflows** : Voir l'historique des déploiements
3. **Logs** : Détails des étapes de build et déploiement

## 🔄 Workflow de Mise à Jour

### Processus Standard
1. **Développement Local** : Modifier le code
2. **Test Local** : `npm run build && npm run start`
3. **Commit** : `git add . && git commit -m "Description"`
4. **Push** : `git push origin main`
5. **Déploiement Automatique** : Vercel déploie automatiquement
6. **Vérification** : Tester l'application en ligne

### Déploiement Manuel (si nécessaire)
```bash
# Via Vercel CLI
vercel --prod

# Ou redéployer depuis Vercel Dashboard
# Projet → Deployments → Cliquer sur "Redeploy"
```

## 🎉 Félicitations !

Votre application AFRIQUADIS est maintenant mise à jour sur Vercel !

### 🔗 Liens Utiles
- **Application** : `https://votre-projet.vercel.app`
- **Vercel Dashboard** : `https://vercel.com/dashboard`
- **GitHub Repository** : `https://github.com/[username]/afriquadis-diagnostic-final`

### 📱 Test de l'Application
- **Inscription** : Créer un compte
- **Connexion** : Se connecter
- **Diagnostic** : Utiliser l'IA médicale
- **Admin** : Accéder au panneau d'administration

---

**🚀 Votre AFRIQUADIS est maintenant en ligne et à jour !**
