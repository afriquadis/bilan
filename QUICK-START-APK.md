# ⚡ Quick Start: Générer l'APK en 5 minutes

## 🎯 Méthode la plus simple (PWA)

1. Déployez votre app sur Vercel/Netlify
2. Ouvrez dans Chrome Android
3. Menu (⋮) → "Ajouter à l'écran d'accueil"
4. ✅ Terminé!

## 🔨 Méthode APK (Application native)

### 1. Configurer l'URL

**Pour production (recommandé):**
- Déployez votre app Next.js en ligne
- Modifiez `capacitor.config.ts`:
  ```typescript
  server: {
    url: 'https://votre-domaine.com',
    androidScheme: 'https'
  }
  ```

**Pour tests locaux:**
- Trouvez votre IP: `ipconfig` (Windows)
- Démarrez: `npm run dev`
- Modifiez `capacitor.config.ts`:
  ```typescript
  server: {
    url: 'http://VOTRE_IP:3000',
    cleartext: true
  }
  ```

### 2. Générer l'APK

```bash
# Sync
npx cap sync android

# Ouvrir Android Studio
npm run android:open
```

### 3. Dans Android Studio

1. Attendez la sync Gradle
2. **Build** → **Build APK(s)**
3. Cliquez sur **"locate"** quand c'est terminé
4. APK trouvé dans: `android/app/build/outputs/apk/debug/app-debug.apk`

### 4. Installer

**Via USB:**
- Activez Mode développeur (7 clics sur "Numéro de build")
- Activez Débogage USB
- Dans Android Studio: **Run** → **Run 'app'**

**Via fichier:**
- Transférez l'APK sur votre téléphone
- Ouvrez le fichier et installez

## ✅ C'est tout!

Voir `GUIDE-INSTALLATION-APK.md` pour les détails complets.

