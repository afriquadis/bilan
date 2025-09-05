// 🗄️ Script de Configuration Automatique SQLite AFRIQUADIS
// Ce script configure la base de données SQLite localement

const { PrismaClient } = require('@prisma/client');
const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

async function setupSQLiteDatabase() {
  console.log('🚀 Configuration automatique de la base de données SQLite AFRIQUADIS...');
  
  try {
    // Vérifier que le dossier prisma existe
    const prismaDir = path.join(__dirname, '..', 'prisma');
    if (!fs.existsSync(prismaDir)) {
      fs.mkdirSync(prismaDir, { recursive: true });
    }
    
    // Générer le client Prisma
    console.log('🔧 Génération du client Prisma...');
    execSync('npx prisma generate', { stdio: 'inherit', cwd: path.join(__dirname, '..') });
    console.log('✅ Client Prisma généré !');
    
    // Pousser le schéma vers la base de données
    console.log('📊 Synchronisation du schéma...');
    execSync('npx prisma db push', { stdio: 'inherit', cwd: path.join(__dirname, '..') });
    console.log('✅ Schéma synchronisé !');
    
    // Vérifier la connexion
    console.log('📡 Test de connexion à la base de données...');
    const prisma = new PrismaClient();
    await prisma.$connect();
    console.log('✅ Connexion réussie !');
    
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
    
    // Créer un utilisateur de test
    console.log('👤 Création d\'un utilisateur de test...');
    const testUser = await prisma.user.upsert({
      where: { email: 'test@afriquadis.com' },
      update: {},
      create: {
        email: 'test@afriquadis.com',
        name: 'Utilisateur Test',
        passwordHash: '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj4J/8HqHqHq', // test123
        prefLang: 'fr',
        prefEmail: false,
        prefNotif: true,
        loginAttempts: 0,
        passwordChangedAt: new Date(),
        twoFactorEnabled: false
      }
    });
    console.log('✅ Utilisateur test créé:', testUser.email);
    
    console.log('🎉 Configuration de la base de données SQLite terminée !');
    console.log('📁 Base de données créée dans: prisma/dev.db');
    
  } catch (error) {
    console.error('❌ Erreur lors de la configuration:', error);
    process.exit(1);
  } finally {
    if (typeof prisma !== 'undefined') {
      await prisma.$disconnect();
    }
  }
}

setupSQLiteDatabase();
