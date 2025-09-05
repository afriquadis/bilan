const { PrismaClient } = require('../src/generated/prisma');

const prisma = new PrismaClient();

async function main() {
  console.log('🔄 Mise à jour des kits de produits pour les pathologies...');

  try {
    // Définir tous les produits AFRIQUADIS
    const allProducts = [
      'Cardiomaide',
      'REA',
      'Paludoxyne',
      'Thé Kadeaut',
      'Diabéthyzole',
      'Calciumynoze',
      'HBP',
      'Hématodyne',
      'TGZ',
      'Thé Fertilia',
      'Polyvitaminole',
      'Thé Cancéryzole',
      'DT6',
      'Restfort',
      'Mère des pommades',
      'Thé Juvéniqua',
      'Déparazytomil',
      'Curifera',
      'Thé Quyérat',
      'Néphromédus',
      'Polyverode – Air Plus',
      'TOB',
      'FERTILIA'
    ];

    // Créer tous les produits
    console.log('💊 Création des produits AFRIQUADIS...');
    
    for (const productName of allProducts) {
      try {
        await prisma.product.create({
          data: {
            name: productName,
            description: `Produit AFRIQUADIS - ${productName}`,
            price: Math.floor(Math.random() * 10000) + 10000, // Prix entre 10,000 et 20,000 XOF
            category: 'MEDICINAL',
            stock: Math.floor(Math.random() * 50) + 20, // Stock entre 20 et 70
            imageUrl: `/products/${productName.toLowerCase().replace(/\s+/g, '-')}.jpg`
          }
        });
        console.log(`✅ Produit créé: ${productName}`);
      } catch (error) {
        if (error.code === 'P2002') {
          console.log(`⚠️ Produit déjà existant: ${productName}`);
        } else {
          console.error(`❌ Erreur création ${productName}:`, error.message);
        }
      }
    }

    console.log(`✅ ${allProducts.length} produits créés/mis à jour`);

    // Définir les kits de produits pour chaque pathologie
    const pathologyKits = {
      'Hypertension artérielle': {
        name: 'KIT HYPERTENSION ARTERIELLE',
        products: ['Cardiomaide', 'REA', 'Paludoxyne', 'Thé Kadeaut', 'Diabéthyzole', 'Calciumynoze'],
        totalPrice: 95000,
        description: 'Kit complet pour le traitement de l\'hypertension artérielle'
      },
      'Diabète': {
        name: 'KIT DIABETE',
        products: ['Diabéthyzole', 'HBP', 'REA', 'Thé Kadeaut', 'Cardiomaide', 'Paludoxyne'],
        totalPrice: 98000,
        description: 'Kit complet pour le traitement du diabète'
      },
      'Anémie': {
        name: 'KIT ANEMIE',
        products: ['Hématodyne', 'TGZ', 'Thé Fertilia', 'Polyvitaminole'],
        totalPrice: 65000,
        description: 'Kit complet pour le traitement de l\'anémie'
      },
      'Prostate (HBP)': {
        name: 'KIT DE PROSTATE',
        products: ['Thé Cancéryzole', 'REA', 'DT6', 'HBP', 'Cardiomaide', 'Restfort'],
        totalPrice: 85000,
        description: 'Kit complet pour les problèmes de prostate'
      },
      'Asthme': {
        name: 'KIT D\'ASTHME',
        products: ['Cardiomaide', 'TGZ', 'Thé Kadeaut', 'Mère des pommades'],
        totalPrice: 72000,
        description: 'Kit complet pour le traitement de l\'asthme'
      },
      'Tumeur / Cancer': {
        name: 'KIT TUMEUR / CANCER',
        products: ['Thé cancéryzole', 'HBP', 'TGZ', 'REA', 'Hématodyne', 'Thé Juvéniqua', 'Paludoxyne', 'Déparazytomil', 'Polyvitaminole'],
        totalPrice: 120000,
        description: 'Kit complet pour le traitement des tumeurs et cancers'
      },
      'Perte de poids (rapide et involontaire)': {
        name: 'KIT PERTE DE POIDS',
        products: ['Curifera', 'Diabétyzole', 'Thé juvéniqua', 'Déparazytomil', 'Polyvitaminole'],
        totalPrice: 78000,
        description: 'Kit complet pour la perte de poids'
      },
      'Épilepsie': {
        name: 'KIT EPILEPSIE',
        products: ['Cardiomaide', 'REA', 'TGZ', 'Thé Quyérat'],
        totalPrice: 68000,
        description: 'Kit complet pour le traitement de l\'épilepsie'
      },
      'Hépatite': {
        name: 'KIT HEPATITE',
        products: ['Néphromédus', 'REA', 'TGZ', 'Curifera', 'Thé Juvényqua', 'Déparazytomil', 'HBP', 'Polyverode – Air Plus'],
        totalPrice: 110000,
        description: 'Kit complet pour le traitement de l\'hépatite'
      },
      'Ulcère': {
        name: 'KIT ULCERE',
        products: ['HBP', 'TGZ', 'Déparazytomil', 'Thé Restfort'],
        totalPrice: 58000,
        description: 'Kit complet pour le traitement des ulcères'
      },
      'Infertilité féminine': {
        name: 'KIT FECONDITE FEMININE',
        products: ['Thé Fertilia', 'Cardiomaide', 'Déparazytomil', 'TGZ', 'HBP'],
        totalPrice: 75000,
        description: 'Kit complet pour l\'infertilité féminine'
      },
      'Problèmes de vision (yeux)': {
        name: 'KIT DES YEUX',
        products: ['Paludoxyne', 'Cardiomaide', 'Polyvitaminole', 'HBP'],
        totalPrice: 62000,
        description: 'Kit complet pour les problèmes de vision'
      },
      'Troubles de l\'orgasme féminin': {
        name: 'KIT ORGASME FEMININ',
        products: ['TOB', 'HBP', 'Thé Fertilia'],
        totalPrice: 45000,
        description: 'Kit complet pour les troubles de l\'orgasme féminin'
      },
      'Arthrose': {
        name: 'KIT ARTHROSE',
        products: ['HBP', 'Thé Kadeaut', 'REA', 'Cardiomaide', 'Calciuminoze', 'Mère des Pommades'],
        totalPrice: 88000,
        description: 'Kit complet pour le traitement de l\'arthrose'
      },
      'Problème cardiaque': {
        name: 'KIT PROBLÈME CARDIAQUE',
        products: ['REA', 'Cardiomaide', 'Thé Kadeaut'],
        totalPrice: 55000,
        description: 'Kit complet pour les problèmes cardiaques'
      },
      'Problèmes sexuels masculins': {
        name: 'KIT PROBLÈME SEXUEL HOMME',
        products: ['HBP', 'DT6', 'Calciuminoze', 'FERTILIA'],
        totalPrice: 68000,
        description: 'Kit complet pour les problèmes sexuels masculins'
      },
      'Sinusite': {
        name: 'KIT SINUSITE',
        products: ['TGZ', 'HBP', 'Thé Restfort'],
        totalPrice: 42000,
        description: 'Kit complet pour le traitement de la sinusite'
      },
      'Diminution des globules rouges (Hématies)': {
        name: 'KIT HEMATIE',
        products: ['Hématodyne', 'REA', 'Calciumynoze', 'Thé Kadeaut'],
        totalPrice: 65000,
        description: 'Kit complet pour la diminution des globules rouges'
      },
      'Goitre': {
        name: 'KIT GOITRE',
        products: ['Déparazytomil', 'Polyvitaminole', 'TGZ', 'Thé Juvéniqua', 'HBP'],
        totalPrice: 72000,
        description: 'Kit complet pour le traitement du goitre'
      },
      'Goutte': {
        name: 'KIT GOUTTE',
        products: ['Néphromédus', 'HBP', 'Thé Juvéniqua', 'Mère des Pommades'],
        totalPrice: 68000,
        description: 'Kit complet pour le traitement de la goutte'
      },
      'Paludisme sévère': {
        name: 'KIT PALU SEVERE',
        products: ['Paludoxyne', 'Hématodyne', 'REA'],
        totalPrice: 58000,
        description: 'Kit complet pour le paludisme sévère'
      },
      'Fatigue chronique': {
        name: 'KIT FATIGUE CHRONIQUE',
        products: ['Paludoxyne', 'REA', 'Thé Quyérat'],
        totalPrice: 48000,
        description: 'Kit complet pour la fatigue chronique'
      },
      'Baisse du système immunitaire': {
        name: 'KIT SYSTEME IMMUNITAIRE',
        products: ['TGZ', 'REA', 'Thé Restfort'],
        totalPrice: 45000,
        description: 'Kit complet pour renforcer le système immunitaire'
      },
      'Fibrome / Kyste / Myome': {
        name: 'KIT FIBROME, KYSTE, MYOME',
        products: ['HBP', 'TGZ', 'Hématodyne', 'Cardiomaide', 'Thé Restfort'],
        totalPrice: 78000,
        description: 'Kit complet pour les fibromes, kystes et myomes'
      },
      'Hernie / Hydrocèle': {
        name: 'KIT HERNIE, HYDROCELE',
        products: ['HBP', 'TGZ', 'DT6', 'Cardiomaide', 'Calciumynoze', 'Thé Fertilia'],
        totalPrice: 85000,
        description: 'Kit complet pour les hernies et hydrocèles'
      },
      'Maladies virales (SIDA, choléra, COVID, etc.)': {
        name: 'KIT MALADIES VIRALES',
        products: ['Canceryzol', 'Polyverode – Air Plus', 'Déparazytomil', 'Polyvitaminole', 'REA', 'HBP', 'Hématodyne'],
        totalPrice: 115000,
        description: 'Kit complet pour les maladies virales'
      },
      'Épine calcanéenne': {
        name: 'KIT EPINE CALCANEENNE',
        products: ['Polyverode – Air Plus', 'Polyvitaminole', 'Déparazytomil', 'REA', 'Mère des Pommades'],
        totalPrice: 75000,
        description: 'Kit complet pour l\'épine calcanéenne'
      }
    };

    // Mettre à jour chaque pathologie avec son kit de produits
    console.log('🏥 Mise à jour des pathologies avec leurs kits de produits...');
    
    for (const [pathologyName, kitData] of Object.entries(pathologyKits)) {
      const pathology = await prisma.pathology.findFirst({
        where: { name: pathologyName }
      });

      if (pathology) {
        // Créer le kit de produits
        const productKit = await prisma.productKit.create({
          data: {
            name: kitData.name,
            description: kitData.description,
            products: kitData.products,
            totalPrice: kitData.totalPrice,
            currency: 'XOF',
            isActive: true
          }
        });

        // Associer le kit à la pathologie
        await prisma.pathology.update({
          where: { id: pathology.id },
          data: {
            productKitId: productKit.id,
            advice: {
              ...pathology.advice,
              recommendedKit: {
                name: kitData.name,
                products: kitData.products,
                totalPrice: kitData.totalPrice,
                description: kitData.description
              }
            }
          }
        });

        console.log(`✅ Kit créé pour ${pathologyName}: ${kitData.name}`);
      } else {
        console.log(`⚠️ Pathologie non trouvée: ${pathologyName}`);
      }
    }

    console.log('🎉 Mise à jour des kits de produits terminée !');

    // Afficher les statistiques finales
    const totalPathologies = await prisma.pathology.count();
    const totalProducts = await prisma.product.count();
    const totalKits = await prisma.productKit.count();

    console.log('\n📊 Statistiques finales :');
    console.log(`- ${totalPathologies} pathologies`);
    console.log(`- ${totalProducts} produits AFRIQUADIS`);
    console.log(`- ${totalKits} kits de produits créés`);

  } catch (error) {
    console.error('❌ Erreur lors de la mise à jour:', error);
    throw error;
  } finally {
    await prisma.$disconnect();
  }
}

main()
  .catch((error) => {
    console.error('💥 Erreur fatale:', error);
    process.exit(1);
  });
