// 🚀 Configuration de Déploiement Automatique AFRIQUADIS
// Ce fichier sera lu par Vercel pour configurer automatiquement l'application

module.exports = {
  // Configuration des variables d'environnement
  env: {
    // 🔒 Sécurité
    JWT_SECRET: 'afriquadis-super-secret-jwt-key-2024-production-secure',
    NODE_ENV: 'production',
    
    // 👑 Admin
    ADMIN_TOKENS: 'AFRIQUADIS-ADMIN-2024,ADMIN-SECURE-TOKEN-2',
    
    // 🌐 Domaine
    DOMAIN: 'afriquadis-bilan-express.vercel.app',
    
    // 🗄️ Base de données (temporaire)
    DATABASE_URL: 'postgresql://temp:temp@temp:5432/temp',
    
    // 🔐 Chiffrement
    ENCRYPTION_KEY: 'afriquadis-32-char-encryption-key-2024',
    SESSION_SECRET: 'afriquadis-session-secret-key-2024',
    CSRF_SECRET: 'afriquadis-csrf-secret-key-2024',
    
    // 🚦 Rate Limiting
    RATE_LIMIT_WINDOW_MS: '60000',
    RATE_LIMIT_MAX_REQUESTS: '100',
    AUTH_RATE_LIMIT_WINDOW_MS: '900000',
    AUTH_RATE_LIMIT_MAX_REQUESTS: '5',
    
    // 🛡️ Protection DDoS
    MAX_REQUEST_SIZE: '10485760',
    
    // 🔑 Politique des mots de passe
    PASSWORD_MIN_LENGTH: '8',
    PASSWORD_REQUIRE_UPPERCASE: 'true',
    PASSWORD_REQUIRE_LOWERCASE: 'true',
    PASSWORD_REQUIRE_NUMBERS: 'true',
    PASSWORD_REQUIRE_SPECIAL_CHARS: 'true',
    
    // ⏰ Sessions
    SESSION_MAX_AGE: '604800000',
    ADMIN_SESSION_TIMEOUT: '7200000',
    
    // 📊 Monitoring
    SECURITY_LOG_RETENTION_DAYS: '90',
    ENABLE_ADMIN_AUDIT: 'true',
    ENABLE_DATA_AUDIT: 'true',
    
    // 🌍 Configuration régionale
    TIMEZONE: 'Africa/Abidjan',
    DEFAULT_LANGUAGE: 'fr'
  },
  
  // Configuration du build
  build: {
    command: 'npm run build',
    output: '.next',
    install: 'npm install'
  },
  
  // Configuration des fonctions
  functions: {
    'src/app/api/**/*.ts': {
      maxDuration: 30
    }
  },
  
  // Régions de déploiement
  regions: ['iad1'],
  
  // Configuration de sécurité
  security: {
    headers: {
      'X-Frame-Options': 'DENY',
      'X-Content-Type-Options': 'nosniff',
      'X-XSS-Protection': '1; mode=block',
      'Referrer-Policy': 'strict-origin-when-cross-origin'
    }
  }
};

console.log('🚀 Configuration AFRIQUADIS chargée avec succès !');
console.log('🔒 Variables de sécurité configurées');
console.log('👑 Tokens admin configurés');
console.log('🌐 Domaine configuré');
console.log('📊 Monitoring activé');
