# 🚀 Guide Rapide: Générer l'APK Android pour AFRIQUADIS

## ⚡ Méthode Rapide (Recommandée)

### Option 1: Installation PWA Directe (Le Plus Simple)

1. **Déployez votre application** sur Vercel/Netlify ou votre serveur
2. **Ouvrez l'application** dans Chrome Android
3. **Menu Chrome** (⋮) → **"Ajouter à l'écran d'accueil"**
4. ✅ L'app est installée comme une application native!

### Option 2: APK avec Capacitor (Application Native Complète)

## 📋 Prérequis

- ✅ Node.js installé
- ✅ Java JDK 11+ installé
- ✅ Android Studio installé
- ✅ Variables d'environnement configurées

## 🔧 Installation

### 1. Installer les dépendances Capacitor (Déjà fait ✅)

```bash
npm install
```

### 2. Configurer pour Production

**Si vous avez déployé votre app en ligne:**

Modifiez `capacitor.config.ts`:

```typescript
server: {
  url: 'https://votre-domaine-afriquadis.com', // Votre URL de déploiement
  androidScheme: 'https'
}
```

**Si vous testez en local sur votre réseau:**

1. Trouvez l'IP de votre PC:
   - Windows: `ipconfig` dans PowerShell
   - Mac/Linux: `ifconfig`
2. Modifiez `capacitor.config.ts`:

```typescript
server: {
  url: 'http://192.168.1.XXX:3000', // Remplacez XXX par votre IP
  cleartext: true
}
```

### 3. Builder et Générer l'APK

```bash
# Build Next.js
npm run build

# Synchroniser avec Android
npx cap sync android

# Ouvrir Android Studio
npm run android:open
```

### 4. Générer l'APK dans Android Studio

1. Android Studio s'ouvre automatiquement
2. Attendez la synchronisation Gradle
3. **Build** → **Build Bundle(s) / APK(s)** → **Build APK(s)**
4. Une fois terminé, cliquez sur **locate**
5. L'APK est dans: `android/app/build/outputs/apk/debug/app-debug.apk`

### 5. Installer sur Votre Téléphone

**Via USB:**
1. Activez **Mode développeur** sur Android (7 clics sur "Numéro de build")
2. Activez **Débogage USB** dans Options développeur
3. Connectez votre téléphone via USB
4. Dans Android Studio: **Run** → **Run 'app'**

**Via Fichier APK:**
1. Transférez `app-debug.apk` sur votre téléphone
2. Ouvrez le fichier APK
3. Autorisez **"Sources inconnues"** si demandé
4. Installez ✅

## 📱 Configuration Recommandée

### Pour Production (Distribution):

1. **Générez un keystore** pour signer l'APK:

```bash
keytool -genkey -v -keystore afriquadis-key.jks -keyalg RSA -keysize 2048 -validity 10000 -alias afriquadis
```

2. **Configurez la signature** dans `android/app/build.gradle`

3. **Générez un APK signé** dans Android Studio (Build → Generate Signed Bundle / APK)

## 🎯 Scripts Disponibles

- `npm run android:build` - Build complet et ouvre Android Studio
- `npm run android:open` - Ouvre Android Studio
- `npm run capacitor:sync` - Synchronise les fichiers web avec Android
- `npm run android:prepare` - Script de préparation complet

## ⚠️ Important

Votre application utilise des **API routes Next.js**. Pour que l'APK fonctionne:

1. **Option A (Recommandé):** Déployez votre backend et configurez l'URL dans `capacitor.config.ts`
2. **Option B:** Utilisez un build statique (limite les fonctionnalités API)

## 📚 Documentation Complète

Voir `README-ANDROID.md` pour les détails complets.

## 🆘 Dépannage

**Erreur "SDK location not found":**
- Configurez `ANDROID_HOME` dans les variables d'environnement
- Ou créez `android/local.properties` avec: `sdk.dir=C:\\Users\\USER\\AppData\\Local\\Android\\Sdk`

**L'app ne charge pas:**
- Vérifiez que votre serveur Next.js est accessible (si mode local)
- Vérifiez l'URL dans `capacitor.config.ts`

## ✅ Checklist

- [ ] Android Studio installé
- [ ] Java JDK installé
- [ ] Variables d'environnement configurées
- [ ] Application Next.js déployée OU serveur local accessible
- [ ] `capacitor.config.ts` configuré avec la bonne URL
- [ ] Build Next.js réussi
- [ ] Capacitor sync réussi
- [ ] APK généré dans Android Studio
- [ ] APK installé sur téléphone ✅

---

**🎉 Félicitations!** Votre application AFRIQUADIS est maintenant disponible en APK Android!

