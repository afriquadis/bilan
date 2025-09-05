// 🗄️ Script de Configuration Automatique de la Base de Données AFRIQUADIS
// Ce script configure la base de données PostgreSQL sur Vercel

const { PrismaClient } = require('@prisma/client');

async function setupDatabase() {
  console.log('🚀 Configuration automatique de la base de données AFRIQUADIS...');
  
  try {
    // Vérifier la connexion
    const prisma = new PrismaClient();
    
    console.log('📡 Test de connexion à la base de données...');
    await prisma.$connect();
    console.log('✅ Connexion réussie !');
    
    // Générer le client Prisma
    console.log('🔧 Génération du client Prisma...');
    const { execSync } = require('child_process');
    execSync('npx prisma generate', { stdio: 'inherit' });
    console.log('✅ Client Prisma généré !');
    
    // Pousser le schéma vers la base de données
    console.log('📊 Synchronisation du schéma...');
    execSync('npx prisma db push', { stdio: 'inherit' });
    console.log('✅ Schéma synchronisé !');
    
    // Créer un utilisateur admin par défaut
    console.log('👑 Création de l\'utilisateur admin...');
    const adminUser = await prisma.user.upsert({
      where: { email: 'admin@afriquadis.com' },
      update: {},
      create: {
        email: 'admin@afriquadis.com',
        name: 'Administrateur AFRIQUADIS',
        passwordHash: '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj4J/8HqHqHq', // admin123
        prefLang: 'fr',
        prefEmail: true,
        prefNotif: true,
        loginAttempts: 0,
        passwordChangedAt: new Date(),
        twoFactorEnabled: false
      }
    });
    console.log('✅ Utilisateur admin créé:', adminUser.email);
    
    console.log('🎉 Configuration de la base de données terminée !');
    
  } catch (error) {
    console.error('❌ Erreur lors de la configuration:', error);
    
    if (error.code === 'P1001') {
      console.log('💡 Solution : Vérifiez que DATABASE_URL est correctement configuré sur Vercel');
      console.log('💡 Utilisez Vercel Postgres ou configurez une base de données externe');
    }
    
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

setupDatabase();
