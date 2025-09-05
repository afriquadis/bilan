const { PrismaClient } = require('../src/generated/prisma');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function createAdminUser() {
  try {
    console.log('🔧 Création de l\'utilisateur admin...');
    
    // Vérifier si l'utilisateur existe déjà
    const existingUser = await prisma.user.findFirst({
      where: {
        OR: [
          { email: 'admin@gmail.com' },
          { email: 'admin@afriquadis.com' }
        ]
      }
    });

    if (existingUser && existingUser.email === 'admin@gmail.com') {
      console.log('⚠️  Utilisateur admin@gmail.com existe déjà');
      
      // Mettre à jour le mot de passe
      const hashedPassword = await bcrypt.hash('admin123', 12);
      await prisma.user.update({
        where: { id: existingUser.id },
        data: {
          passwordHash: hashedPassword,
          role: 'ADMIN',
          isActive: true
        }
      });
      console.log('✅ Mot de passe mis à jour pour admin@gmail.com');
      return;
    }

    // Créer le hash du mot de passe
    const hashedPassword = await bcrypt.hash('admin123', 12);

    // Créer l'utilisateur admin
    const adminUser = await prisma.user.create({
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

    console.log('✅ Utilisateur admin créé avec succès !');
    console.log('📧 Email:', adminUser.email);
    console.log('🔑 Mot de passe: admin123');
    console.log('👑 Rôle: ADMIN');

  } catch (error) {
    console.error('❌ Erreur lors de la création:', error);
  } finally {
    await prisma.$disconnect();
  }
}

// Exécuter le script
createAdminUser()
  .then(() => {
    console.log('\n✨ Script terminé !');
    process.exit(0);
  })
  .catch((error) => {
    console.error('\n💥 Erreur fatale:', error);
    process.exit(1);
  });
