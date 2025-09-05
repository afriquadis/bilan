const { PrismaClient } = require('../src/generated/prisma');

const prisma = new PrismaClient();

async function main() {
  console.log('🔄 Réinitialisation du rate limiting et déverrouillage des comptes...');

  try {
    // Réinitialiser les tentatives de connexion pour tous les utilisateurs
    await prisma.user.updateMany({
      data: {
        loginAttempts: 0,
        lockedUntil: null
      }
    });

    console.log('✅ Tentatives de connexion réinitialisées pour tous les utilisateurs');

    // Vérifier l'état des utilisateurs
    const users = await prisma.user.findMany({
      select: {
        email: true,
        name: true,
        loginAttempts: true,
        lockedUntil: true,
        isActive: true
      }
    });

    console.log('\n📊 État des utilisateurs après réinitialisation :');
    users.forEach(user => {
      console.log(`- ${user.email} (${user.name})`);
      console.log(`  Tentatives: ${user.loginAttempts}`);
      console.log(`  Verrouillé jusqu'à: ${user.lockedUntil || 'Non verrouillé'}`);
      console.log(`  Actif: ${user.isActive}`);
      console.log('');
    });

    console.log('🎉 Rate limiting réinitialisé ! Vous pouvez maintenant vous connecter.');

  } catch (error) {
    console.error('❌ Erreur lors de la réinitialisation:', error);
  } finally {
    await prisma.$disconnect();
  }
}

main();
