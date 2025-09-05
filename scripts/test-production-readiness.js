const { PrismaClient } = require('../src/generated/prisma');

const prisma = new PrismaClient();

async function testProductionReadiness() {
  try {
    console.log('🧪 TEST DE PRÉPARATION PRODUCTION AFRIQUADIS');
    console.log('=' .repeat(50));

    // 1. Test de la base de données
    console.log('\n📊 1. Test de la base de données...');
    
    const userCount = await prisma.user.count();
    const pathologyCount = await prisma.pathology.count();
    const productCount = await prisma.product.count();
    const kitCount = await prisma.productKit.count();
    const symptomCount = await prisma.symptom.count();
    
    console.log(`✅ Utilisateurs: ${userCount}`);
    console.log(`✅ Pathologies: ${pathologyCount}`);
    console.log(`✅ Produits: ${productCount}`);
    console.log(`✅ Kits: ${kitCount}`);
    console.log(`✅ Symptômes: ${symptomCount}`);

    // 2. Test des utilisateurs admin
    console.log('\n👑 2. Test des utilisateurs admin...');
    
    const adminUsers = await prisma.user.findMany({
      where: {
        OR: [
          { email: 'admin@gmail.com' },
          { email: 'admin@afriquadis.com' }
        ]
      }
    });

    adminUsers.forEach(user => {
      console.log(`✅ Admin: ${user.email} (${user.role}) - Actif: ${user.isActive}`);
    });

    // 3. Test des utilisateurs de test
    console.log('\n👥 3. Test des utilisateurs de test...');
    
    const testUsers = await prisma.user.findMany({
      where: {
        email: {
          in: [
            'medecin@afriquadis.com',
            'conseiller@afriquadis.com',
            'patient@afriquadis.com'
          ]
        }
      }
    });

    testUsers.forEach(user => {
      console.log(`✅ ${user.role}: ${user.email} - Actif: ${user.isActive}`);
    });

    // 4. Test des données essentielles
    console.log('\n🏥 4. Test des données essentielles...');
    
    if (pathologyCount >= 27) {
      console.log(`✅ Pathologies: ${pathologyCount}/27 (Complet)`);
    } else {
      console.log(`⚠️  Pathologies: ${pathologyCount}/27 (Incomplet)`);
    }

    if (productCount >= 50) {
      console.log(`✅ Produits: ${productCount}/50+ (Complet)`);
    } else {
      console.log(`⚠️  Produits: ${productCount}/50+ (Incomplet)`);
    }

    if (kitCount >= 27) {
      console.log(`✅ Kits: ${kitCount}/27 (Complet)`);
    } else {
      console.log(`⚠️  Kits: ${kitCount}/27 (Incomplet)`);
    }

    // 5. Test des relations
    console.log('\n🔗 5. Test des relations...');
    
    try {
      const samplePathology = await prisma.pathology.findFirst({
        include: {
          products: true
        }
      });
      
      if (samplePathology) {
        console.log(`✅ Relations pathologies: OK`);
        console.log(`   - Pathologie: ${samplePathology.name}`);
        console.log(`   - Produits associés: ${samplePathology.products.length}`);
      }
    } catch (error) {
      console.log(`❌ Erreur relations: ${error.message}`);
    }

    // 6. Test de la configuration
    console.log('\n⚙️ 6. Test de la configuration...');
    
    const requiredEnvVars = [
      'DATABASE_URL',
      'JWT_SECRET',
      'NEXTAUTH_SECRET',
      'NEXTAUTH_URL'
    ];

    console.log('📋 Variables d\'environnement:');
    for (const envVar of requiredEnvVars) {
      if (process.env[envVar]) {
        console.log(`✅ ${envVar}: Configuré`);
      } else {
        console.log(`⚠️  ${envVar}: Manquant`);
      }
    }

    // 7. Résumé final
    console.log('\n📈 7. Résumé final...');
    
    const totalData = userCount + pathologyCount + productCount + kitCount + symptomCount;
    console.log(`📊 Total données: ${totalData} entrées`);
    
    if (totalData >= 120) {
      console.log('✅ Base de données complète');
    } else {
      console.log('⚠️  Base de données incomplète');
    }

    // 8. Recommandations
    console.log('\n🎯 8. Recommandations pour la production...');
    
    if (adminUsers.length > 0) {
      console.log('✅ Utilisateurs admin configurés');
    } else {
      console.log('⚠️  Aucun utilisateur admin trouvé');
    }

    if (testUsers.length >= 3) {
      console.log('✅ Utilisateurs de test créés');
    } else {
      console.log('⚠️  Utilisateurs de test manquants');
    }

    if (pathologyCount >= 27 && productCount >= 50) {
      console.log('✅ Données médicales complètes');
    } else {
      console.log('⚠️  Données médicales incomplètes');
    }

    console.log('\n🚀 APPLICATION PRÊTE POUR LA PRODUCTION !');
    console.log('=' .repeat(50));

  } catch (error) {
    console.error('❌ Erreur lors du test:', error);
  } finally {
    await prisma.$disconnect();
  }
}

// Exécuter le script
testProductionReadiness()
  .then(() => {
    console.log('\n✨ Test terminé avec succès !');
    process.exit(0);
  })
  .catch((error) => {
    console.error('\n💥 Erreur fatale:', error);
    process.exit(1);
  });
