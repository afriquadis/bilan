#!/usr/bin/env node

/**
 * Script de test d'authentification AFRIQUADIS
 * Usage: node scripts/test-auth.js
 */

const { PrismaClient } = require('../src/generated/prisma');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function testAuthentication() {
  try {
    console.log('🧪 Test d\'authentification AFRIQUADIS...');
    
    // Connexion à la base de données
    await prisma.$connect();
    console.log('✅ Connexion à la base de données réussie');
    
    // Lister tous les utilisateurs
    const users = await prisma.user.findMany({
      select: { 
        id: true,
        email: true, 
        name: true, 
        role: true,
        passwordHash: true,
        isActive: true
      }
    });
    
    console.log(`\n👥 ${users.length} utilisateurs trouvés:`);
    
    for (const user of users) {
      console.log(`\n📋 ${user.name} (${user.email})`);
      console.log(`   - Rôle: ${user.role}`);
      console.log(`   - Actif: ${user.isActive ? '✅' : '❌'}`);
      console.log(`   - Mot de passe: ${user.passwordHash ? '✅ Hashé' : '❌ Manquant'}`);
      
      // Test de connexion avec des mots de passe communs
      if (user.passwordHash) {
        const testPasswords = ['admin123', 'test123', 'password', '123456'];
        
        for (const password of testPasswords) {
          const isValid = await bcrypt.compare(password, user.passwordHash);
          if (isValid) {
            console.log(`   🔑 Mot de passe trouvé: "${password}"`);
            break;
          }
        }
      }
    }
    
    // Test de création d'un nouvel utilisateur
    console.log('\n🔧 Test de création d\'utilisateur...');
    
    const testEmail = 'test-auth@afriquadis.com';
    const existingUser = await prisma.user.findUnique({
      where: { email: testEmail }
    });
    
    if (!existingUser) {
      const hashedPassword = await bcrypt.hash('testauth123', 12);
      const newUser = await prisma.user.create({
        data: {
          email: testEmail,
          name: 'Test Auth',
          passwordHash: hashedPassword,
          role: 'PATIENT',
          phone: '+228 99999999',
          isActive: true,
          prefLang: 'fr',
          prefEmail: false,
          prefNotif: true
        }
      });
      
      console.log('✅ Nouvel utilisateur créé:', newUser.email);
      
      // Test de connexion du nouvel utilisateur
      const loginTest = await bcrypt.compare('testauth123', newUser.passwordHash);
      console.log(`🔐 Test de connexion: ${loginTest ? '✅ Réussi' : '❌ Échoué'}`);
      
      // Supprimer l'utilisateur de test
      await prisma.user.delete({ where: { id: newUser.id } });
      console.log('🗑️ Utilisateur de test supprimé');
      
    } else {
      console.log('ℹ️ Utilisateur de test existe déjà');
    }
    
    console.log('\n✅ Tests d\'authentification terminés avec succès !');
    
  } catch (error) {
    console.error('❌ Erreur lors des tests:', error);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
    console.log('🔌 Déconnexion de la base de données');
  }
}

// Exécuter les tests
testAuthentication();
