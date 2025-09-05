const { PrismaClient } = require('../src/generated/prisma');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('🔐 Test d\'authentification directe...');

  try {
    const email = 'admin@gmail.com';
    const password = 'admin123';

    // Trouver l'utilisateur
    const user = await prisma.user.findUnique({
      where: { email: email }
    });

    if (!user) {
      console.log('❌ Utilisateur non trouvé');
      return;
    }

    console.log('✅ Utilisateur trouvé :', user.email);

    // Vérifier le mot de passe
    if (!user.passwordHash) {
      console.log('❌ Pas de mot de passe hashé');
      return;
    }

    const isValid = await bcrypt.compare(password, user.passwordHash);
    console.log('🔑 Vérification du mot de passe :', isValid ? '✅ VALIDE' : '❌ INVALIDE');

    if (isValid) {
      console.log('🎉 Authentification réussie !');
      console.log('Utilisateur :', {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        isActive: user.isActive
      });
    } else {
      console.log('❌ Mot de passe incorrect');
      
      // Afficher le hash pour debug
      console.log('Hash stocké :', user.passwordHash.substring(0, 20) + '...');
      
      // Créer un nouveau hash pour comparaison
      const newHash = await bcrypt.hash(password, 12);
      console.log('Nouveau hash :', newHash.substring(0, 20) + '...');
    }

  } catch (error) {
    console.error('❌ Erreur lors du test:', error);
  } finally {
    await prisma.$disconnect();
  }
}

main();
