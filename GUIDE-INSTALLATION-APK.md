# 📱 Guide d'Installation APK - AFRIQUADIS

## 🎯 Objectif
Transformer votre application Next.js AFRIQUADIS en application Android installable (APK).

## ✅ Ce qui a été configuré

- ✅ Capacitor installé et configuré
- ✅ Projet Android créé dans `android/`
- ✅ Manifest PWA amélioré
- ✅ Scripts de build ajoutés

## 🚀 Étapes pour générer l'APK

### Étape 1: Choisir votre mode de fonctionnement

Vous avez **2 options**:

#### Option A: Application avec Backend Distant (Recommandé pour production)

Votre application Next.js doit être **déployée en ligne** (Vercel, Netlify, ou votre serveur).

1. **Déployez votre application** sur un serveur
2. **Notez l'URL** (ex: `https://afriquadis.com`)
3. **Modifiez `capacitor.config.ts`**:
   ```typescript
   server: {
     url: 'https://votre-domaine.com', // Votre URL de déploiement
     androidScheme: 'https'
   }
   ```

#### Option B: Application en Local (Pour tests)

Pour tester en local sur votre réseau WiFi:

1. **Trouvez l'IP de votre PC**:
   - Windows: Ouvrez PowerShell et tapez `ipconfig`
   - Cherchez "Adresse IPv4" (ex: 192.168.1.100)

2. **Démarrez votre serveur Next.js**:
   ```bash
   npm run dev
   ```

3. **Modifiez `capacitor.config.ts`**:
   ```typescript
   server: {
     url: 'http://192.168.1.100:3000', // Remplacez par votre IP
     cleartext: true
   }
   ```

### Étape 2: Synchroniser Capacitor

```bash
npx cap sync android
```

### Étape 3: Ouvrir Android Studio

```bash
npm run android:open
```

Android Studio va s'ouvrir automatiquement.

### Étape 4: Générer l'APK dans Android Studio

1. **Attendez** que Gradle se synchronise (en bas à droite)
2. **Menu Build** → **Build Bundle(s) / APK(s)** → **Build APK(s)**
3. **Attendez** la fin du build (notification en bas à droite)
4. **Cliquez sur "locate"** dans la notification
5. **Trouvez l'APK** dans: `android/app/build/outputs/apk/debug/app-debug.apk`

### Étape 5: Installer sur votre téléphone Android

#### Méthode 1: Via USB (Recommandé pour développement)

1. **Activez le Mode Développeur**:
   - Allez dans **Paramètres** → **À propos du téléphone**
   - Appuyez **7 fois** sur **"Numéro de build"**
   - Vous verrez "Vous êtes maintenant développeur"

2. **Activez le Débogage USB**:
   - **Paramètres** → **Options développeur** → **Débogage USB** (ON)

3. **Connectez votre téléphone** via USB à votre PC

4. **Dans Android Studio**: Cliquez sur le bouton **▶ Run** (ou appuyez sur `Shift + F10`)

5. L'application s'installera automatiquement sur votre téléphone!

#### Méthode 2: Installation manuelle de l'APK

1. **Transférez l'APK** sur votre téléphone:
   - Par email
   - Par USB (copiez `app-debug.apk` sur votre téléphone)
   - Par cloud (Google Drive, Dropbox, etc.)

2. **Sur votre téléphone Android**:
   - Ouvrez le **Gestionnaire de fichiers**
   - Trouvez le fichier `app-debug.apk`
   - **Appuyez dessus** pour l'installer
   - Si demandé, autorisez **"Sources inconnues"**:
     - **Paramètres** → **Sécurité** → **Sources inconnues** (ON)

3. **Suivez les instructions** d'installation

4. ✅ L'application est installée!

## 📝 Scripts disponibles

```bash
# Build complet et ouvre Android Studio
npm run android:build

# Ouvrir Android Studio seulement
npm run android:open

# Synchroniser les fichiers web avec Android
npm run capacitor:sync

# Préparer le build (script automatique)
npm run android:prepare
```

## 🔧 Configuration des permissions Android

Les permissions de base sont déjà configurées dans `AndroidManifest.xml`:
- ✅ Internet
- ✅ Réseau

Si vous avez besoin d'autres permissions (caméra, localisation, etc.), ajoutez-les dans `android/app/src/main/AndroidManifest.xml`.

## 📦 Signer l'APK pour la distribution (Production)

Pour distribuer votre APK (hors Google Play), vous devez le signer:

### 1. Générer un keystore

```bash
keytool -genkey -v -keystore afriquadis-key.jks -keyalg RSA -keysize 2048 -validity 10000 -alias afriquadis
```

### 2. Configurer la signature dans Android Studio

1. **Android Studio** → **Build** → **Generate Signed Bundle / APK**
2. Sélectionnez **APK**
3. Choisissez votre keystore
4. Entrez vos mots de passe
5. **Build** → L'APK signé sera généré

## 🎁 Distribution sur Google Play Store

1. **Créez un compte développeur** Google Play (25$ USD une fois)
2. **Générez un AAB** (Android App Bundle) au lieu d'un APK:
   - Dans Android Studio: **Build** → **Generate Signed Bundle / APK** → **Android App Bundle**
3. **Téléchargez l'AAB** sur [Google Play Console](https://play.google.com/console)
4. Remplissez les informations de l'application
5. Soumettez pour révision

## ⚠️ Important

- **En développement local**: Votre PC et votre téléphone doivent être sur le **même réseau WiFi**
- **En production**: Votre application Next.js doit être **déployée et accessible**
- **API Routes**: Si vous utilisez des API routes Next.js, elles doivent être accessibles depuis l'URL configurée

## 🆘 Dépannage

### "SDK location not found"
- Configurez `ANDROID_HOME` dans les variables d'environnement Windows
- Ou créez `android/local.properties`:
  ```
  sdk.dir=C:\\Users\\VOTRE_NOM\\AppData\\Local\\Android\\Sdk
  ```

### "Gradle sync failed"
- Ouvrez Android Studio
- **File** → **Sync Project with Gradle Files**
- Attendez la synchronisation

### L'application ne charge pas
- Vérifiez que votre serveur Next.js est accessible
- Vérifiez l'URL dans `capacitor.config.ts`
- Vérifiez votre connexion Internet (si mode distant)

### "INSTALL_FAILED_INSUFFICIENT_STORAGE"
- Libérez de l'espace sur votre téléphone
- Supprimez des applications inutiles

## ✅ Checklist finale

- [ ] Android Studio installé
- [ ] Java JDK installé
- [ ] Application Next.js déployée OU serveur local démarré
- [ ] `capacitor.config.ts` configuré avec la bonne URL
- [ ] `npx cap sync android` exécuté
- [ ] Android Studio ouvert
- [ ] APK généré
- [ ] APK installé sur téléphone ✅

## 🎉 Félicitations!

Votre application AFRIQUADIS est maintenant disponible en APK Android et peut être installée sur n'importe quel téléphone Android!

---

**Besoin d'aide?** Consultez:
- Documentation Capacitor: https://capacitorjs.com/docs
- Documentation Android: https://developer.android.com

