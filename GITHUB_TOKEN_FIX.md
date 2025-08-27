# 🔧 Résolution du Problème de Token GitHub

## 🚨 Problème Identifié

Le token GitHub actuel n'a pas les permissions `workflow` nécessaires pour modifier les fichiers GitHub Actions.

## ✅ Solutions

### Option 1 : Mettre à Jour le Token GitHub (Recommandé)

1. **Allez sur GitHub** : [github.com/settings/tokens](https://github.com/settings/tokens)
2. **Trouvez votre token** : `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`
3. **Cliquez sur "Edit"**
4. **Ajoutez la permission** : ✅ `workflow` (Actions and Packages)
5. **Cliquez "Update token"**
6. **Copiez le nouveau token**

### Option 2 : Créer un Nouveau Token

1. **Allez sur GitHub** : [github.com/settings/tokens/new](https://github.com/settings/tokens/new)
2. **Note** : `AFRIQUADIS Deployment Token`
3. **Expiration** : `90 days` (ou selon vos préférences)
4. **Permissions** :
   - ✅ `repo` (Full control of private repositories)
   - ✅ `workflow` (Update GitHub Action workflows)
   - ✅ `write:packages` (Upload packages to GitHub Package Registry)
5. **Cliquez "Generate token"**
6. **Copiez le token**

### Option 3 : Utiliser GitHub CLI (Alternative)

```bash
# Installer GitHub CLI
winget install GitHub.cli

# Se connecter
gh auth login

# Push avec GitHub CLI
gh repo sync
```

## 🔄 Mise à Jour du Token

### Méthode 1 : Mise à Jour du Remote Git

```bash
# Remplacer le token dans l'URL du remote
git remote set-url origin https://afriquadis:NOUVEAU_TOKEN@github.com/afriquadis/-afriquadis-bilan-express.git

# Push à nouveau
git push origin main
```

### Méthode 2 : Utiliser Git Credential Manager

```bash
# Supprimer les credentials stockés
git config --global --unset credential.helper

# Push (vous serez invité à entrer le nouveau token)
git push origin main
```

## 🚀 Déploiement sur Vercel

Une fois le push réussi, le déploiement sur Vercel se fera automatiquement si :

1. **Votre projet est connecté à Vercel**
2. **Les variables d'environnement sont configurées**
3. **La base de données est accessible**

### Vérifier le Déploiement

1. **Vercel Dashboard** : [vercel.com/dashboard](https://vercel.com/dashboard)
2. **Sélectionnez votre projet**
3. **Onglet "Deployments"**
4. **Vérifiez le statut** : ✅ "Ready"

## 🔧 Configuration Vercel (si pas encore fait)

### 1. Connecter le Projet

1. **Vercel** : [vercel.com/new](https://vercel.com/new)
2. **"Import Git Repository"**
3. **Sélectionnez** : `afriquadis/-afriquadis-bilan-express`
4. **Framework** : Next.js
5. **Cliquez "Deploy"**

### 2. Variables d'Environnement

Dans Vercel Dashboard > Settings > Environment Variables :

```env
DATABASE_URL=postgresql://username:password@host:port/database
JWT_SECRET=your-super-secret-jwt-key-for-production
NODE_ENV=production
```

### 3. Base de Données

**Option A : Vercel Postgres**
1. **Vercel Dashboard** → **Storage** → **Create Database**
2. **Type** : Postgres
3. **Copier l'URL** de connexion

**Option B : Supabase**
1. [supabase.com](https://supabase.com) → **New Project**
2. **Settings** → **Database** → Copier l'URL

## 🧪 Test de l'Application

Une fois déployée, testez :

1. **URL** : `https://votre-projet.vercel.app`
2. **Inscription** : Créer un compte
3. **Connexion** : Se connecter
4. **Diagnostic** : Utiliser l'IA
5. **Admin** : `https://votre-projet.vercel.app/admin`

## 🆘 Support

Si vous rencontrez encore des problèmes :

1. **Vérifiez les logs** : Vercel Dashboard → Deployments
2. **Vérifiez les variables** : Settings → Environment Variables
3. **Testez localement** : `npm run build && npm run start`

---

**🚀 Une fois le token mis à jour, votre application AFRIQUADIS sera automatiquement déployée sur Vercel !**
