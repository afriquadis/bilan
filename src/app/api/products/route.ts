import { NextRequest, NextResponse } from 'next/server';

// Produits AFRIQUADIS officiels
const AFRIQUADIS_PRODUCTS = [
  // PRODUITS MÉDICAMENTEUX
  {
    id: '1',
    name: 'NEPHROMEDUS',
    description: 'Produit naturel pour le traitement des troubles rénaux et urinaires. Formule traditionnelle africaine.',
    price: 18000,
    category: 'Médicaments',
    stock: 25,
    isActive: true,
    createdAt: '2025-01-01T00:00:00Z',
    imageUrl: '/images/products/nephromedus.jpg',
    benefits: [
      'Améliore la fonction rénale',
      'Traite les infections urinaires',
      'Réduit les calculs rénaux',
      'Détoxifie les reins',
      'Soulage les douleurs rénales'
    ],
    benefitCategories: ['Rénal', 'Urinaire', 'Détox'],
    mainBenefit: 'Santé rénale et urinaire'
  },
  {
    id: '2',
    name: 'CARDIOMAIDE',
    description: 'Complexe cardiovasculaire naturel pour maintenir la santé du cœur et améliorer la circulation sanguine.',
    price: 18000,
    category: 'Médicaments',
    stock: 20,
    isActive: true,
    createdAt: '2025-01-01T00:00:00Z',
    imageUrl: '/images/products/cardiomaide.jpg',
    benefits: [
      'Renforce le muscle cardiaque',
      'Améliore la circulation sanguine',
      'Réduit l\'hypertension',
      'Prévient les maladies cardiovasculaires',
      'Régule le rythme cardiaque'
    ],
    benefitCategories: ['Cardiaque', 'Circulation', 'Prévention'],
    mainBenefit: 'Santé cardiovasculaire'
  },
  {
    id: '3',
    name: 'CALCIUMYNOZE',
    description: 'Supplément de calcium naturel pour renforcer les os et les dents. Essentiel pour la croissance et la solidité osseuse.',
    price: 12000,
    category: 'Médicaments',
    stock: 30,
    isActive: true,
    createdAt: '2025-01-01T00:00:00Z',
    imageUrl: '/images/products/calciumynoze.jpg',
    benefits: [
      'Renforce les os et les dents',
      'Prévient l\'ostéoporose',
      'Améliore la densité osseuse',
      'Favorise la croissance',
      'Réduit les fractures'
    ],
    benefitCategories: ['Osseux', 'Croissance', 'Prévention'],
    mainBenefit: 'Santé osseuse et dentaire'
  },
  {
    id: '4',
    name: 'HEMATODYNE',
    description: 'Produit naturel pour traiter les troubles sanguins et améliorer la qualité du sang.',
    price: 6750,
    category: 'Médicaments',
    stock: 35,
    isActive: true,
    createdAt: '2025-01-01T00:00:00Z',
    imageUrl: '/images/products/hematodyne.jpg',
    benefits: [
      'Améliore la qualité du sang',
      'Traite l\'anémie',
      'Renforce les globules rouges',
      'Améliore la circulation',
      'Augmente l\'énergie'
    ],
    benefitCategories: ['Sanguin', 'Énergétique', 'Circulation'],
    mainBenefit: 'Santé sanguine et énergie'
  },
  {
    id: '5',
    name: 'PALUDOXYNE',
    description: 'Traitement naturel contre le paludisme. Formule traditionnelle africaine efficace contre les parasites du paludisme.',
    price: 6750,
    category: 'Médicaments',
    stock: 40,
    isActive: true,
    createdAt: '2025-01-01T00:00:00Z',
    imageUrl: '/images/products/paludoxyne.jpg',
    benefits: [
      'Traite le paludisme',
      'Élimine les parasites',
      'Réduit la fièvre',
      'Renforce l\'immunité',
      'Prévient les rechutes'
    ],
    benefitCategories: ['Antiparasitaire', 'Immunitaire', 'Antipyrétique'],
    mainBenefit: 'Traitement du paludisme'
  },
  {
    id: '6',
    name: 'HBP (BIPROGESTHYLINE)',
    description: 'Traitement naturel pour l\'hypertrophie bénigne de la prostate. Soulage les symptômes urinaires.',
    price: 18000,
    category: 'Médicaments',
    stock: 15,
    isActive: true,
    createdAt: '2025-01-01T00:00:00Z',
    imageUrl: '/images/products/hbp.jpg',
    benefits: [
      'Traite l\'hypertrophie de la prostate',
      'Soulage les symptômes urinaires',
      'Améliore la miction',
      'Réduit les douleurs',
      'Prévient les complications'
    ],
    benefitCategories: ['Urologique', 'Anti-inflammatoire', 'Prévention'],
    mainBenefit: 'Santé prostatique'
  },
  {
    id: '7',
    name: 'DT6 (PHORXYGEXE)',
    description: 'Produit naturel pour le traitement des troubles digestifs et la régulation du transit intestinal.',
    price: 11250,
    category: 'Médicaments',
    stock: 28,
    isActive: true,
    createdAt: '2025-01-01T00:00:00Z',
    imageUrl: '/images/products/dt6.jpg',
    benefits: [
      'Traite les troubles digestifs',
      'Régule le transit intestinal',
      'Soulage les ballonnements',
      'Améliore la digestion',
      'Réduit les douleurs abdominales'
    ],
    benefitCategories: ['Digestif', 'Régulateur', 'Confort'],
    mainBenefit: 'Santé digestive'
  },
  {
    id: '8',
    name: 'TGZ (TRIGLOBUPHAZIDE)',
    description: 'Traitement naturel pour les troubles de la thyroïde et la régulation hormonale.',
    price: 18000,
    category: 'Médicaments',
    stock: 18,
    isActive: true,
    createdAt: '2025-01-01T00:00:00Z',
    imageUrl: '/images/products/tgz.jpg',
    benefits: [
      'Régule la fonction thyroïdienne',
      'Équilibre les hormones',
      'Améliore le métabolisme',
      'Réduit la fatigue',
      'Stabilise le poids'
    ],
    benefitCategories: ['Hormonal', 'Métabolique', 'Énergétique'],
    mainBenefit: 'Santé thyroïdienne'
  },
  {
    id: '9',
    name: 'DIABETHYZOLE',
    description: 'Traitement naturel pour le diabète. Aide à réguler la glycémie et améliorer la sensibilité à l\'insuline.',
    price: 18000,
    category: 'Médicaments',
    stock: 22,
    isActive: true,
    createdAt: '2025-01-01T00:00:00Z',
    imageUrl: '/images/products/diabethyzole.jpg',
    benefits: [
      'Régule la glycémie',
      'Améliore la sensibilité à l\'insuline',
      'Prévient les complications',
      'Réduit la résistance à l\'insuline',
      'Stabilise le diabète'
    ],
    benefitCategories: ['Glycémique', 'Métabolique', 'Prévention'],
    mainBenefit: 'Gestion du diabète'
  },
  {
    id: '10',
    name: 'CURIFERA',
    description: 'Produit naturel pour le traitement des troubles de la peau et la cicatrisation des plaies.',
    price: 6750,
    category: 'Médicaments',
    stock: 45,
    isActive: true,
    createdAt: '2025-01-01T00:00:00Z',
    imageUrl: '/images/products/curifera.jpg',
    benefits: [
      'Traite les troubles de la peau',
      'Accélère la cicatrisation',
      'Anti-inflammatoire cutané',
      'Hydrate la peau',
      'Prévient les infections'
    ],
    benefitCategories: ['Dermatologique', 'Cicatrisation', 'Anti-inflammatoire'],
    mainBenefit: 'Santé cutanée'
  },
  {
    id: '11',
    name: 'TOB (Trilybidinole Orgazmycine Bio)',
    description: 'Produit naturel pour améliorer la vitalité et l\'énergie masculine.',
    price: 9000,
    category: 'Médicaments',
    stock: 20,
    isActive: true,
    createdAt: '2025-01-01T00:00:00Z',
    imageUrl: '/images/products/tob.jpg'
  },
  {
    id: '12',
    name: 'REA (Renfordizyme Arthroliazyde)',
    description: 'Traitement naturel pour les douleurs articulaires et les problèmes de mobilité.',
    price: 18000,
    category: 'Médicaments',
    stock: 25,
    isActive: true,
    createdAt: '2025-01-01T00:00:00Z',
    imageUrl: '/images/products/rea.jpg'
  },
  {
    id: '13',
    name: 'POLYVITAMINOLE',
    description: 'Complexe multivitaminé naturel pour renforcer l\'immunité et combler les carences nutritionnelles.',
    price: 9000,
    category: 'Médicaments',
    stock: 50,
    isActive: true,
    createdAt: '2025-01-01T00:00:00Z',
    imageUrl: '/images/products/polyvitaminole.jpg'
  },
  {
    id: '14',
    name: 'POLYVERODE - AIR PLUS',
    description: 'Produit naturel pour améliorer la respiration et traiter les troubles respiratoires.',
    price: 12000,
    category: 'Médicaments',
    stock: 30,
    isActive: true,
    createdAt: '2025-01-01T00:00:00Z',
    imageUrl: '/images/products/polyverode.jpg'
  },
  {
    id: '15',
    name: 'DEPARASYTHOMIL',
    description: 'Traitement naturel antiparasitaire pour éliminer les parasites intestinaux.',
    price: 6750,
    category: 'Médicaments',
    stock: 40,
    isActive: true,
    createdAt: '2025-01-01T00:00:00Z',
    imageUrl: '/images/products/deparasythomil.jpg'
  },

  // THÉS AFRIQUADIS
  {
    id: '16',
    name: 'THÉ KADEAUT',
    description: 'Thé traditionnel africain aux propriétés digestives et apaisantes.',
    price: 6750,
    category: 'Thés',
    stock: 60,
    isActive: true,
    createdAt: '2025-01-01T00:00:00Z',
    imageUrl: '/images/products/the-kadeaut.jpg',
    benefits: [
      'Améliore la digestion',
      'Soulage les maux d\'estomac',
      'Réduit les ballonnements',
      'Calme les nausées',
      'Facilite le transit intestinal'
    ],
    benefitCategories: ['Digestif', 'Apaisant', 'Confort'],
    mainBenefit: 'Digestion et confort digestif'
  },
  {
    id: '17',
    name: 'THÉ JUVENYQUA',
    description: 'Thé rajeunissant aux antioxydants naturels pour maintenir la jeunesse cellulaire.',
    price: 6750,
    category: 'Thés',
    stock: 55,
    isActive: true,
    createdAt: '2025-01-01T00:00:00Z',
    imageUrl: '/images/products/the-juvenyqua.jpg'
  },
  {
    id: '18',
    name: 'THÉ RESTFORT',
    description: 'Thé relaxant pour favoriser le sommeil et réduire le stress.',
    price: 6750,
    category: 'Thés',
    stock: 50,
    isActive: true,
    createdAt: '2025-01-01T00:00:00Z',
    imageUrl: '/images/products/the-restfort.jpg'
  },
  {
    id: '19',
    name: 'THÉ QUEYRAT',
    description: 'Thé thérapeutique aux propriétés médicinales traditionnelles africaines.',
    price: 6750,
    category: 'Thés',
    stock: 45,
    isActive: true,
    createdAt: '2025-01-01T00:00:00Z',
    imageUrl: '/images/products/the-queyrat.jpg'
  },
  {
    id: '20',
    name: 'THÉ FERTILIA',
    description: 'Thé naturel pour améliorer la fertilité et la santé reproductive.',
    price: 6750,
    category: 'Thés',
    stock: 35,
    isActive: true,
    createdAt: '2025-01-01T00:00:00Z',
    imageUrl: '/images/products/the-fertilia.jpg'
  },
  {
    id: '21',
    name: 'THÉ CANCERYZOLE',
    description: 'Thé préventif aux propriétés anticancéreuses et antioxydantes puissantes.',
    price: 18000,
    category: 'Thés',
    stock: 25,
    isActive: true,
    createdAt: '2025-01-01T00:00:00Z',
    imageUrl: '/images/products/the-canceryzole.jpg'
  },

  // MIELS AFRIQUADIS
  {
    id: '22',
    name: 'MIEL DE PALAIS',
    description: 'Miel naturel de palais aux propriétés nutritives et thérapeutiques exceptionnelles.',
    price: 7500,
    category: 'Miels',
    stock: 40,
    isActive: true,
    createdAt: '2025-01-01T00:00:00Z',
    imageUrl: '/images/products/miel-palais.jpg',
    benefits: [
      'Renforce le système immunitaire',
      'Soulage les maux de gorge',
      'Accélère la cicatrisation',
      'Anti-inflammatoire naturel',
      'Riche en antioxydants'
    ],
    benefitCategories: ['Immunitaire', 'Cicatrisation', 'Antioxydant'],
    mainBenefit: 'Immunité et cicatrisation'
  },
  {
    id: '23',
    name: 'MIEL DE MERE',
    description: 'Miel traditionnel de mère, riche en nutriments et propriétés cicatrisantes.',
    price: 6750,
    category: 'Miels',
    stock: 35,
    isActive: true,
    createdAt: '2025-01-01T00:00:00Z',
    imageUrl: '/images/products/miel-mere.jpg'
  },
  {
    id: '24',
    name: 'MIEL DE MIRE',
    description: 'Miel pur de mire aux vertus médicinales et nutritives naturelles.',
    price: 6750,
    category: 'Miels',
    stock: 30,
    isActive: true,
    createdAt: '2025-01-01T00:00:00Z',
    imageUrl: '/images/products/miel-mire.jpg'
  },

  // POMMADES AFRIQUADIS
  {
    id: '25',
    name: 'MERE DES POMMADES',
    description: 'Pommade universelle aux propriétés cicatrisantes et anti-inflammatoires.',
    price: 1500,
    category: 'Pommades',
    stock: 100,
    isActive: true,
    createdAt: '2025-01-01T00:00:00Z',
    imageUrl: '/images/products/mere-pommades.jpg'
  },
  {
    id: '26',
    name: 'BAUME DE THEIRE',
    description: 'Baume thérapeutique pour le traitement des douleurs musculaires et articulaires.',
    price: 7500,
    category: 'Pommades',
    stock: 50,
    isActive: true,
    createdAt: '2025-01-01T00:00:00Z',
    imageUrl: '/images/products/baume-theire.jpg'
  }
];

// GET - Récupérer tous les produits actifs
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category');
    const search = searchParams.get('search');

    let products = [...AFRIQUADIS_PRODUCTS];

    // Filtrer par catégorie
    if (category && category !== 'all') {
      products = products.filter(product => 
        product.category.toLowerCase() === category.toLowerCase()
      );
    }

    // Filtrer par recherche
    if (search) {
      const searchLower = search.toLowerCase();
      products = products.filter(product => 
        product.name.toLowerCase().includes(searchLower) ||
        product.description.toLowerCase().includes(searchLower)
      );
    }

    // Trier par date de création (plus récent en premier)
    products.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

    return NextResponse.json({ 
      success: true, 
      products 
    });

  } catch (error) {
    console.error('Erreur lors de la récupération des produits:', error);
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 });
  }
}
