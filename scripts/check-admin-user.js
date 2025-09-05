const { PrismaClient } = require('../src/generated/prisma');

const prisma = new PrismaClient();

async function main() {
  console.log('🔍 Vérification de l\'utilisateur admin...');

  try {
    // Vérifier l'utilisateur admin@gmail.com
    const adminUser = await prisma.user.findUnique({
      where: { email: 'admin@gmail.com' }
    });

    if (adminUser) {
      console.log('✅ Utilisateur admin@gmail.com trouvé :');
      console.log(`- ID: ${adminUser.id}`);
      console.log(`- Email: ${adminUser.email}`);
      console.log(`- Nom: ${adminUser.name}`);
      console.log(`- Rôle: ${adminUser.role}`);
      console.log(`- Mot de passe hashé: ${adminUser.passwordHash ? 'OUI' : 'NON'}`);
      console.log(`- Actif: ${adminUser.isActive}`);
      console.log(`- Créé le: ${adminUser.createdAt}`);
      console.log(`- Dernière connexion: ${adminUser.lastLogin}`);
    } else {
      console.log('❌ Utilisateur admin@gmail.com NON TROUVÉ');
    }

    // Vérifier l'utilisateur admin@afriquadis.com
    const adminAfriquadis = await prisma.user.findUnique({
      where: { email: 'admin@afriquadis.com' }
    });

    if (adminAfriquadis) {
      console.log('\n✅ Utilisateur admin@afriquadis.com trouvé :');
      console.log(`- ID: ${adminAfriquadis.id}`);
      console.log(`- Email: ${adminAfriquadis.email}`);
      console.log(`- Nom: ${adminAfriquadis.name}`);
      console.log(`- Rôle: ${adminAfriquadis.role}`);
      console.log(`- Mot de passe hashé: ${adminAfriquadis.passwordHash ? 'OUI' : 'NON'}`);
      console.log(`- Actif: ${adminAfriquadis.isActive}`);
    } else {
      console.log('\n❌ Utilisateur admin@afriquadis.com NON TROUVÉ');
    }

    // Lister tous les utilisateurs
    const allUsers = await prisma.user.findMany({
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        isActive: true,
        passwordHash: true
      }
    });

    console.log('\n📊 Tous les utilisateurs dans la base de données :');
    allUsers.forEach(user => {
      console.log(`- ${user.email} (${user.name}) - Rôle: ${user.role} - Actif: ${user.isActive} - Mot de passe: ${user.passwordHash ? 'OUI' : 'NON'}`);
    });

  } catch (error) {
    console.error('❌ Erreur lors de la vérification:', error);
  } finally {
    await prisma.$disconnect();
  }
}

main();
