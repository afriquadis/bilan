import { NextResponse } from 'next/server';

// Base de données des pathologies AFRIQUADIS (synchronisée avec admin-dashboard.html)
const pathologiesDatabase = [
  { 
    id: 1, 
    name: 'Hypertension artérielle', 
    symptoms: ['Maux de tête fréquents', 'Vertiges', 'Fatigue', 'Vision floue', 'Palpitations', 'Saignements de nez'],
    category: 'Cardiovasculaire',
    recommendedProducts: [2, 12, 5, 16, 9, 3],
    accuracy: 90,
    uses: 445,
    advice: 'Surveillez votre tension artérielle régulièrement. Adoptez une alimentation pauvre en sel et pratiquez une activité physique modérée. Évitez le stress et le tabac.'
  },
  { 
    id: 2, 
    name: 'Diabète', 
    symptoms: ['Soif excessive', 'Urines fréquentes', 'Fatigue', 'Amaigrissement inexpliqué', 'Vision floue', 'Plaies qui cicatrisent mal'],
    category: 'Endocrinienne',
    recommendedProducts: [9, 6, 12, 16, 2, 5],
    accuracy: 87,
    uses: 334,
    advice: 'Contrôlez votre glycémie régulièrement. Adoptez une alimentation équilibrée avec des glucides complexes. Pratiquez une activité physique régulière et maintenez un poids santé.'
  },
  { 
    id: 3, 
    name: 'Anémie', 
    symptoms: ['Fatigue', 'Pâleur', 'Essoufflement', 'Vertiges', 'Palpitations', 'Ongles cassants'],
    category: 'Hématologique',
    recommendedProducts: [4, 8, 20, 13],
    accuracy: 89,
    uses: 234,
    advice: 'Augmentez votre consommation d\'aliments riches en fer (viande rouge, légumes verts). Associez avec de la vitamine C pour améliorer l\'absorption. Évitez le thé et café pendant les repas.'
  },
  { 
    id: 4, 
    name: 'Prostate (HBP)', 
    symptoms: ['Difficulté à uriner', 'Besoin fréquent d\'uriner', 'Jet d\'urine faible', 'Douleur à la miction'],
    category: 'Urologique',
    recommendedProducts: [21, 12, 7, 6, 2, 18],
    accuracy: 92,
    uses: 189,
    advice: 'Buvez suffisamment d\'eau mais évitez les boissons diurétiques le soir. Pratiquez des exercices du plancher pelvien. Consultez régulièrement votre urologue.'
  },
  { 
    id: 5, 
    name: 'Asthme', 
    symptoms: ['Essoufflement', 'Sifflements respiratoires', 'Toux persistante', 'Oppression thoracique'],
    category: 'Respiratoire',
    recommendedProducts: [2, 8, 16, 25],
    accuracy: 88,
    uses: 156,
    advice: 'Évitez les allergènes connus (pollen, poussière, fumée). Utilisez un humidificateur. Pratiquez des exercices de respiration. Gardez votre inhalateur à portée de main.'
  },
  { 
    id: 6, 
    name: 'Tumeur / Cancer', 
    symptoms: ['Fatigue persistante', 'Perte de poids inexpliquée', 'Douleurs localisées', 'Boule anormale', 'Saignements inhabituels'],
    category: 'Oncologique',
    recommendedProducts: [21, 6, 8, 12, 4, 20, 5, 24, 13],
    accuracy: 85,
    uses: 98,
    advice: 'Consultez immédiatement un oncologue. Adoptez une alimentation anti-inflammatoire riche en antioxydants. Maintenez un mode de vie sain et évitez le stress.'
  },
  { 
    id: 7, 
    name: 'Perte de poids (rapide et involontaire)', 
    symptoms: ['Amaigrissement visible', 'Fatigue', 'Faiblesse musculaire', 'Perte d\'appétit'],
    category: 'Métabolique',
    recommendedProducts: [10, 9, 20, 5, 13],
    accuracy: 86,
    uses: 145,
    advice: 'Consultez un médecin pour identifier la cause. Adoptez une alimentation riche en calories et protéines. Pratiquez des exercices de renforcement musculaire.'
  },
  { 
    id: 8, 
    name: 'Épilepsie', 
    symptoms: ['Crises convulsives', 'Perte de conscience temporaire', 'Tremblements involontaires', 'Regard fixe'],
    category: 'Neurologique',
    recommendedProducts: [2, 12, 8],
    accuracy: 91,
    uses: 67,
    advice: 'Prenez vos médicaments antiépileptiques régulièrement. Évitez les facteurs déclenchants (fatigue, stress, alcool). Informez votre entourage sur les gestes d\'urgence.'
  },
  { 
    id: 9, 
    name: 'Hépatite', 
    symptoms: ['Fatigue', 'Jaunisse', 'Urines foncées', 'Douleur côté droit', 'Nausées'],
    category: 'Hépatique',
    recommendedProducts: [1, 12, 8, 10, 20, 24, 6, 15],
    accuracy: 88,
    uses: 123,
    advice: 'Évitez l\'alcool et les médicaments hépatotoxiques. Adoptez une alimentation légère et équilibrée. Reposez-vous suffisamment et hydratez-vous bien.'
  },
  { 
    id: 10, 
    name: 'Ulcère', 
    symptoms: ['Douleur à l\'estomac', 'Brûlure gastrique', 'Nausées', 'Perte d\'appétit', 'Ballonnements'],
    category: 'Digestif',
    recommendedProducts: [6, 8, 24, 18],
    accuracy: 89,
    uses: 178,
    advice: 'Évitez les aliments épicés, acides et l\'alcool. Mangez des petits repas fréquents. Évitez le stress et les médicaments irritants. Consultez un gastro-entérologue.'
  }
];

