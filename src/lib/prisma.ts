import { PrismaClient } from '@prisma/client';

// Client Prisma réel pour la base de données SQLite
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma = globalForPrisma.prisma ?? new PrismaClient({
  log: ['query'],
});

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;

// Fonction de connexion à la base de données
export async function connectDB() {
  try {
    await prisma.$connect();
    console.log('✅ Connexion à la base de données SQLite réussie');
    return true;
  } catch (error) {
    console.error('❌ Erreur de connexion à la base de données:', error);
    return false;
  }
}

// Fonction de déconnexion de la base de données
export async function disconnectDB() {
  try {
    await prisma.$disconnect();
    console.log('✅ Déconnexion de la base de données réussie');
    return true;
  } catch (error) {
    console.error('❌ Erreur de déconnexion:', error);
    return false;
  }
}

// Fonction pour initialiser la base de données avec des données de test
export async function initializeDatabase() {
  try {
    // Vérifier si des utilisateurs existent déjà
    const userCount = await prisma.user.count();
    
    if (userCount === 0) {
      console.log('🔧 Initialisation de la base de données avec des données de test...');
      
      // Créer un utilisateur admin par défaut
      const bcrypt = await import('bcryptjs');
      const hashedPassword = await bcrypt.hash('admin123', 12);
      
      await prisma.user.create({
        data: {
          email: 'admin@afriquadis.com',
          name: 'Administrateur AFRIQUADIS',
          passwordHash: hashedPassword,
          role: 'ADMIN',
          phone: '+228 92543376',
          isActive: true,
          prefLang: 'fr',
          prefEmail: true,
          prefNotif: true
        }
      });

      // Créer un utilisateur de test
      const testPassword = await bcrypt.hash('test123', 12);
      await prisma.user.create({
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

      console.log('✅ Base de données initialisée avec succès');
      console.log('👤 Comptes créés:');
      console.log('   - admin@afriquadis.com / admin123');
      console.log('   - test@afriquadis.com / test123');
    } else {
      console.log(`✅ Base de données déjà initialisée (${userCount} utilisateurs)`);
    }
    
    return true;
  } catch (error) {
    console.error('❌ Erreur lors de l\'initialisation:', error);
    return false;
  }
}


