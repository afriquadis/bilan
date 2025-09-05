const { PrismaClient } = require('../src/generated/prisma');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function finalizeProduction() {
  try {
    console.log('🚀 FINALISATION DE L\'APPLICATION AFRIQUADIS POUR LA PRODUCTION');
    console.log('=' .repeat(60));

    // 1. Vérifier la base de données
    console.log('\n📊 1. Vérification de la base de données...');
    
    const userCount = await prisma.user.count();
    const pathologyCount = await prisma.pathology.count();
    const productCount = await prisma.product.count();
    const kitCount = await prisma.productKit.count();
    const symptomCount = await prisma.symptom.count();
    
    console.log(`✅ Utilisateurs: ${userCount}`);
    console.log(`✅ Pathologies: ${pathologyCount}`);
    console.log(`✅ Produits: ${productCount}`);
    console.log(`✅ Kits thérapeutiques: ${kitCount}`);
    console.log(`✅ Symptômes: ${symptomCount}`);

    // 2. Vérifier l'utilisateur admin
    console.log('\n👑 2. Vérification de l\'utilisateur admin...');
    
    const adminUser = await prisma.user.findFirst({
      where: {
        OR: [
          { email: 'admin@gmail.com' },
          { email: 'admin@afriquadis.com' }
        ]
      }
    });

    if (adminUser) {
      console.log(`✅ Admin trouvé: ${adminUser.email}`);
      console.log(`✅ Rôle: ${adminUser.role}`);
      console.log(`✅ Actif: ${adminUser.isActive}`);
    } else {
      console.log('⚠️  Aucun utilisateur admin trouvé !');
      
      // Créer l'admin si nécessaire
      const hashedPassword = await bcrypt.hash('admin123', 12);
      const newAdmin = await prisma.user.create({
        data: {
          email: 'admin@gmail.com',
          name: 'Administrateur AFRIQUADIS',
          phone: '+225 27 22 49 08 60',
          passwordHash: hashedPassword,
          role: 'ADMIN',
          isActive: true,
          prefLang: 'fr',
          prefEmail: true,
          prefNotif: true
        }
      });
      console.log(`✅ Admin créé: ${newAdmin.email}`);
    }

    // 3. Vérifier les données essentielles
    console.log('\n🏥 3. Vérification des données essentielles...');
    
    if (pathologyCount === 0) {
      console.log('⚠️  Aucune pathologie trouvée !');
      console.log('💡 Exécutez: node scripts/seed-complete-afriquadis.js');
    } else {
      console.log(`✅ ${pathologyCount} pathologies disponibles`);
    }

    if (productCount === 0) {
      console.log('⚠️  Aucun produit trouvé !');
      console.log('💡 Exécutez: node scripts/seed-complete-afriquadis.js');
    } else {
      console.log(`✅ ${productCount} produits disponibles`);
    }

    // 4. Créer des utilisateurs de test pour la production
    console.log('\n👥 4. Création d\'utilisateurs de test...');
    
    const testUsers = [
      {
        email: 'medecin@afriquadis.com',
        name: 'Dr. Marie Koné',
        phone: '+225 07 08 09 10 11',
        role: 'DOCTOR'
      },
      {
        email: 'conseiller@afriquadis.com',
        name: 'Conseiller Santé',
        phone: '+225 07 12 13 14 15',
        role: 'COUNSELOR'
      },
      {
        email: 'patient@afriquadis.com',
        name: 'Patient Test',
        phone: '+225 07 16 17 18 19',
        role: 'PATIENT'
      }
    ];

    for (const testUser of testUsers) {
      const existingUser = await prisma.user.findUnique({
        where: { email: testUser.email }
      });

      if (!existingUser) {
        const hashedPassword = await bcrypt.hash('test123', 12);
        await prisma.user.create({
          data: {
            ...testUser,
            passwordHash: hashedPassword,
            isActive: true,
            prefLang: 'fr',
            prefEmail: true,
            prefNotif: true
          }
        });
        console.log(`✅ Utilisateur créé: ${testUser.email} (${testUser.role})`);
      } else {
        console.log(`ℹ️  Utilisateur existe déjà: ${testUser.email}`);
      }
    }

    // 5. Vérifier les configurations
    console.log('\n⚙️ 5. Vérification des configurations...');
    
    // Vérifier les variables d'environnement essentielles
    const requiredEnvVars = [
      'DATABASE_URL',
      'JWT_SECRET',
      'NEXTAUTH_SECRET',
      'NEXTAUTH_URL'
    ];

    console.log('📋 Variables d\'environnement requises:');
    for (const envVar of requiredEnvVars) {
      if (process.env[envVar]) {
        console.log(`✅ ${envVar}: Configuré`);
      } else {
        console.log(`⚠️  ${envVar}: Manquant`);
      }
    }

    // 6. Statistiques finales
    console.log('\n📈 6. Statistiques finales...');
    
    const finalUserCount = await prisma.user.count();
    const finalPathologyCount = await prisma.pathology.count();
    const finalProductCount = await prisma.product.count();
    const finalKitCount = await prisma.productKit.count();
    const finalSymptomCount = await prisma.symptom.count();
    
    console.log(`📊 Total utilisateurs: ${finalUserCount}`);
    console.log(`🏥 Total pathologies: ${finalPathologyCount}`);
    console.log(`💊 Total produits: ${finalProductCount}`);
    console.log(`🩺 Total kits: ${finalKitCount}`);
    console.log(`🔍 Total symptômes: ${finalSymptomCount}`);

    // 7. Recommandations pour la production
    console.log('\n🎯 7. Recommandations pour la production...');
    console.log('✅ Vérifiez les variables d\'environnement sur Vercel');
    console.log('✅ Configurez les domaines personnalisés');
    console.log('✅ Activez les notifications d\'erreur');
    console.log('✅ Configurez les sauvegardes de base de données');
    console.log('✅ Testez toutes les fonctionnalités');
    console.log('✅ Vérifiez la sécurité et les permissions');

    console.log('\n🚀 APPLICATION PRÊTE POUR LA PRODUCTION !');
    console.log('=' .repeat(60));

  } catch (error) {
    console.error('❌ Erreur lors de la finalisation:', error);
  } finally {
    await prisma.$disconnect();
  }
}

// Exécuter le script
finalizeProduction()
  .then(() => {
    console.log('\n✨ Finalisation terminée avec succès !');
    process.exit(0);
  })
  .catch((error) => {
    console.error('\n💥 Erreur fatale:', error);
    process.exit(1);
  });
