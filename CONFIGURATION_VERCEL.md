# 🔧 Configuration Vercel - AFRIQUADIS

## 🚀 **URL de Production**
**`https://afriquadis-bilan-express-1p12n2qxm-afriquadis-projects.vercel.app`**

---

## 📋 **Variables d'Environnement à Configurer**

### **1. Aller sur Vercel Dashboard**
1. Ouvrez [Vercel Dashboard](https://vercel.com/afriquadis-projects/afriquadis-bilan-express)
2. Cliquez sur "Settings"
3. Allez dans "Environment Variables"

### **2. Ajouter les Variables**

#### **🔗 Base de Données**
```bash
DATABASE_URL=postgresql://username:password@host:port/database
```

#### **🔐 Authentification**
```bash
JWT_SECRET=votre-secret-jwt-super-securise-avec-au-moins-32-caracteres
NEXTAUTH_SECRET=votre-secret-nextauth-super-securise-avec-au-moins-32-caracteres
NEXTAUTH_URL=https://afriquadis-bilan-express-1p12n2qxm-afriquadis-projects.vercel.app
```

#### **🌍 Configuration de l'Application**
```bash
NODE_ENV=production
NEXT_PUBLIC_APP_URL=https://afriquadis-bilan-express-1p12n2qxm-afriquadis-projects.vercel.app
NEXT_PUBLIC_APP_NAME=AFRIQUADIS
```

---

## 🔐 **Génération de Secrets Sécurisés**

### **Via Terminal**
```bash
# JWT_SECRET
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

# NEXTAUTH_SECRET
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### **Exemple de Secrets**
```bash
JWT_SECRET=a1b2c3d4e5f6789012345678901234567890abcdef1234567890abcdef1234
NEXTAUTH_SECRET=fedcba0987654321fedcba0987654321fedcba0987654321fedcba0987654321
```

---

## ✅ **Checklist de Configuration**

- [ ] **DATABASE_URL** configuré
- [ ] **JWT_SECRET** généré et configuré
- [ ] **NEXTAUTH_SECRET** généré et configuré
- [ ] **NEXTAUTH_URL** configuré
- [ ] **NODE_ENV** = "production"
- [ ] **NEXT_PUBLIC_APP_URL** configuré
- [ ] Variables déployées sur Vercel
- [ ] Application testée en production

---

## 🧪 **Tests de Production**

### **1. Test de la Page d'Accueil**
```bash
curl https://afriquadis-bilan-express-1p12n2qxm-afriquadis-projects.vercel.app
```

### **2. Test de l'API d'Upload**
```bash
node scripts/test-upload.js
```

### **3. Test de Connexion**
- Email: `admin@gmail.com`
- Mot de passe: `admin123`

---

## 🚨 **Problèmes Courants**

### **Erreur d'Upload d'Images**
- ✅ **Corrigé** : L'API d'upload utilise maintenant le stockage base64 temporaire
- ✅ **Compatible Vercel** : Plus de problème de système de fichiers

### **Erreur d'Authentification**
- Vérifiez que `JWT_SECRET` est configuré
- Vérifiez que `NEXTAUTH_SECRET` est configuré
- Vérifiez que `NEXTAUTH_URL` pointe vers la bonne URL

### **Erreur de Base de Données**
- Vérifiez que `DATABASE_URL` est correct
- Vérifiez que la base de données est accessible depuis Vercel

---

## 📞 **Support**

En cas de problème :
1. Vérifiez les logs Vercel : [Vercel Logs](https://vercel.com/afriquadis-projects/afriquadis-bilan-express/functions)
2. Testez les variables d'environnement
3. Contactez le support Vercel si nécessaire

---

## 🎉 **Application Prête**

Une fois les variables configurées, l'application AFRIQUADIS sera entièrement fonctionnelle avec :
- ✅ Diagnostic IA
- ✅ Upload d'images (corrigé)
- ✅ Réseaux sociaux
- ✅ Authentification sécurisée
- ✅ Interface responsive
