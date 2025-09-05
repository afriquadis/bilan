# 🔧 Configuration Variables d'Environnement Vercel

## 📋 Variables Requises pour la Production

### **🔗 Base de Données**
```bash
DATABASE_URL=postgresql://username:password@host:port/database
```

### **🔐 Authentification**
```bash
JWT_SECRET=votre-secret-jwt-super-securise-avec-au-moins-32-caracteres
NEXTAUTH_SECRET=votre-secret-nextauth-super-securise-avec-au-moins-32-caracteres
NEXTAUTH_URL=https://afriquadis-diagnostic.vercel.app
```

### **🌍 Configuration de l'Application**
```bash
NODE_ENV=production
NEXT_PUBLIC_APP_URL=https://afriquadis-diagnostic.vercel.app
NEXT_PUBLIC_APP_NAME=AFRIQUADIS
```

## 📋 Variables Optionnelles

### **🤖 OpenAI (pour le diagnostic IA)**
```bash
OPENAI_API_KEY=sk-votre-cle-api-openai
```

### **📊 Monitoring**
```bash
NEXT_TELEMETRY_DISABLED=1
VERCEL_ANALYTICS_ID=votre-id-analytics
```

### **🔒 Sécurité**
```bash
CORS_ORIGIN=https://afriquadis-diagnostic.vercel.app
RATE_LIMIT_MAX=100
RATE_LIMIT_WINDOW_MS=900000
```

## 🚀 Comment Configurer sur Vercel

### **1. Via Vercel Dashboard**
1. Allez sur [vercel.com/dashboard](https://vercel.com/dashboard)
2. Sélectionnez votre projet AFRIQUADIS
3. Allez dans "Settings" > "Environment Variables"
4. Ajoutez chaque variable une par une

### **2. Via Vercel CLI**
```bash
# Installer Vercel CLI
npm i -g vercel

# Se connecter
vercel login

# Configurer les variables
vercel env add DATABASE_URL
vercel env add JWT_SECRET
vercel env add NEXTAUTH_SECRET
vercel env add NEXTAUTH_URL
```

### **3. Via fichier vercel.json**
```json
{
  "env": {
    "DATABASE_URL": "postgresql://...",
    "JWT_SECRET": "votre-secret-jwt",
    "NEXTAUTH_SECRET": "votre-secret-nextauth",
    "NEXTAUTH_URL": "https://afriquadis-diagnostic.vercel.app"
  }
}
```

## 🔐 Génération de Secrets Sécurisés

### **JWT_SECRET**
```bash
# Générer un secret JWT sécurisé
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### **NEXTAUTH_SECRET**
```bash
# Générer un secret NextAuth sécurisé
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

## ✅ Checklist de Configuration

- [ ] **DATABASE_URL** configuré
- [ ] **JWT_SECRET** généré et configuré
- [ ] **NEXTAUTH_SECRET** généré et configuré
- [ ] **NEXTAUTH_URL** configuré
- [ ] **NODE_ENV** = "production"
- [ ] **NEXT_PUBLIC_APP_URL** configuré
- [ ] **OPENAI_API_KEY** (optionnel) configuré
- [ ] Variables testées en local
- [ ] Variables déployées sur Vercel

## 🧪 Test de Configuration

### **Test Local**
```bash
# Copier les variables dans .env.local
cp .env.production.example .env.local

# Tester l'application
npm run dev
```

### **Test Production**
```bash
# Déployer sur Vercel
vercel --prod

# Vérifier les variables
vercel env ls
```

## 🚨 Points d'Attention

1. **Ne jamais commiter** les fichiers .env avec les secrets
2. **Utiliser des secrets forts** (32+ caractères)
3. **Tester en local** avant le déploiement
4. **Vérifier les permissions** sur Vercel
5. **Sauvegarder les secrets** dans un endroit sûr

## 📞 Support

En cas de problème :
1. Vérifiez les logs Vercel
2. Testez les variables en local
3. Regénérez les secrets si nécessaire
4. Contactez le support Vercel
