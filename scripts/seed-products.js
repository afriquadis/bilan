const { PrismaClient } = require('../src/generated/prisma');

const prisma = new PrismaClient();

const sampleProducts = [
  {
    name: "Paracétamol 500mg",
    description: "Antalgique et antipyrétique pour le traitement de la douleur et de la fièvre. Dosage recommandé : 1 à 2 comprimés toutes les 6 heures.",
    price: 2500,
    category: "Médicaments",
    stock: 150,
    isActive: true
  },
  {
    name: "Vitamine C 1000mg",
    description: "Complément alimentaire riche en vitamine C pour renforcer le système immunitaire. Prendre 1 comprimé par jour avec un verre d'eau.",
    price: 4500,
    category: "Compléments alimentaires",
    stock: 80,
    isActive: true
  },
  {
    name: "Savon Antibactérien",
    description: "Savon liquide antibactérien pour une hygiène optimale. Formule douce pour tous types de peau. 500ml.",
    price: 3200,
    category: "Soins personnels",
    stock: 200,
    isActive: true
  },
  {
    name: "Thermomètre Digital",
    description: "Thermomètre médical digital précis et rapide. Affichage LCD, mémoire des dernières mesures. Idéal pour toute la famille.",
    price: 8500,
    category: "Équipements médicaux",
    stock: 45,
    isActive: true
  },
  {
    name: "Gel d'Aloe Vera",
    description: "Gel naturel d'aloe vera pur à 99%. Apaisant et hydratant pour la peau. 250ml. Produit naturel sans conservateurs.",
    price: 2800,
    category: "Produits naturels",
    stock: 120,
    isActive: true
  },
  {
    name: "Ibuprofène 400mg",
    description: "Anti-inflammatoire non stéroïdien pour le traitement de la douleur et de l'inflammation. 20 comprimés.",
    price: 3800,
    category: "Médicaments",
    stock: 90,
    isActive: true
  },
  {
    name: "Complexe Multivitamines",
    description: "Complexe de vitamines et minéraux essentiels pour le bien-être quotidien. 60 gélules pour 2 mois de traitement.",
    price: 12000,
    category: "Compléments alimentaires",
    stock: 60,
    isActive: true
  },
  {
    name: "Crème Hydratante Visage",
    description: "Crème hydratante pour le visage, adaptée aux peaux sensibles. Enrichie en acide hyaluronique. 50ml.",
    price: 5500,
    category: "Soins personnels",
    stock: 75,
    isActive: true
  },
  {
    name: "Tensiomètre Électronique",
    description: "Tensiomètre automatique pour la mesure de la pression artérielle. Brassard ajustable, écran LCD large.",
    price: 25000,
    category: "Équipements médicaux",
    stock: 25,
    isActive: true
  },
  {
    name: "Huile de Coco Vierge",
    description: "Huile de coco vierge pressée à froid. Utilisable en cuisine et pour les soins de la peau. 500ml.",
    price: 4200,
    category: "Produits naturels",
    stock: 100,
    isActive: true
  }
];

async function seedProducts() {
  try {
    console.log('🌱 Ajout des produits d\'exemple...');
    
    // Vérifier si des produits existent déjà
    const existingProducts = await prisma.product.count();
    if (existingProducts > 0) {
      console.log(`⚠️  ${existingProducts} produits existent déjà dans la base de données.`);
      console.log('Voulez-vous continuer et ajouter ces produits d\'exemple ? (y/N)');
      return;
    }

    // Ajouter les produits
    for (const product of sampleProducts) {
      await prisma.product.create({
        data: product
      });
      console.log(`✅ Produit ajouté: ${product.name}`);
    }

    console.log(`🎉 ${sampleProducts.length} produits d'exemple ajoutés avec succès !`);
    
  } catch (error) {
    console.error('❌ Erreur lors de l\'ajout des produits:', error);
  } finally {
    await prisma.$disconnect();
  }
}

seedProducts();
