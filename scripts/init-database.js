#!/usr/bin/env node

/**
 * Script d'initialisation de la base de données AFRIQUADIS
 * Usage: node scripts/init-database.js
 */

const { PrismaClient } = require('../src/generated/prisma');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function initializeDatabase() {
  try {
    console.log('🚀 Initialisation de la base de données AFRIQUADIS...');
    
    // Connexion à la base de données
    await prisma.$connect();
    console.log('✅ Connexion à la base de données réussie');
    
    // Vérifier si des utilisateurs existent déjà
    const userCount = await prisma.user.count();
    
    if (userCount === 0) {
      console.log('🔧 Création des utilisateurs par défaut...');
      
      // Créer un utilisateur admin par défaut
      const adminPassword = await bcrypt.hash('admin123', 12);
      const adminUser = await prisma.user.create({
        data: {
          email: 'admin@afriquadis.com',
          name: 'Administrateur AFRIQUADIS',
          passwordHash: adminPassword,
          role: 'ADMIN',
          phone: '+228 92543376',
          isActive: true,
          prefLang: 'fr',
          prefEmail: true,
          prefNotif: true
        }
      });
      console.log('👤 Utilisateur admin créé:', adminUser.email);

      // Créer un utilisateur de test
      const testPassword = await bcrypt.hash('test123', 12);
      const testUser = await prisma.user.create({
        data: {
          email: 'test@afriquadis.com',
          name: 'Utilisateur Test',
          passwordHash: testPassword,
          role: 'PATIENT',
          phone: '+228 12345678',
          isActive: true,
          prefLang: 'fr',
          prefEmail: false,
          prefNotif: true
        }
      });
      console.log('👤 Utilisateur test créé:', testUser.email);

      console.log('✅ Base de données initialisée avec succès !');
      console.log('\n📋 Comptes créés:');
      console.log('   🔐 Admin: admin@afriquadis.com / admin123');
      console.log('   👤 Test: test@afriquadis.com / test123');
      
    } else {
      console.log(`✅ Base de données déjà initialisée (${userCount} utilisateurs)`);
      
      // Lister les utilisateurs existants
      const users = await prisma.user.findMany({
        select: { email: true, name: true, role: true }
      });
      
      console.log('\n👥 Utilisateurs existants:');
      users.forEach(user => {
        console.log(`   - ${user.email} (${user.name}) - ${user.role}`);
      });
    }
    
  } catch (error) {
    console.error('❌ Erreur lors de l\'initialisation:', error);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
    console.log('🔌 Déconnexion de la base de données');
  }
}

// Exécuter l'initialisation
initializeDatabase();
