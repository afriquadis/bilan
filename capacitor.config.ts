import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.afriquadis.app',
  appName: 'AFRIQUADIS',
  webDir: 'out',
  server: {
    androidScheme: 'https',
    // IMPORTANT: Décommentez UNE des options ci-dessous selon votre cas d'usage
    
    // Option 1: Pour développement local (PC et téléphone sur le même WiFi)
    // Remplacez XXX.XXX.XXX.XXX par l'IP de votre PC (trouvez avec: ipconfig sur Windows)
    // url: 'http://192.168.1.XXX:3000',
    // cleartext: true,
    
    // Option 2: Pour production (application déployée en ligne)
    // Remplacez par votre URL de déploiement (Vercel, Netlify, ou votre serveur)
    // url: 'https://votre-domaine-afriquadis.com',
    // cleartext: true
    
    // Si aucune option n'est décommentée, l'app chargera les fichiers locaux du dossier 'out'
  },
  android: {
    buildOptions: {
      keystorePath: undefined,
      keystorePassword: undefined,
      keystoreAlias: undefined,
      keystoreAliasPassword: undefined,
      releaseType: 'AAB' as const // AAB pour Google Play, ou 'APK' pour APK direct
    },
    allowMixedContent: true,
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 2000,
      launchAutoHide: true,
      backgroundColor: "#0ea5e9",
      androidSplashResourceName: "splash",
      androidScaleType: "CENTER_CROP",
      showSpinner: false,
    },
  },
};

export default config;