// Base de données des produits AFRIQUADIS (synchronisée avec admin-dashboard.html)
const productsDatabase = [
  { 
    id: 1, 
    name: 'NEPHROMEDUS', 
    category: 'Médicaments', 
    price: 18000, 
    stock: 25, 
    status: 'available',
    benefits: ['Améliore la fonction rénale', 'Traite les infections urinaires', 'Réduit les calculs rénaux', 'Détoxifie les reins', 'Soulage les douleurs rénales'],
    benefitCategories: ['Rénal', 'Urinaire', 'Détox'],
    mainBenefit: 'Santé rénale et urinaire'
  },
  { 
    id: 2, 
    name: 'CARDIOMAIDE', 
    category: 'Médicaments', 
    price: 18000, 
    stock: 20, 
    status: 'available',
    benefits: ['Renforce le muscle cardiaque', 'Améliore la circulation sanguine', 'Réduit l\'hypertension', 'Prévient les maladies cardiovasculaires', 'Régule le rythme cardiaque'],
    benefitCategories: ['Cardiaque', 'Circulation', 'Prévention'],
    mainBenefit: 'Santé cardiovasculaire'
  },
  { 
    id: 3, 
    name: 'CALCIUMYNOZE', 
    category: 'Médicaments', 
    price: 12000, 
    stock: 30, 
    status: 'available',
    benefits: ['Renforce les os et les dents', 'Prévient l\'ostéoporose', 'Améliore la coagulation sanguine', 'Régule les contractions musculaires', 'Soutient le système nerveux'],
    benefitCategories: ['Ostéoporose', 'Os', 'Muscles'],
    mainBenefit: 'Santé osseuse et musculaire'
  },
  { 
    id: 4, 
    name: 'HEMATODYNE', 
    category: 'Médicaments', 
    price: 6750, 
    stock: 35, 
    status: 'available',
    benefits: ['Augmente la production de globules rouges', 'Traite l\'anémie', 'Améliore l\'oxygénation', 'Renforce le système immunitaire', 'Réduit la fatigue'],
    benefitCategories: ['Anémie', 'Sang', 'Immunité'],
    mainBenefit: 'Production de globules rouges'
  },
  { 
    id: 5, 
    name: 'PALUDOXYNE', 
    category: 'Médicaments', 
    price: 6750, 
    stock: 40, 
    status: 'available',
    benefits: ['Traite le paludisme', 'Réduit la fièvre', 'Combat les parasites', 'Renforce l\'immunité', 'Prévient les récidives'],
    benefitCategories: ['Paludisme', 'Parasites', 'Fièvre'],
    mainBenefit: 'Traitement du paludisme'
  },
  { 
    id: 6, 
    name: 'HBP (BIPROGESTHYLINE)', 
    category: 'Médicaments', 
    price: 18000, 
    stock: 22, 
    status: 'available',
    benefits: ['Traite l\'hypertrophie bénigne de la prostate', 'Améliore la miction', 'Réduit les symptômes urinaires', 'Soulage les douleurs pelviennes', 'Améliore la qualité de vie'],
    benefitCategories: ['Prostate', 'Urinaire', 'Miction'],
    mainBenefit: 'Santé prostatique'
  },
  { 
    id: 7, 
    name: 'DT6 (PHORXYGEXE)', 
    category: 'Médicaments', 
    price: 11250, 
    stock: 28, 
    status: 'available',
    benefits: ['Améliore la fonction sexuelle masculine', 'Augmente la libido', 'Traite la dysfonction érectile', 'Renforce la performance', 'Améliore la confiance'],
    benefitCategories: ['Sexuel', 'Libido', 'Performance'],
    mainBenefit: 'Santé sexuelle masculine'
  },
  { 
    id: 8, 
    name: 'TGZ (TRIGLOBUPHAZIDE)', 
    category: 'Médicaments', 
    price: 18000, 
    stock: 25, 
    status: 'available',
    benefits: ['Réduit la tension artérielle', 'Élimine l\'excès de liquide', 'Prévient les complications cardiaques', 'Améliore la circulation', 'Réduit l\'œdème'],
    benefitCategories: ['Tension', 'Diurétique', 'Cardiaque'],
    mainBenefit: 'Contrôle de la tension artérielle'
  },
  { 
    id: 9, 
    name: 'DIABETHYZOLE', 
    category: 'Médicaments', 
    price: 18000, 
    stock: 20, 
    status: 'available',
    benefits: ['Régule la glycémie', 'Améliore la sensibilité à l\'insuline', 'Prévient les complications du diabète', 'Réduit la fatigue', 'Améliore l\'énergie'],
    benefitCategories: ['Diabète', 'Glycémie', 'Insuline'],
    mainBenefit: 'Contrôle du diabète'
  },
  { 
    id: 10, 
    name: 'CURIFERA', 
    category: 'Médicaments', 
    price: 6750, 
    stock: 32, 
    status: 'available',
    benefits: ['Aide à la perte de poids', 'Améliore le métabolisme', 'Réduit l\'appétit', 'Augmente l\'énergie', 'Détoxifie l\'organisme'],
    benefitCategories: ['Poids', 'Métabolisme', 'Détox'],
    mainBenefit: 'Gestion du poids'
  },
  { 
    id: 11, 
    name: 'TOB (Trilybidinole Orgazmycine Bio)', 
    category: 'Médicaments', 
    price: 9000, 
    stock: 18, 
    status: 'available',
    benefits: ['Améliore la fonction sexuelle féminine', 'Augmente la libido', 'Améliore la satisfaction', 'Renforce la confiance', 'Améliore les relations'],
    benefitCategories: ['Sexuel', 'Libido', 'Féminin'],
    mainBenefit: 'Santé sexuelle féminine'
  },
  { 
    id: 12, 
    name: 'REA (Renfordizyme Arthroliazyde)', 
    category: 'Médicaments', 
    price: 18000, 
    stock: 24, 
    status: 'available',
    benefits: ['Traite les douleurs articulaires', 'Réduit l\'inflammation', 'Améliore la mobilité', 'Renforce les articulations', 'Soulage l\'arthrose'],
    benefitCategories: ['Articulations', 'Douleur', 'Mobilité'],
    mainBenefit: 'Santé articulaire'
  },
  { 
    id: 13, 
    name: 'POLYVITAMINOLE', 
    category: 'Médicaments', 
    price: 9000, 
    stock: 45, 
    status: 'available',
    benefits: ['Complète les carences vitaminiques', 'Renforce l\'immunité', 'Améliore l\'énergie', 'Soutient le métabolisme', 'Prévient les carences'],
    benefitCategories: ['Vitamines', 'Immunité', 'Énergie'],
    mainBenefit: 'Complément vitaminique'
  },
  { 
    id: 14, 
    name: 'POLYVERODE - AIR PLUS', 
    category: 'Médicaments', 
    price: 12000, 
    stock: 30, 
    status: 'available',
    benefits: ['Améliore la fonction respiratoire', 'Traite les problèmes pulmonaires', 'Réduit l\'inflammation', 'Renforce les poumons', 'Améliore l\'oxygénation'],
    benefitCategories: ['Respiratoire', 'Poumons', 'Oxygénation'],
    mainBenefit: 'Santé respiratoire'
  },
  { 
    id: 15, 
    name: 'DEPARASYTHOMIL', 
    category: 'Médicaments', 
    price: 6750, 
    stock: 38, 
    status: 'available',
    benefits: ['Élimine les parasites intestinaux', 'Nettoie le système digestif', 'Améliore l\'absorption des nutriments', 'Renforce l\'immunité', 'Prévient les récidives'],
    benefitCategories: ['Parasites', 'Digestif', 'Nettoyage'],
    mainBenefit: 'Élimination des parasites'
  },
  { 
    id: 16, 
    name: 'THÉ KADEAUT', 
    category: 'Thés', 
    price: 6750, 
    stock: 50, 
    status: 'available',
    benefits: ['Améliore la circulation sanguine', 'Réduit l\'inflammation', 'Renforce le cœur', 'Améliore la digestion', 'Antioxydant naturel'],
    benefitCategories: ['Circulation', 'Cœur', 'Antioxydant'],
    mainBenefit: 'Santé cardiovasculaire'
  },
  { 
    id: 17, 
    name: 'THÉ JUVENYQUA', 
    category: 'Thés', 
    price: 6750, 
    stock: 45, 
    status: 'available',
    benefits: ['Rajeunit la peau', 'Améliore l\'élasticité', 'Réduit les rides', 'Hydrate naturellement', 'Protège contre le vieillissement'],
    benefitCategories: ['Peau', 'Anti-âge', 'Hydratation'],
    mainBenefit: 'Jeunesse de la peau'
  },
  { 
    id: 18, 
    name: 'THÉ RESTFORT', 
    category: 'Thés', 
    price: 6750, 
    stock: 40, 
    status: 'available',
    benefits: ['Améliore le sommeil', 'Réduit le stress', 'Calme l\'anxiété', 'Relaxe les muscles', 'Améliore la qualité du repos'],
    benefitCategories: ['Sommeil', 'Stress', 'Relaxation'],
    mainBenefit: 'Amélioration du sommeil'
  },
  { 
    id: 19, 
    name: 'THÉ QUEYRAT', 
    category: 'Thés', 
    price: 6750, 
    stock: 35, 
    status: 'available',
    benefits: ['Renforce le système immunitaire', 'Combat la fatigue', 'Améliore l\'énergie', 'Protège contre les infections', 'Tonifie l\'organisme'],
    benefitCategories: ['Immunité', 'Énergie', 'Tonifiant'],
    mainBenefit: 'Renforcement immunitaire'
  },
  { 
    id: 20, 
    name: 'THÉ FERTILIA', 
    category: 'Thés', 
    price: 6750, 
    stock: 30, 
    status: 'available',
    benefits: ['Améliore la fertilité féminine', 'Régule les hormones', 'Renforce la santé reproductive', 'Améliore les cycles menstruels', 'Soutient la grossesse'],
    benefitCategories: ['Fertilité', 'Hormones', 'Reproductif'],
    mainBenefit: 'Amélioration de la fertilité'
  },
  { 
    id: 21, 
    name: 'THÉ CANCERYZOLE', 
    category: 'Thés', 
    price: 18000, 
    stock: 15, 
    status: 'available',
    benefits: ['Protège contre le cancer', 'Renforce l\'immunité', 'Antioxydant puissant', 'Détoxifie l\'organisme', 'Soutient les traitements'],
    benefitCategories: ['Cancer', 'Immunité', 'Antioxydant'],
    mainBenefit: 'Protection contre le cancer'
  },
  { 
    id: 22, 
    name: 'MIEL DE PALAIS', 
    category: 'Miels', 
    price: 7500, 
    stock: 25, 
    status: 'available',
    benefits: ['Renforce l\'immunité', 'Antibactérien naturel', 'Améliore la digestion', 'Soulage la toux', 'Énergisant naturel'],
    benefitCategories: ['Immunité', 'Antibactérien', 'Digestion'],
    mainBenefit: 'Renforcement immunitaire'
  },
  { 
    id: 23, 
    name: 'MIEL DE MERE', 
    category: 'Miels', 
    price: 6750, 
    stock: 30, 
    status: 'available',
    benefits: ['Améliore la fertilité', 'Régule les hormones', 'Renforce la santé féminine', 'Soutient la grossesse', 'Améliore la libido'],
    benefitCategories: ['Fertilité', 'Hormones', 'Féminin'],
    mainBenefit: 'Santé féminine'
  },
  { 
    id: 24, 
    name: 'MIEL DE MIRE', 
    category: 'Miels', 
    price: 6750, 
    stock: 28, 
    status: 'available',
    benefits: ['Améliore la vision', 'Protège les yeux', 'Renforce la santé oculaire', 'Réduit la fatigue visuelle', 'Antioxydant pour les yeux'],
    benefitCategories: ['Vision', 'Yeux', 'Antioxydant'],
    mainBenefit: 'Amélioration de la vision'
  },
  { 
    id: 25, 
    name: 'MERE DES POMMADES', 
    category: 'Pommades', 
    price: 1500, 
    stock: 60, 
    status: 'available',
    benefits: ['Hydrate la peau', 'Soulage les irritations', 'Améliore la cicatrisation', 'Protège contre les agressions', 'Adoucit naturellement'],
    benefitCategories: ['Peau', 'Hydratation', 'Cicatrisation'],
    mainBenefit: 'Soins de la peau'
  },
  { 
    id: 26, 
    name: 'BAUME DE THEIRE', 
    category: 'Pommades', 
    price: 7500, 
    stock: 35, 
    status: 'available',
    benefits: ['Soulage les douleurs musculaires', 'Réduit l\'inflammation', 'Améliore la circulation', 'Relaxe les muscles', 'Accélère la récupération'],
    benefitCategories: ['Muscles', 'Douleur', 'Circulation'],
    mainBenefit: 'Soulagement musculaire'
  }
];

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const type = searchParams.get('type');

  if (type === 'pathologies') {
    return NextResponse.json({
      success: true,
      data: pathologiesDatabase
    });
  }

  if (type === 'products') {
    return NextResponse.json({
      success: true,
      data: productsDatabase
    });
  }

  return NextResponse.json({
    success: true,
    data: {
      pathologies: pathologiesDatabase,
      products: productsDatabase
    }
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { symptoms, patientInfo } = body;

    // Algorithme de diagnostic intelligent
    const diagnosticResults = performDiagnostic(symptoms, patientInfo);

    return NextResponse.json({
      success: true,
      data: diagnosticResults
    });
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: 'Erreur lors du diagnostic'
    }, { status: 500 });
  }
}

