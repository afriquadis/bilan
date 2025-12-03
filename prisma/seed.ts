import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient({
  log: ['query', 'info', 'warn', 'error'],
});

async function main() {
  console.log('🌱 Début du seeding de la base de données AFRIQUADIS...');

  // Nettoyer la base de données (ordre important pour les contraintes FK)
  await prisma.like.deleteMany();
  await prisma.comment.deleteMany();
  await prisma.post.deleteMany();
  await prisma.diagnosticDraft.deleteMany();
  await prisma.bilan.deleteMany();
  await prisma.message.deleteMany();
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.user.deleteMany();
  await prisma.product.deleteMany();
  await prisma.pathology.deleteMany();
  await prisma.productKit.deleteMany();
  await prisma.symptom.deleteMany();
  await prisma.systemLog.deleteMany();
  await prisma.aPIMetric.deleteMany();

  console.log('🧹 Base de données nettoyée');

  // Créer des utilisateurs réels
  const hashedPassword = await bcrypt.hash('password123', 12);

  const admin = await prisma.user.create({
    data: {
      email: 'admin@afriquadis.com',
      name: 'Dr. AfriHealth',
      phone: '+228 90123456',
      passwordHash: hashedPassword,
      role: 'ADMIN',
      prefLang: 'fr',
      prefNotif: true,
      isActive: true,
    },
  });

  const doctor = await prisma.user.create({
    data: {
      email: 'doctor@afriquadis.com',
      name: 'Dr. Koffi Mensah',
      phone: '+228 90123457',
      passwordHash: hashedPassword,
      role: 'DOCTOR',
      prefLang: 'fr',
      prefNotif: true,
      isActive: true,
    },
  });

  const patient1 = await prisma.user.create({
    data: {
      email: 'patient1@example.com',
      name: 'Aïcha Traoré',
      phone: '+228 90123458',
      passwordHash: hashedPassword,
      role: 'PATIENT',
      prefLang: 'fr',
      prefNotif: true,
      isActive: true,
    },
  });

  const patient2 = await prisma.user.create({
    data: {
      email: 'patient2@example.com',
      name: 'Jean-Baptiste Koffi',
      phone: '+228 90123459',
      passwordHash: hashedPassword,
      role: 'PATIENT',
      prefLang: 'fr',
      prefNotif: true,
      isActive: true,
    },
  });

  console.log('👥 Utilisateurs créés');

  // Créer des symptômes réels
  const symptoms = [
    {
      name: 'Fièvre',
      description: 'Élévation de la température corporelle au-dessus de 37,5°C',
      category: 'Général',
      severity: 'Modéré',
      pathologies: ['paludisme', 'infection-urinaire', 'grippe', 'dengue']
    },
    {
      name: 'Maux de tête',
      description: 'Douleur ou gêne dans la région de la tête',
      category: 'Neurologique',
      severity: 'Modéré',
      pathologies: ['hypertension', 'migraine', 'sinusite', 'stress']
    },
    {
      name: 'Fatigue',
      description: 'Sensation de lassitude et de manque d\'énergie',
      category: 'Général',
      severity: 'Léger',
      pathologies: ['anémie', 'diabète', 'thyroïde', 'dépression']
    },
    {
      name: 'Nausées',
      description: 'Sensation de malaise avec envie de vomir',
      category: 'Digestif',
      severity: 'Modéré',
      pathologies: ['grossesse', 'gastro-entérite', 'migraine', 'intoxication']
    },
    {
      name: 'Douleurs articulaires',
      description: 'Douleurs dans les articulations',
      category: 'Musculo-squelettique',
      severity: 'Modéré',
      pathologies: ['arthrite', 'arthrose', 'goutte', 'lupus']
    },
    {
      name: 'Toux',
      description: 'Expulsion brutale et sonore d\'air des poumons',
      category: 'Respiratoire',
      severity: 'Modéré',
      pathologies: ['bronchite', 'asthme', 'pneumonie', 'covid-19']
    },
    {
      name: 'Douleurs abdominales',
      description: 'Douleurs dans la région de l\'abdomen',
      category: 'Digestif',
      severity: 'Modéré',
      pathologies: ['appendicite', 'gastrite', 'colite', 'calculs-biliaires']
    },
    {
      name: 'Difficultés respiratoires',
      description: 'Gêne ou difficulté à respirer normalement',
      category: 'Respiratoire',
      severity: 'Sévère',
      pathologies: ['asthme', 'pneumonie', 'covid-19', 'insuffisance-cardiaque']
    },
    {
      name: 'Éruptions cutanées',
      description: 'Apparition de lésions sur la peau',
      category: 'Dermatologique',
      severity: 'Modéré',
      pathologies: ['allergie', 'eczéma', 'psoriasis', 'varicelle']
    },
    {
      name: 'Perte d\'appétit',
      description: 'Diminution ou absence de désir de manger',
      category: 'Digestif',
      severity: 'Léger',
      pathologies: ['dépression', 'gastrite', 'cancer', 'infection']
    }
  ];

  for (const symptom of symptoms) {
    await prisma.symptom.create({
      data: symptom,
    });
  }

  console.log('🩺 Symptômes créés');

  // Créer des pathologies réelles
  const pathologies = [
    {
      name: 'Paludisme',
      description: 'Maladie infectieuse transmise par les moustiques',
      symptoms: ['fièvre', 'maux de tête', 'fatigue', 'frissons'],
      category: 'Infectieuse',
      severity: 'Sévère',
      advice: {
        prevention: 'Utiliser des moustiquaires, répulsifs et éliminer les eaux stagnantes',
        traitement: 'Consultation médicale urgente, traitement antipaludéen',
        urgence: 'Si fièvre élevée avec convulsions, aller aux urgences'
      }
    },
    {
      name: 'Hypertension artérielle',
      description: 'Pression artérielle élevée de façon permanente',
      symptoms: ['maux de tête', 'fatigue', 'vertiges', 'bourdonnements'],
      category: 'Cardiovasculaire',
      severity: 'Sévère',
      advice: {
        prevention: 'Régime pauvre en sel, exercice régulier, éviter le stress',
        traitement: 'Médicaments antihypertenseurs, suivi médical régulier',
        urgence: 'Si maux de tête violents avec nausées, consulter immédiatement'
      }
    },
    {
      name: 'Diabète de type 2',
      description: 'Trouble du métabolisme du glucose',
      symptoms: ['fatigue', 'soif excessive', 'urination fréquente', 'perte de poids'],
      category: 'Métabolique',
      severity: 'Sévère',
      advice: {
        prevention: 'Alimentation équilibrée, exercice régulier, contrôle du poids',
        traitement: 'Médicaments antidiabétiques, régime alimentaire strict',
        urgence: 'Si perte de conscience ou confusion, urgence médicale'
      }
    },
    {
      name: 'Grippe',
      description: 'Infection virale des voies respiratoires',
      symptoms: ['fièvre', 'toux', 'fatigue', 'douleurs musculaires'],
      category: 'Infectieuse',
      severity: 'Modéré',
      advice: {
        prevention: 'Vaccination annuelle, hygiène des mains, éviter les contacts',
        traitement: 'Repos, hydratation, médicaments symptomatiques',
        urgence: 'Si difficultés respiratoires, consulter un médecin'
      }
    },
    {
      name: 'Anémie',
      description: 'Diminution du nombre de globules rouges',
      symptoms: ['fatigue', 'pâleur', 'essoufflement', 'perte d\'appétit'],
      category: 'Hématologique',
      severity: 'Modéré',
      advice: {
        prevention: 'Alimentation riche en fer, vitamine B12 et acide folique',
        traitement: 'Suppléments de fer, traitement de la cause sous-jacente',
        urgence: 'Si perte de conscience, transfusion sanguine possible'
      }
    },
    {
      name: 'Bronchite',
      description: 'Inflammation des bronches',
      symptoms: ['toux', 'difficultés respiratoires', 'fatigue', 'fièvre légère'],
      category: 'Respiratoire',
      severity: 'Modéré',
      advice: {
        prevention: 'Éviter la fumée, humidifier l\'air, se laver les mains',
        traitement: 'Repos, hydratation, médicaments antitussifs',
        urgence: 'Si fièvre élevée ou difficultés respiratoires importantes'
      }
    }
  ];

  for (const pathology of pathologies) {
    await prisma.pathology.create({
      data: pathology,
    });
  }

  console.log('🏥 Pathologies créées');

  // Créer des produits AFRIQUADIS réels
  const products = [
    {
      name: 'Miel de Palais',
      description: 'Miel naturel pur aux propriétés antibactériennes et cicatrisantes. Idéal pour les maux de gorge, la toux et le renforcement du système immunitaire.',
      price: 2500,
      category: 'Produits Naturels',
      stock: 50,
      imageUrl: '/images/products/miel-palais.jpg'
    },
    {
      name: 'Thé Kadeaut',
      description: 'Mélange de plantes médicinales traditionnelles pour la digestion, la détoxification et le bien-être général.',
      price: 1800,
      category: 'Thés et Infusions',
      stock: 30,
      imageUrl: '/images/products/the-kadeaut.jpg'
    },
    {
      name: 'Cardiomaide',
      description: 'Complément alimentaire naturel pour soutenir la santé cardiovasculaire et réguler la tension artérielle.',
      price: 3500,
      category: 'Compléments Alimentaires',
      stock: 25,
      imageUrl: '/images/products/cardiomaide.jpg'
    },
    {
      name: 'Kit Vitalité',
      description: 'Pack complet de produits naturels pour renforcer l\'immunité et améliorer l\'énergie vitale.',
      price: 8000,
      category: 'Kits Santé',
      stock: 15,
      imageUrl: '/images/products/kit-vitalite.jpg'
    },
    {
      name: 'Gingembre en Poudre',
      description: 'Gingembre séché et réduit en poudre pour faciliter la digestion et réduire les nausées.',
      price: 1200,
      category: 'Épices et Condiments',
      stock: 40,
      imageUrl: '/images/products/gingembre-poudre.jpg'
    },
    {
      name: 'Curcuma Bio',
      description: 'Curcuma biologique aux propriétés anti-inflammatoires et antioxydantes exceptionnelles.',
      price: 2000,
      category: 'Épices et Condiments',
      stock: 35,
      imageUrl: '/images/products/curcuma-bio.jpg'
    },
    {
      name: 'Huile de Neem',
      description: 'Huile végétale pure aux propriétés antibactériennes, antifongiques et cicatrisantes.',
      price: 2800,
      category: 'Huiles Essentielles',
      stock: 20,
      imageUrl: '/images/products/huile-neem.jpg'
    },
    {
      name: 'Sirop Toux Naturel',
      description: 'Sirop à base de plantes pour calmer la toux et apaiser les irritations de la gorge.',
      price: 2200,
      category: 'Médicaments Naturels',
      stock: 45,
      imageUrl: '/images/products/sirop-toux.jpg'
    },
    {
      name: 'Capsules Spiruline',
      description: 'Spiruline en capsules pour un apport complet en protéines, vitamines et minéraux.',
      price: 4000,
      category: 'Compléments Alimentaires',
      stock: 30,
      imageUrl: '/images/products/spiruline-capsules.jpg'
    },
    {
      name: 'Baume Anti-Douleur',
      description: 'Baume à base d\'huiles essentielles pour soulager les douleurs musculaires et articulaires.',
      price: 1500,
      category: 'Soins Externes',
      stock: 25,
      imageUrl: '/images/products/baume-anti-douleur.jpg'
    }
  ];

  for (const product of products) {
    await prisma.product.create({
      data: product,
    });
  }

  console.log('🛍️ Produits AFRIQUADIS créés');

  // Créer des kits de produits
  const productKits = [
    {
      name: 'Kit Anti-Paludisme',
      description: 'Pack complet pour la prévention et le traitement naturel du paludisme',
      products: ['miel-palais', 'the-kadeaut', 'curcuma-bio'],
      totalPrice: 6300,
      currency: 'XOF'
    },
    {
      name: 'Kit Cardio-Protection',
      description: 'Ensemble de produits pour la santé cardiovasculaire',
      products: ['cardiomaide', 'curcuma-bio', 'spiruline-capsules'],
      totalPrice: 9500,
      currency: 'XOF'
    },
    {
      name: 'Kit Digestion',
      description: 'Produits naturels pour améliorer la digestion et le confort digestif',
      products: ['the-kadeaut', 'gingembre-poudre', 'curcuma-bio'],
      totalPrice: 5000,
      currency: 'XOF'
    }
  ];

  for (const kit of productKits) {
    await prisma.productKit.create({
      data: kit,
    });
  }

  console.log('📦 Kits de produits créés');

  // Créer des posts de la communauté
  const posts = [
    {
      userId: admin.id,
      content: 'Bienvenue sur la plateforme AFRIQUADIS ! Découvrez nos produits naturels et notre diagnostic IA pour votre bien-être.',
      imageUrl: '/images/posts/bienvenue.jpg'
    },
    {
      userId: doctor.id,
      content: 'Conseil santé du jour : Une alimentation équilibrée riche en fruits et légumes locaux est la base d\'une bonne santé. Nos produits naturels AFRIQUADIS complètent parfaitement une alimentation saine.',
      imageUrl: '/images/posts/conseil-alimentation.jpg'
    },
    {
      userId: patient1.id,
      content: 'J\'ai testé le Miel de Palais pour mes maux de gorge et c\'est vraiment efficace ! Je recommande vivement.',
      imageUrl: '/images/posts/temoignage-miel.jpg'
    }
  ];

  for (const post of posts) {
    await prisma.post.create({
      data: post,
    });
  }

  console.log('📱 Posts de la communauté créés');

  // Créer des bilans de diagnostic
  const bilans = [
    {
      userId: patient1.id,
      diagnosticSessionId: 'session-001',
      pathologyId: 'paludisme',
      completed: true,
      notes: 'Diagnostic de paludisme confirmé. Recommandation du Kit Anti-Paludisme.'
    },
    {
      userId: patient2.id,
      diagnosticSessionId: 'session-002',
      pathologyId: 'hypertension',
      completed: true,
      notes: 'Hypertension artérielle détectée. Recommandation du Kit Cardio-Protection.'
    }
  ];

  for (const bilan of bilans) {
    await prisma.bilan.create({
      data: bilan,
    });
  }

  console.log('📋 Bilans de diagnostic créés');

  // Créer des commandes
  const order1 = await prisma.order.create({
    data: {
      userId: patient1.id,
      total: 6300,
      status: 'completed',
      trackingCode: 'AFQ-001',
    },
  });

  await prisma.orderItem.create({
    data: {
      orderId: order1.id,
      productId: (await prisma.product.findFirst({ where: { name: 'Miel de Palais' } }))!.id,
      name: 'Miel de Palais',
      quantity: 1,
      price: '2500',
    },
  });

  console.log('🛒 Commandes créées');

  // Créer des messages de support
  const messages = [
    {
      userId: patient1.id,
      from: 'patient',
      content: 'Bonjour, j\'aimerais savoir comment utiliser le Miel de Palais pour mes maux de gorge.'
    },
    {
      userId: patient1.id,
      from: 'conseiller',
      content: 'Bonjour Aïcha ! Pour les maux de gorge, prenez une cuillère à café de Miel de Palais 3 fois par jour, de préférence avant les repas. Vous pouvez aussi l\'ajouter à une tisane chaude.'
    }
  ];

  for (const message of messages) {
    await prisma.message.create({
      data: message,
    });
  }

  console.log('💬 Messages de support créés');

  // Créer des logs système
  await prisma.systemLog.create({
    data: {
      level: 'info',
      message: 'Base de données initialisée avec succès',
      context: { users: 4, products: 10, pathologies: 6 },
    },
  });

  console.log('📊 Logs système créés');

  console.log('✅ Seeding terminé avec succès !');
  console.log('👤 Comptes créés :');
  console.log('   - Admin: admin@afriquadis.com / password123');
  console.log('   - Docteur: doctor@afriquadis.com / password123');
  console.log('   - Patient 1: patient1@example.com / password123');
  console.log('   - Patient 2: patient2@example.com / password123');
}

main()
  .catch((e) => {
    console.error('❌ Erreur lors du seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });