const { PrismaClient } = require('./src/generated/prisma');

const prisma = new PrismaClient();

async function checkAdminUser() {
  try {
    console.log('🔍 Vérification de l\'utilisateur admin...');
    
    const user = await prisma.user.findUnique({
      where: { email: 'admin@gmail.com' }
    });

    if (user) {
      console.log('✅ Utilisateur admin trouvé !');
      console.log('📧 Email:', user.email);
      console.log('👑 Rôle:', user.role);
      console.log('🔒 Mot de passe hashé:', user.passwordHash ? 'Présent' : 'Absent');
      console.log('✅ Actif:', user.isActive);
      console.log('📅 Créé le:', user.createdAt);
    } else {
      console.log('❌ Utilisateur admin non trouvé');
    }

    // Lister tous les utilisateurs
    console.log('\n📋 Tous les utilisateurs:');
    const allUsers = await prisma.user.findMany({
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        isActive: true,
        createdAt: true
      }
    });

    allUsers.forEach(user => {
      console.log(`- ${user.email} (${user.role}) - ${user.isActive ? 'Actif' : 'Inactif'}`);
    });

  } catch (error) {
    console.error('❌ Erreur:', error);
  } finally {
    await prisma.$disconnect();
  }
}

checkAdminUser();