function performDiagnostic(symptoms: string[], patientInfo: any) {
  const scoredPathologies = pathologiesDatabase.map(pathology => {
    let score = 0;
    let matchedSymptoms: string[] = [];

    // Calcul du score basé sur les symptômes correspondants
    pathology.symptoms.forEach(pathologySymptom => {
      symptoms.forEach(userSymptom => {
        if (userSymptom.toLowerCase().includes(pathologySymptom.toLowerCase()) ||
            pathologySymptom.toLowerCase().includes(userSymptom.toLowerCase())) {
          score += 10;
          matchedSymptoms.push(pathologySymptom);
        }
      });
    });

    // Bonus pour l'âge et le genre
    if (patientInfo.age && patientInfo.gender) {
      if (pathology.name === 'Prostate (HBP)' && patientInfo.gender === 'male' && patientInfo.age > 50) {
        score += 15;
      }
      if (pathology.name === 'Diabète' && patientInfo.age > 40) {
        score += 10;
      }
      if (pathology.name === 'Hypertension artérielle' && patientInfo.age > 35) {
        score += 10;
      }
    }

    return {
      ...pathology,
      score,
      matchedSymptoms,
      confidence: Math.min(95, Math.max(60, score))
    };
  });

  // Trier par score et prendre les 3 meilleures correspondances
  const topPathologies = scoredPathologies
    .filter(p => p.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  // Enrichir avec les produits recommandés
  const enrichedResults = topPathologies.map(pathology => ({
    ...pathology,
    recommendedProducts: pathology.recommendedProducts.map(productId => 
      productsDatabase.find(p => p.id === productId)
    ).filter(Boolean)
  }));

  return {
    pathologies: enrichedResults,
    totalSymptoms: symptoms.length,
    matchedSymptoms: [...new Set(enrichedResults.flatMap(p => p.matchedSymptoms))],
    patientInfo,
    timestamp: new Date().toISOString()
  };
}
