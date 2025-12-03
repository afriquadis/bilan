# Guide de génération de l'APK Android pour AFRIQUADIS

Ce guide explique comment créer une application Android (APK) à partir de votre application Next.js AFRIQUADIS.

## Prérequis

1. **Node.js** (v18+) installé
2. **Java JDK 11 ou supérieur** installé
3. **Android Studio** installé avec:
   - Android SDK
   - Android SDK Platform-Tools
   - Gradle
4. **Variables d'environnement** configurées:
   - `JAVA_HOME` pointant vers votre installation JDK
   - `ANDROID_HOME` pointant vers votre SDK Android

## Méthode 1: Installation PWA (Recommandé - Plus Simple)

Votre application peut être installée directement comme une PWA sur Android:

1. **Déployez votre application** sur un serveur (Vercel, Netlify, ou votre propre serveur)
2. **Ouvrez l'application** dans Chrome Android
3. **Menu Chrome** → **"Ajouter à l'écran d'accueil"**
4. L'application sera installée comme une app native

## Méthode 2: Génération d'APK avec Capacitor (Application Native)

### Étape 1: Initialiser Capacitor Android

```bash
# Ajouter la plateforme Android
npm run capacitor:add:android
```

### Étape 2: Configuration

Votre application Next.js utilise des API routes. Vous avez deux options:

#### Option A: Application avec backend distant (Recommandé)

1. **Déployez votre backend** (API routes Next.js) sur un serveur
2. **Modifiez `capacitor.config.ts`**:
   ```typescript
   server: {
     url: 'https://votre-domaine.com', // URL de votre backend déployé
     androidScheme: 'https'
   }
   ```

#### Option B: Build statique (Limité - sans API routes)

1. **Modifiez `next.config.js`**:
   ```javascript
   output: 'export',
   trailingSlash: true,
   ```

2. **Déplacez les API routes** vers un backend séparé ou utilisez des fonctions serverless

### Étape 3: Build de l'application

```bash
# Build Next.js et synchroniser avec Capacitor
npm run android:build
```

Cela va:
- Builder votre application Next.js
- Synchroniser avec le projet Android
- Ouvrir Android Studio

### Étape 4: Générer l'APK dans Android Studio

1. **Android Studio** s'ouvrira automatiquement
2. Attendez que Gradle se synchronise
3. **Build** → **Build Bundle(s) / APK(s)** → **Build APK(s)**
4. Une fois terminé, cliquez sur **locate** pour trouver l'APK
5. L'APK se trouve dans: `android/app/build/outputs/apk/release/app-release.apk`

### Étape 5: Signer l'APK (Pour distribution)

1. **Générez un keystore**:
   ```bash
   keytool -genkey -v -keystore afriquadis-release-key.jks -keyalg RSA -keysize 2048 -validity 10000 -alias afriquadis
   ```

2. **Configurez la signature** dans `android/app/build.gradle`:
   ```gradle
   android {
       signingConfigs {
           release {
               storeFile file('../../afriquadis-release-key.jks')
               storePassword 'VOTRE_MOT_DE_PASSE'
               keyAlias 'afriquadis'
               keyPassword 'VOTRE_MOT_DE_PASSE'
           }
       }
       buildTypes {
           release {
               signingConfig signingConfigs.release
           }
       }
   }
   ```

3. **Build l'APK signé** dans Android Studio

## Méthode 3: Build via ligne de commande (Avancé)

```bash
# Build Next.js
npm run build

# Synchroniser Capacitor
npm run capacitor:sync

# Build l'APK (nécessite Android SDK)
cd android
./gradlew assembleRelease
cd ..
```

L'APK se trouve dans: `android/app/build/outputs/apk/release/app-release-unsigned.apk`

## Installation sur un téléphone Android

### Option 1: Via USB (Debug)

1. **Activez le mode développeur** sur votre téléphone Android:
   - Allez dans **Paramètres** → **À propos du téléphone**
   - Appuyez 7 fois sur **Numéro de build**
2. **Activez le débogage USB**:
   - **Paramètres** → **Options développeur** → **Débogage USB**
3. **Connectez votre téléphone** via USB
4. Dans Android Studio: **Run** → **Run 'app'**

### Option 2: Installation directe de l'APK

1. **Transférez l'APK** sur votre téléphone (email, USB, cloud)
2. **Ouvrez le fichier APK** sur votre téléphone
3. Si nécessaire, autorisez **"Sources inconnues"** dans les paramètres
4. Suivez les instructions d'installation

## Configuration des permissions Android

Vérifiez que les permissions nécessaires sont dans `android/app/src/main/AndroidManifest.xml`:

```xml
<uses-permission android:name="android.permission.INTERNET" />
<uses-permission android:name="android.permission.ACCESS_NETWORK_STATE" />
```

## Dépannage

### Erreur: "SDK location not found"
- Configurez `ANDROID_HOME` dans vos variables d'environnement
- Ou créez `local.properties` dans `android/`:
  ```
  sdk.dir=C:\\Users\\VOTRE_USER\\AppData\\Local\\Android\\Sdk
  ```

### Erreur: "Gradle sync failed"
- Ouvrez Android Studio
- **File** → **Sync Project with Gradle Files**
- Attendez la synchronisation

### L'application ne charge pas
- Vérifiez que votre backend est accessible (Option A)
- Ou vérifiez que le build statique est correct (Option B)

## Distribution

### Google Play Store

1. **Créez un compte développeur** Google Play (25$ USD)
2. **Générez un AAB** (Android App Bundle) au lieu d'un APK:
   ```bash
   cd android
   ./gradlew bundleRelease
   ```
3. **Téléchargez l'AAB** sur Google Play Console
4. Remplissez les informations de l'application
5. Soumettez pour révision

### Distribution directe

Vous pouvez distribuer l'APK directement via:
- Site web de téléchargement
- Email
- Partage de fichiers

**Note:** Les utilisateurs devront autoriser "Sources inconnues" pour installer.

## Support

Pour plus d'aide:
- Documentation Capacitor: https://capacitorjs.com/docs
- Documentation Android: https://developer.android.com

