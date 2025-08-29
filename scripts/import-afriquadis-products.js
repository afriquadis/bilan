const { PrismaClient } = require('@prisma/client');
const afriquadisKits = require('../src/data/afriquadis-kits.json');

const prisma = new PrismaClient();

async function importAfriquadisProducts() {
  try {
    console.log('🚀 Début de l\'import des produits AFRIQUADIS...');
    
    const products = afriquadisKits.produits;
    const kits = afriquadisKits.kits;
    
    let importedCount = 0;
    let skippedCount = 0;
    
    // Importer les produits individuels
    console.log('\n📦 Import des produits individuels...');
    for (const [name, product] of Object.entries(products)) {
      try {
        // Vérifier si le produit existe déjà
        const existingProduct = await prisma.product.findFirst({
          where: { name: name }
        });
        
        if (existingProduct) {
          console.log(`⏭️  Produit déjà existant: ${name}`);
          skippedCount++;
          continue;
        }
        
        // Créer le produit
        await prisma.product.create({
          data: {
            name: name,
            description: product.description,
            price: parseInt(product.prix.replace(/\D/g, '')),
            category: product.categorie,
            stock: 100, // Stock par défaut
            imageUrl: null,
            isActive: true
          }
        });
        
        console.log(`✅ Produit importé: ${name} - ${product.prix}`);
        importedCount++;
        
      } catch (error) {
        console.error(`❌ Erreur lors de l'import de ${name}:`, error.message);
      }
    }
    
    // Importer les kits
    console.log('\n🎁 Import des kits thérapeutiques...');
    for (const [key, kit] of Object.entries(kits)) {
      try {
        const kitName = `KIT ${kit.name}`;
        
        // Vérifier si le kit existe déjà
        const existingKit = await prisma.product.findFirst({
          where: { name: kitName }
        });
        
        if (existingKit) {
          console.log(`⏭️  Kit déjà existant: ${kitName}`);
          skippedCount++;
          continue;
        }
        
        // Créer le kit
        await prisma.product.create({
          data: {
            name: kitName,
            description: `${kit.description} - ${kit.indications}`,
            price: parseInt(kit.price.replace(/\D/g, '')),
            category: kit.category,
            stock: 50, // Stock par défaut pour les kits
            imageUrl: null,
            isActive: true
          }
        });
        
        console.log(`✅ Kit importé: ${kitName} - ${kit.price}`);
        importedCount++;
        
      } catch (error) {
        console.error(`❌ Erreur lors de l'import du kit ${key}:`, error.message);
      }
    }
    
    console.log('\n🎉 Import terminé !');
    console.log(`📊 Résumé:`);
    console.log(`   • Produits importés: ${importedCount}`);
    console.log(`   • Produits ignorés (déjà existants): ${skippedCount}`);
    console.log(`   • Total traité: ${importedCount + skippedCount}`);
    
  } catch (error) {
    console.error('💥 Erreur générale:', error);
  } finally {
    await prisma.$disconnect();
  }
}

// Exécuter l'import
importAfriquadisProducts()
  .then(() => {
    console.log('\n✨ Script terminé avec succès !');
    process.exit(0);
  })
  .catch((error) => {
    console.error('\n💥 Erreur fatale:', error);
    process.exit(1);
  });
