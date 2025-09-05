// Version simplifiée pour Vercel (sans Prisma)
// En production, cette version sera utilisée

export class MockPrismaClient {
  constructor() {
    // Mock client
  }

  // Méthodes mock pour éviter les erreurs
  user = {
    findUnique: () => null,
    findMany: () => [],
    create: () => ({}),
    update: () => ({}),
    delete: () => ({}),
  };

  product = {
    findUnique: () => null,
    findMany: () => [],
    create: () => ({}),
    update: () => ({}),
    delete: () => ({}),
  };

  order = {
    findUnique: () => null,
    findMany: () => [],
    create: () => ({}),
    update: () => ({}),
    delete: () => ({}),
  };

  // Ajoutez d'autres modèles selon vos besoins
}

// Export du client mock
export const prisma = new MockPrismaClient();

// Fonction de connexion mock
export async function connectDB() {
  console.log('Mock database connection (Vercel deployment)');
  return true;
}

// Fonction de déconnexion mock
export async function disconnectDB() {
  console.log('Mock database disconnection (Vercel deployment)');
  return true;
}


