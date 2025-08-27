const { PrismaClient } = require('../src/generated/prisma');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Création de l\'utilisateur admin...');

  // Vérifier si l'admin existe déjà
  const existingAdmin = await prisma.user.findUnique({
    where: { email: 'admin@afriquadis.com' }
  });

  if (existingAdmin) {
    console.log('✅ L\'utilisateur admin existe déjà');
    return;
  }

  // Créer l'utilisateur admin
  const hashedPassword = await bcrypt.hash('admin123', 12);
  
  const admin = await prisma.user.create({
    data: {
      email: 'admin@afriquadis.com',
      name: 'Administrateur AFRIQUADIS',
      passwordHash: hashedPassword,
      phone: '+33 1 23 45 67 89'
    }
  });

  console.log('✅ Utilisateur admin créé avec succès!');
  console.log('📧 Email: admin@afriquadis.com');
  console.log('🔑 Mot de passe: admin123');
  console.log('🔗 Accès admin: http://localhost:3000/admin');
}

main()
  .catch((e) => {
    console.error('❌ Erreur lors de la création de l\'admin:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
