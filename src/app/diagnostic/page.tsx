'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { 
  MagnifyingGlassIcon,
  CheckCircleIcon,
  XCircleIcon,
  ArrowRightIcon,
  UserIcon,
  CalendarIcon,
  ClockIcon,
  ExclamationTriangleIcon,
  HeartIcon,
  CpuChipIcon,
  EyeIcon,
  WrenchScrewdriverIcon,
  ShieldCheckIcon,
  SparklesIcon
} from '@heroicons/react/24/outline';

interface Symptom {
  id: string;
  name: string;
  category: string;
  severity: 'low' | 'medium' | 'high';
  description: string;
}

interface Pathology {
  id: string;
  name: string;
  description: string;
  symptoms: string[];
  confidence: number;
  severity: string;
  category: string;
  recommendations: string[];
  afriquadisKit: {
    id: string;
    name: string;
    description: string;
    products: string[];
    price: string;
  };
  prevention: string[];
  emergency: boolean;
}

interface DiagnosticSession {
  id: string;
  patientInfo: any;
  selectedSymptoms: string[];
  results: Pathology[];
  timestamp: Date;
}

export default function DiagnosticPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [patientInfo, setPatientInfo] = useState({
    name: '',
    age: '',
    gender: '',
    phone: '',
    weight: '',
    height: '',
    medicalHistory: '',
    allergies: '',
    currentMedications: ''
  });
  const [diagnosticResults, setDiagnosticResults] = useState<Pathology[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [currentCategory, setCurrentCategory] = useState<string>('general');
  const [diagnosticSessions, setDiagnosticSessions] = useState<DiagnosticSession[]>([]);

  // Symptômes complets organisés par catégorie
  const symptomsByCategory = {
    general: [
      { id: 'fever', name: 'Fièvre', category: 'Général', severity: 'high', description: 'Température corporelle élevée' },
      { id: 'fatigue', name: 'Fatigue', category: 'Général', severity: 'medium', description: 'Épuisement et manque d\'énergie' },
      { id: 'weight_loss', name: 'Perte de poids', category: 'Général', severity: 'high', description: 'Amaigrissement involontaire' },
      { id: 'night_sweats', name: 'Sueurs nocturnes', category: 'Général', severity: 'medium', description: 'Transpiration excessive la nuit' },
      { id: 'appetite_loss', name: 'Perte d\'appétit', category: 'Général', severity: 'medium', description: 'Diminution de la faim' },
      { id: 'weakness', name: 'Faiblesse générale', category: 'Général', severity: 'medium', description: 'Manque de force physique' }
    ],
    cardiovascular: [
      { id: 'chest_pain', name: 'Douleur thoracique', category: 'Cardiovasculaire', severity: 'high', description: 'Douleur dans la poitrine' },
      { id: 'palpitations', name: 'Palpitations', category: 'Cardiovasculaire', severity: 'high', description: 'Battements cardiaques irréguliers' },
      { id: 'shortness_breath', name: 'Essoufflement', category: 'Cardiovasculaire', severity: 'high', description: 'Difficulté à respirer' },
      { id: 'swelling_legs', name: 'Gonflement des jambes', category: 'Cardiovasculaire', severity: 'medium', description: 'Œdème des membres inférieurs' },
      { id: 'dizziness', name: 'Vertiges', category: 'Cardiovasculaire', severity: 'medium', description: 'Sensation de tournis' }
    ],
    respiratory: [
      { id: 'cough', name: 'Toux', category: 'Respiratoire', severity: 'medium', description: 'Toux sèche ou grasse' },
      { id: 'wheezing', name: 'Sifflements', category: 'Respiratoire', severity: 'high', description: 'Bruits respiratoires anormaux' },
      { id: 'chest_tightness', name: 'Oppression thoracique', category: 'Respiratoire', severity: 'high', description: 'Sensation de compression' },
      { id: 'sputum', name: 'Expectorations', category: 'Respiratoire', severity: 'medium', description: 'Crachats colorés' },
      { id: 'breathing_difficulty', name: 'Difficulté respiratoire', category: 'Respiratoire', severity: 'high', description: 'Respiration laborieuse' }
    ],
    digestive: [
      { id: 'abdominal_pain', name: 'Douleur abdominale', category: 'Digestif', severity: 'medium', description: 'Douleur dans le ventre' },
      { id: 'nausea', name: 'Nausées', category: 'Digestif', severity: 'medium', description: 'Sensation de mal au cœur' },
      { id: 'vomiting', name: 'Vomissements', category: 'Digestif', severity: 'medium', description: 'Rejet du contenu gastrique' },
      { id: 'diarrhea', name: 'Diarrhée', category: 'Digestif', severity: 'medium', description: 'Selles liquides fréquentes' },
      { id: 'constipation', name: 'Constipation', category: 'Digestif', severity: 'low', description: 'Difficulté à évacuer' },
      { id: 'bloating', name: 'Ballonnements', category: 'Digestif', severity: 'low', description: 'Gonflement abdominal' }
    ],
    neurological: [
      { id: 'headache', name: 'Maux de tête', category: 'Neurologique', severity: 'medium', description: 'Douleur dans la tête' },
      { id: 'migraine', name: 'Migraine', category: 'Neurologique', severity: 'high', description: 'Maux de tête intenses' },
      { id: 'seizures', name: 'Crises convulsives', category: 'Neurologique', severity: 'high', description: 'Convulsions ou spasmes' },
      { id: 'numbness', name: 'Engourdissement', category: 'Neurologique', severity: 'medium', description: 'Perte de sensation' },
      { id: 'tingling', name: 'Picotements', category: 'Neurologique', severity: 'medium', description: 'Sensation de fourmillements' },
      { id: 'memory_loss', name: 'Perte de mémoire', category: 'Neurologique', severity: 'high', description: 'Oublis fréquents' }
    ],
    musculoskeletal: [
      { id: 'joint_pain', name: 'Douleur articulaire', category: 'Musculo-squelettique', severity: 'medium', description: 'Douleur dans les articulations' },
      { id: 'muscle_pain', name: 'Douleur musculaire', category: 'Musculo-squelettique', severity: 'medium', description: 'Douleur dans les muscles' },
      { id: 'back_pain', name: 'Mal de dos', category: 'Musculo-squelettique', severity: 'medium', description: 'Douleur dorsale' },
      { id: 'stiffness', name: 'Raideur', category: 'Musculo-squelettique', severity: 'low', description: 'Difficulté de mouvement' },
      { id: 'swelling_joints', name: 'Gonflement articulaire', category: 'Musculo-squelettique', severity: 'medium', description: 'Articulations enflées' }
    ],
    dermatological: [
      { id: 'skin_rash', name: 'Éruption cutanée', category: 'Dermatologique', severity: 'medium', description: 'Boutons ou plaques sur la peau' },
      { id: 'itching', name: 'Démangeaisons', category: 'Dermatologique', severity: 'low', description: 'Sensation de grattage' },
      { id: 'skin_lesions', name: 'Lésions cutanées', category: 'Dermatologique', severity: 'medium', description: 'Blessures ou anomalies de la peau' },
      { id: 'hair_loss', name: 'Perte de cheveux', category: 'Dermatologique', severity: 'low', description: 'Chute de cheveux excessive' },
      { id: 'nail_changes', name: 'Changements des ongles', category: 'Dermatologique', severity: 'low', description: 'Modifications de l\'apparence des ongles' }
    ],
    urological: [
      { id: 'urination_frequency', name: 'Fréquence urinaire', category: 'Urologique', severity: 'medium', description: 'Besoin fréquent d\'uriner' },
      { id: 'urination_pain', name: 'Douleur à la miction', category: 'Urologique', severity: 'medium', description: 'Douleur en urinant' },
      { id: 'blood_urine', name: 'Sang dans les urines', category: 'Urologique', severity: 'high', description: 'Présence de sang dans l\'urine' },
      { id: 'incontinence', name: 'Incontinence', category: 'Urologique', severity: 'medium', description: 'Perte de contrôle urinaire' }
    ],
    gynecological: [
      { id: 'irregular_periods', name: 'Règles irrégulières', category: 'Gynécologique', severity: 'medium', description: 'Cycle menstruel perturbé' },
      { id: 'pelvic_pain', name: 'Douleur pelvienne', category: 'Gynécologique', severity: 'medium', description: 'Douleur dans le bas-ventre' },
      { id: 'vaginal_discharge', name: 'Pertes vaginales', category: 'Gynécologique', severity: 'medium', description: 'Écoulements vaginaux anormaux' }
    ]
  };

  const categories = [
    { id: 'general', name: 'Général', icon: UserIcon, color: 'from-blue-500 to-cyan-500' },
    { id: 'cardiovascular', name: 'Cardiovasculaire', icon: HeartIcon, color: 'from-red-500 to-pink-500' },
    { id: 'respiratory', name: 'Respiratoire', icon: CpuChipIcon, color: 'from-green-500 to-emerald-500' },
    { id: 'digestive', name: 'Digestif', icon: WrenchScrewdriverIcon, color: 'from-yellow-500 to-orange-500' },
    { id: 'neurological', name: 'Neurologique', icon: CpuChipIcon, color: 'from-purple-500 to-indigo-500' },
    { id: 'musculoskeletal', name: 'Musculo-squelettique', icon: WrenchScrewdriverIcon, color: 'from-gray-500 to-slate-500' },
    { id: 'dermatological', name: 'Dermatologique', icon: EyeIcon, color: 'from-teal-500 to-cyan-500' },
    { id: 'urological', name: 'Urologique', icon: ShieldCheckIcon, color: 'from-blue-500 to-indigo-500' },
    { id: 'gynecological', name: 'Gynécologique', icon: HeartIcon, color: 'from-pink-500 to-rose-500' }
  ];

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const response = await fetch('/api/auth/me');
      const data = await response.json();
      
      if (!response.ok || !data.user) {
        router.push('/');
        return;
      }
      
      setUser(data.user);
    } catch (error) {
      console.error('Erreur de vérification auth:', error);
      router.push('/');
    } finally {
      setLoading(false);
    }
  };

  const handleSymptomToggle = (symptomId: string) => {
    setSelectedSymptoms(prev => 
      prev.includes(symptomId) 
        ? prev.filter(id => id !== symptomId)
        : [...prev, symptomId]
    );
  };

  const handleAnalyze = async () => {
    if (selectedSymptoms.length === 0) {
      alert('Veuillez sélectionner au moins un symptôme');
      return;
    }

    setIsAnalyzing(true);

    try {
      // Simulation d'analyse IA avancée
      await new Promise(resolve => setTimeout(resolve, 4000));

      // Analyse basée sur les symptômes sélectionnés
      const results = analyzeSymptoms(selectedSymptoms);
      setDiagnosticResults(results);
      
      // Sauvegarder la session
      const session: DiagnosticSession = {
        id: Date.now().toString(),
        patientInfo,
        selectedSymptoms,
        results,
        timestamp: new Date()
      };
      setDiagnosticSessions(prev => [session, ...prev]);
      
      setCurrentStep(3);
    } catch (error) {
      console.error('Erreur lors de l\'analyse:', error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const analyzeSymptoms = (symptoms: string[]): Pathology[] => {
    // Logique d'analyse IA simulée
    const possiblePathologies: Pathology[] = [
      {
        id: 'malaria',
        name: 'Paludisme',
        description: 'Maladie infectieuse transmise par les moustiques, caractérisée par des accès de fièvre, des frissons et une anémie.',
        symptoms: symptoms,
        confidence: 85,
        severity: 'élevée',
        category: 'infectieuse',
        recommendations: [
          'Consulter un médecin immédiatement',
          'Prendre du repos complet',
          'Boire beaucoup d\'eau',
          'Éviter les moustiques',
          'Surveiller la température'
        ],
        afriquadisKit: {
          id: 'kit_malaria_001',
          name: 'Kit Anti-Paludisme AFRIQUADIS',
          description: 'Traitement naturel et préventif contre le paludisme',
          products: [
            'Artemisia annua (extrait concentré)',
            'Vitamine C naturelle',
            'Complexe anti-oxydant',
            'Immunostimulant naturel'
          ],
          price: '45 000 FCFA'
        },
        prevention: [
          'Utiliser des moustiquaires imprégnées',
          'Éviter les zones humides le soir',
          'Porter des vêtements longs',
          'Utiliser des répulsifs naturels'
        ],
        emergency: true
      },
      {
        id: 'typhoid',
        name: 'Fièvre typhoïde',
        description: 'Infection bactérienne causée par Salmonella typhi, transmise par l\'eau et les aliments contaminés.',
        symptoms: symptoms,
        confidence: 78,
        severity: 'élevée',
        category: 'infectieuse',
        recommendations: [
          'Hospitalisation recommandée',
          'Antibiothérapie adaptée',
          'Hydratation intensive',
          'Repos strict',
          'Surveillance des complications'
        ],
        afriquadisKit: {
          id: 'kit_typhoid_001',
          name: 'Kit Anti-Typhoïde AFRIQUADIS',
          description: 'Traitement naturel et préventif de la fièvre typhoïde',
          products: [
            'Extrait de pépins de pamplemousse',
            'Probiotiques naturels',
            'Complexe immunitaire',
            'Détoxifiant hépatique'
          ],
          price: '38 000 FCFA'
        },
        prevention: [
          'Boire de l\'eau potable',
          'Bien cuire les aliments',
          'Se laver les mains régulièrement',
          'Éviter les aliments crus'
        ],
        emergency: true
      },
      {
        id: 'hypertension',
        name: 'Hypertension artérielle',
        description: 'Élévation anormale de la pression artérielle, facteur de risque cardiovasculaire majeur.',
        symptoms: symptoms,
        confidence: 72,
        severity: 'élevée',
        category: 'cardiovasculaire',
        recommendations: [
          'Surveillance tensionnelle régulière',
          'Modification du mode de vie',
          'Réduction du sel alimentaire',
          'Exercice physique modéré',
          'Gestion du stress'
        ],
        afriquadisKit: {
          id: 'kit_hypertension_001',
          name: 'Kit Anti-Hypertension AFRIQUADIS',
          description: 'Traitement naturel de l\'hypertension artérielle',
          products: [
            'Extrait d\'ail concentré',
            'Oméga-3 naturels',
            'Complexe magnésium-potassium',
            'Antioxydants naturels'
          ],
          price: '52 000 FCFA'
        },
        prevention: [
          'Alimentation équilibrée',
          'Exercice régulier',
          'Limitation du sel',
          'Gestion du poids',
          'Arrêt du tabac'
        ],
        emergency: false
      },
      {
        id: 'diabetes',
        name: 'Diabète',
        description: 'Maladie métabolique caractérisée par un taux de glucose élevé dans le sang.',
        symptoms: symptoms,
        confidence: 68,
        severity: 'élevée',
        category: 'métabolique',
        recommendations: [
          'Contrôle régulier de la glycémie',
          'Alimentation équilibrée',
          'Exercice physique régulier',
          'Surveillance médicale',
          'Gestion du poids'
        ],
        afriquadisKit: {
          id: 'kit_diabetes_001',
          name: 'Kit Anti-Diabète AFRIQUADIS',
          description: 'Régulation naturelle de la glycémie',
          products: [
            'Extrait de cannelle concentré',
            'Chrome picolinate',
            'Complexe de fibres solubles',
            'Antioxydants naturels'
          ],
          price: '42 000 FCFA'
        },
        prevention: [
          'Maintenir un poids santé',
          'Alimentation pauvre en sucres raffinés',
          'Exercice physique régulier',
          'Réduction du stress',
          'Contrôles médicaux réguliers'
        ],
        emergency: false
      },
      {
        id: 'anemia',
        name: 'Anémie',
        description: 'Diminution du nombre de globules rouges ou de leur teneur en hémoglobine.',
        symptoms: symptoms,
        confidence: 64,
        severity: 'moyenne',
        category: 'hématologique',
        recommendations: [
          'Supplémentation en fer',
          'Alimentation riche en fer',
          'Identification de la cause',
          'Surveillance hématologique',
          'Repos selon nécessité'
        ],
        afriquadisKit: {
          id: 'kit_anemia_001',
          name: 'Kit Anti-Anémie AFRIQUADIS',
          description: 'Supplément naturel pour combattre l\'anémie',
          products: [
            'Fer chélaté naturel',
            'Vitamine B12 et folates',
            'Vitamine C pour l\'absorption',
            'Spiruline concentrée'
          ],
          price: '35 000 FCFA'
        },
        prevention: [
          'Alimentation riche en fer',
          'Consommation de vitamine C',
          'Éviter le thé avec les repas',
          'Traitement des parasites intestinaux',
          'Supplémentation préventive'
        ],
        emergency: false
      },
      {
        id: 'gastritis',
        name: 'Gastrite',
        description: 'Inflammation de la muqueuse gastrique causant douleurs et troubles digestifs.',
        symptoms: symptoms,
        confidence: 62,
        severity: 'moyenne',
        category: 'digestive',
        recommendations: [
          'Éviter les aliments irritants',
          'Repas réguliers et petits',
          'Réduction du stress',
          'Arrêt du tabac et alcool',
          'Traitement anti-acide'
        ],
        afriquadisKit: {
          id: 'kit_gastritis_001',
          name: 'Kit Anti-Gastrite AFRIQUADIS',
          description: 'Protection et guérison naturelle de l\'estomac',
          products: [
            'Gel d\'aloe vera concentré',
            'Réglisse déglycyrrhizinée',
            'Probiotiques gastro-résistants',
            'Anti-inflammatoire naturel'
          ],
          price: '32 000 FCFA'
        },
        prevention: [
          'Alimentation non irritante',
          'Gestion du stress',
          'Éviter l\'alcool et tabac',
          'Repas réguliers',
          'Traitement H. pylori si nécessaire'
        ],
        emergency: false
      }
    ];

    return possiblePathologies;
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'text-red-600 bg-red-50 border-red-200';
      case 'medium': return 'text-orange-600 bg-orange-50 border-orange-200';
      case 'low': return 'text-green-600 bg-green-50 border-green-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-blue-50 to-orange-100 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Chargement...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-blue-50 to-orange-100">
      {/* Header */}
      <header className="bg-white/90 backdrop-blur-xl shadow-lg border-b border-white/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            {/* Logo et titre */}
            <div className="flex items-center space-x-3">
              <img 
                src="/logo/afriquadis-logo.jpeg" 
                alt="AFRIQUADIS Logo" 
                className="h-10 w-auto"
              />
              <div>
                <h1 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-blue-600">
                  AFRIQUADIS
                </h1>
                <p className="text-sm text-gray-600">Diagnostic IA - Analyse médicale intelligente</p>
              </div>
            </div>
            <button
              onClick={() => router.push('/dashboard')}
              className="text-gray-600 hover:text-gray-900 transition-colors"
            >
              Retour au tableau de bord
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Progression */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            {[1, 2, 3].map((step) => (
              <div key={step} className="flex items-center">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                  currentStep >= step 
                    ? 'bg-gradient-to-r from-orange-500 to-blue-500 text-white' 
                    : 'bg-gray-200 text-gray-600'
                }`}>
                  {step}
                </div>
                {step < 3 && (
                  <div className={`w-24 h-1 mx-2 ${
                    currentStep > step ? 'bg-gradient-to-r from-orange-500 to-blue-500' : 'bg-gray-200'
                  }`} />
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-2">
            <span className="text-sm text-gray-600">Informations patient</span>
            <span className="text-sm text-gray-600">Symptômes</span>
            <span className="text-sm text-gray-600">Résultats & Prescriptions</span>
          </div>
        </div>

        {/* Étape 1: Informations patient */}
        {currentStep === 1 && (
          <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/60 p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Informations du patient</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Nom complet *</label>
                <input
                  type="text"
                  value={patientInfo.name}
                  onChange={(e) => setPatientInfo(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="Nom du patient"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Âge *</label>
                <input
                  type="number"
                  value={patientInfo.age}
                  onChange={(e) => setPatientInfo(prev => ({ ...prev, age: e.target.value }))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="Âge"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Genre *</label>
                <select
                  value={patientInfo.gender}
                  onChange={(e) => setPatientInfo(prev => ({ ...prev, gender: e.target.value }))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  title="Sélectionner le genre du patient"
                  aria-label="Genre du patient"
                >
                  <option value="">Sélectionner</option>
                  <option value="male">Homme</option>
                  <option value="female">Femme</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Téléphone</label>
                <input
                  type="tel"
                  value={patientInfo.phone}
                  onChange={(e) => setPatientInfo(prev => ({ ...prev, phone: e.target.value }))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="+33 6 12 34 56 78"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Poids (kg)</label>
                <input
                  type="number"
                  value={patientInfo.weight}
                  onChange={(e) => setPatientInfo(prev => ({ ...prev, weight: e.target.value }))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="Poids en kg"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Taille (cm)</label>
                <input
                  type="number"
                  value={patientInfo.height}
                  onChange={(e) => setPatientInfo(prev => ({ ...prev, height: e.target.value }))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="Taille en cm"
                />
              </div>
            </div>

            <div className="mt-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">Antécédents médicaux</label>
              <textarea
                value={patientInfo.medicalHistory}
                onChange={(e) => setPatientInfo(prev => ({ ...prev, medicalHistory: e.target.value }))}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                rows={3}
                placeholder="Maladies, opérations, traitements en cours..."
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Allergies</label>
                <input
                  type="text"
                  value={patientInfo.allergies}
                  onChange={(e) => setPatientInfo(prev => ({ ...prev, allergies: e.target.value }))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="Allergies connues..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Médicaments actuels</label>
                <input
                  type="text"
                  value={patientInfo.currentMedications}
                  onChange={(e) => setPatientInfo(prev => ({ ...prev, currentMedications: e.target.value }))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="Médicaments pris actuellement..."
                />
              </div>
            </div>
            
            <div className="mt-8 flex justify-end">
              <button
                onClick={() => setCurrentStep(2)}
                disabled={!patientInfo.name || !patientInfo.age || !patientInfo.gender}
                className="flex items-center space-x-2 bg-gradient-to-r from-orange-500 to-blue-500 text-white px-6 py-3 rounded-xl hover:shadow-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span>Continuer</span>
                <ArrowRightIcon className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}

        {/* Étape 2: Sélection des symptômes */}
        {currentStep === 2 && (
          <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/60 p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Sélectionnez les symptômes</h2>
            
            {/* Catégories de symptômes */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Catégories de symptômes</h3>
              <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
                {categories.map((category) => {
                  const IconComponent = category.icon;
                  return (
                    <button
                      key={category.id}
                      onClick={() => setCurrentCategory(category.id)}
                      className={`p-3 rounded-xl border-2 transition-all duration-200 text-center ${
                        currentCategory === category.id
                          ? `border-orange-500 bg-gradient-to-r ${category.color} text-white`
                          : 'border-gray-200 hover:border-orange-300 bg-white'
                      }`}
                    >
                      <IconComponent className="w-6 h-6 mx-auto mb-2" />
                      <span className="text-xs font-medium">{category.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Symptômes de la catégorie sélectionnée */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                Symptômes - {categories.find(c => c.id === currentCategory)?.name}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {symptomsByCategory[currentCategory as keyof typeof symptomsByCategory]?.map((symptom) => (
                  <button
                    key={symptom.id}
                    onClick={() => handleSymptomToggle(symptom.id)}
                    className={`p-4 rounded-xl border-2 transition-all duration-200 text-left ${
                      selectedSymptoms.includes(symptom.id)
                        ? 'border-orange-500 bg-orange-50'
                        : 'border-gray-200 hover:border-orange-300'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-gray-900">{symptom.name}</span>
                      <span className={`px-2 py-1 rounded-full text-xs border ${getSeverityColor(symptom.severity)}`}>
                        {symptom.severity === 'high' ? 'Élevé' : symptom.severity === 'medium' ? 'Moyen' : 'Faible'}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600">{symptom.description}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Symptômes sélectionnés */}
            {selectedSymptoms.length > 0 && (
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">
                  Symptômes sélectionnés ({selectedSymptoms.length})
                </h3>
                <div className="flex flex-wrap gap-2">
                  {selectedSymptoms.map((symptomId) => {
                    const symptom = Object.values(symptomsByCategory)
                      .flat()
                      .find(s => s.id === symptomId);
                    if (!symptom) return null;
                    
                    return (
                      <div
                        key={symptomId}
                        className="flex items-center space-x-2 bg-orange-100 text-orange-800 px-3 py-2 rounded-full border border-orange-200"
                      >
                        <span className="text-sm font-medium">{symptom.name}</span>
                        <button
                          onClick={() => handleSymptomToggle(symptomId)}
                          className="text-orange-600 hover:text-orange-800"
                          title="Retirer ce symptôme"
                          aria-label={`Retirer le symptôme ${symptom.name}`}
                        >
                          <XCircleIcon className="w-4 h-4" />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
            
            <div className="flex justify-between">
              <button
                onClick={() => setCurrentStep(1)}
                className="px-6 py-3 text-gray-600 hover:text-gray-900 transition-colors"
              >
                Retour
              </button>
              <button
                onClick={handleAnalyze}
                disabled={selectedSymptoms.length === 0}
                className="flex items-center space-x-2 bg-gradient-to-r from-orange-500 to-blue-500 text-white px-6 py-3 rounded-xl hover:shadow-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <MagnifyingGlassIcon className="w-5 h-5" />
                <span>Analyser avec l'IA AFRIQUADIS</span>
              </button>
            </div>
          </div>
        )}

        {/* Étape 3: Résultats et prescriptions */}
        {currentStep === 3 && diagnosticResults.length > 0 && (
          <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/60 p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Résultats du diagnostic IA</h2>
            
            <div className="space-y-8">
              {diagnosticResults.map((result, index) => (
                <div key={result.id} className="bg-gradient-to-r from-orange-50 to-blue-50 rounded-2xl p-6 border border-orange-200">
                  {/* En-tête de la pathologie */}
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">{result.name}</h3>
                      <p className="text-sm text-gray-600 capitalize">{result.category} • Sévérité: {result.severity}</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CheckCircleIcon className="w-6 h-6 text-green-500" />
                      <span className="text-sm font-medium text-gray-600">
                        Confiance: {result.confidence}%
                      </span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-gray-700 mb-4">{result.description}</p>

                  {/* Symptômes correspondants */}
                  <div className="mb-4">
                    <h4 className="text-sm font-semibold text-gray-800 mb-2">Symptômes correspondants:</h4>
                    <div className="flex flex-wrap gap-2">
                      {result.symptoms.map((symptom, idx) => (
                        <span key={idx} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                          {symptom}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Kit AFRIQUADIS */}
                  <div className="bg-white rounded-xl p-4 mb-4 border border-orange-200">
                    <div className="flex items-center space-x-2 mb-3">
                      <SparklesIcon className="w-5 h-5 text-orange-500" />
                      <h4 className="text-lg font-semibold text-gray-900">Kit AFRIQUADIS Recommandé</h4>
                    </div>
                    <div className="space-y-3">
                      <div>
                        <h5 className="font-medium text-gray-800">{result.afriquadisKit.name}</h5>
                        <p className="text-sm text-gray-600">{result.afriquadisKit.description}</p>
                      </div>
                      <div>
                        <h6 className="text-sm font-medium text-gray-700 mb-1">Produits inclus:</h6>
                        <ul className="text-sm text-gray-600 space-y-1">
                          {result.afriquadisKit.products.map((product, idx) => (
                            <li key={idx} className="flex items-center space-x-2">
                              <CheckCircleIcon className="w-4 h-4 text-green-500" />
                              <span>{product}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="flex items-center justify-between pt-2 border-t border-gray-200">
                        <span className="text-lg font-bold text-orange-600">{result.afriquadisKit.price}</span>
                        <button className="bg-gradient-to-r from-orange-500 to-blue-500 text-white px-4 py-2 rounded-lg hover:shadow-lg transition-all duration-200">
                          Commander le kit
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Recommandations */}
                  <div className="mb-4">
                    <h4 className="text-sm font-semibold text-gray-800 mb-2">Recommandations médicales:</h4>
                    <div className="space-y-2">
                      {result.recommendations.map((recommendation, idx) => (
                        <div key={idx} className="flex items-start space-x-2">
                          <CheckCircleIcon className="w-4 h-4 text-green-500 mt-0.5" />
                          <span className="text-sm text-gray-700">{recommendation}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Prévention */}
                  <div className="mb-4">
                    <h4 className="text-sm font-semibold text-gray-800 mb-2">Mesures de prévention:</h4>
                    <div className="space-y-2">
                      {result.prevention.map((prevention, idx) => (
                        <div key={idx} className="flex items-start space-x-2">
                          <ShieldCheckIcon className="w-4 h-4 text-blue-500 mt-0.5" />
                          <span className="text-sm text-gray-700">{prevention}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Alerte d'urgence */}
                  {result.emergency && (
                    <div className="bg-red-50 border border-red-200 rounded-xl p-4">
                      <div className="flex items-center space-x-2">
                        <ExclamationTriangleIcon className="w-5 h-5 text-red-500" />
                        <span className="font-medium text-red-800">⚠️ URGENCE MÉDICALE</span>
                      </div>
                      <p className="text-sm text-red-700 mt-2">
                        Cette pathologie nécessite une consultation médicale immédiate. 
                        Consultez un médecin dès que possible.
                      </p>
                    </div>
                  )}
                </div>
              ))}
              
              {/* Actions */}
              <div className="flex justify-between pt-6 border-t border-gray-200">
                <button
                  onClick={() => {
                    setCurrentStep(1);
                    setDiagnosticResults([]);
                    setSelectedSymptoms([]);
                    setPatientInfo({ name: '', age: '', gender: '', phone: '', weight: '', height: '', medicalHistory: '', allergies: '', currentMedications: '' });
                  }}
                  className="px-6 py-3 text-gray-600 hover:text-gray-900 transition-colors"
                >
                  Nouveau diagnostic
                </button>
                <button
                  onClick={() => router.push('/dashboard')}
                  className="flex items-center space-x-2 bg-gradient-to-r from-orange-500 to-blue-500 text-white px-6 py-3 rounded-xl hover:shadow-lg transition-all duration-200"
                >
                  <span>Retour au tableau de bord</span>
                  <ArrowRightIcon className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Écran d'analyse */}
        {isAnalyzing && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white rounded-3xl p-8 max-w-md mx-4 text-center">
              <div className="w-16 h-16 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Analyse IA en cours</h3>
              <p className="text-gray-600 mb-4">Notre intelligence artificielle AFRIQUADIS analyse vos symptômes...</p>
              <div className="space-y-2 text-sm text-gray-500">
                <p>• Analyse des symptômes sélectionnés</p>
                <p>• Croisement avec notre base de données médicales</p>
                <p>• Génération des diagnostics probables</p>
                <p>• Préparation des prescriptions AFRIQUADIS</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}