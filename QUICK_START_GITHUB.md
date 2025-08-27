# 🚀 Déploiement Automatique - Guide Rapide

## ⚡ Configuration en 5 Minutes

### 1. Créer le Repository GitHub

1. Allez sur [GitHub New Repository](https://github.com/new)
2. **Nom** : `afriquadis-diagnostic-final`
3. **Description** : `AFRIQUADIS - Plateforme de Diagnostic IA`
4. **Public** ou **Private** (votre choix)
5. **❌ NE PAS** cocher "Add a README file"
6. Cliquez **"Create repository"**

### 2. Connecter votre Projet

**Option A : Script PowerShell (Windows)**
```powershell
.\scripts\setup-github.ps1
```

**Option B : Commandes Manuelles**
```bash
# Ajouter le remote GitHub
git remote add origin https://github.com/[votre-username]/afriquadis-diagnostic-final.git

# Push vers GitHub
git branch -M main
git push -u origin main
```

### 3. Configurer Vercel

1. Allez sur [Vercel](https://vercel.com/new)
2. **"Import Git Repository"**
3. Sélectionnez `afriquadis-diagnostic-final`
4. **Framework Preset** : Next.js
5. Cliquez **"Deploy"**

### 4. Variables d'Environnement Vercel

Dans Vercel Dashboard > Settings > Environment Variables :

```env
DATABASE_URL=postgresql://username:password@host:port/database
JWT_SECRET=your-super-secret-jwt-key-for-production
NODE_ENV=production
```

### 5. Secrets GitHub (Optionnel - pour CI/CD)

Dans GitHub > Settings > Secrets and variables > Actions :

- `VERCEL_TOKEN` : Token Vercel
- `VERCEL_ORG_ID` : ID Organisation Vercel  
- `VERCEL_PROJECT_ID` : ID Projet Vercel

## 🎉 C'est Fini !

Votre application sera automatiquement déployée à chaque push sur `main` !

### 🔗 Liens Utiles

- **Application** : `https://afriquadis-diagnostic-final.vercel.app`
- **GitHub** : `https://github.com/[username]/afriquadis-diagnostic-final`
- **Vercel Dashboard** : `https://vercel.com/dashboard`

### 📊 Test du Déploiement

```bash
# Faire un petit changement
echo "// Test" >> src/app/page.tsx

# Commit et push
git add .
git commit -m "🧪 Test deployment"
git push origin main

# Vérifier le déploiement sur Vercel Dashboard
```

## 🆘 Support

- **Guide Complet** : `DEPLOYMENT_GUIDE.md`
- **Documentation** : `README_GITHUB.md`
- **Issues** : GitHub Issues

---

**🚀 Votre AFRIQUADIS est maintenant en ligne !**
