'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  HeartIcon, 
  CpuChipIcon, 
  CheckCircleIcon,
  ExclamationTriangleIcon,
  BeakerIcon,
  DocumentTextIcon,
  PhoneIcon,
  ShoppingCartIcon,
  ShieldCheckIcon,
  UserIcon,
  EnvelopeIcon,
  ClipboardDocumentListIcon,
  DocumentArrowDownIcon,
  BookmarkIcon
} from '@heroicons/react/24/outline';

// Interface pour les données du patient
interface PatientInfo {
  firstName: string;
  lastName: string;
  age: number;
  gender: string;
  phone?: string;
  email?: string;
  address?: string;
  medicalHistory?: string;
  allergies?: string;
  currentMedications?: string;
}

// Interface pour les résultats de diagnostic
interface DiagnosticResult {
  pathologies: Array<{
    id: number;
    name: string;
    symptoms: string[];
    category: string;
    recommendedProducts: Array<{
      id: number;
      name: string;
      price: number;
      category: string;
      benefits: string[];
      mainBenefit: string;
    }>;
    score: number;
    matchedSymptoms: string[];
    confidence: number;
    advice: string;
  }>;
  totalSymptoms: number;
  matchedSymptoms: string[];
  patientInfo: PatientInfo;
  timestamp: string;
}

const DiagnosticPage: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [symptoms, setSymptoms] = useState<string[]>([]);
  const [patientInfo, setPatientInfo] = useState<PatientInfo>({
    firstName: '',
    lastName: '',
    age: 0,
    gender: '',
    phone: '',
    email: '',
    address: '',
    medicalHistory: '',
    allergies: '',
    currentMedications: ''
  });
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisProgress, setAnalysisProgress] = useState(0);
  const [diagnosticResults, setDiagnosticResults] = useState<DiagnosticResult | null>(null);

  const steps = [
    {
      title: 'Informations de base',
      description: 'Donnez-nous vos informations personnelles pour un diagnostic personnalisé',
      icon: UserIcon
    },
    {
      title: 'Symptômes détaillés',
      description: 'Décrivez vos symptômes actuels avec précision',
      icon: HeartIcon
    },
    {
      title: 'Analyse IA AFRIQUADIS',
      description: 'Notre intelligence artificielle analyse vos informations',
      icon: CpuChipIcon
    },
    {
      title: 'Résultats & Recommandations',
      description: 'Votre diagnostic personnalisé avec kits produits AFRIQUADIS',
      icon: CheckCircleIcon
    }
  ];

  // Base de données des symptômes classés par catégorie
  const symptomsByCategory = [
    {
      category: 'Cardiovasculaire',
      icon: '❤️',
      color: 'from-red-500 to-red-600',
      symptoms: [
        'Maux de tête fréquents', 'Vertiges', 'Palpitations', 'Douleur à la poitrine', 
        'Essoufflement', 'Gonflement des pieds', 'Vision floue', 'Saignements de nez'
      ]
    },
    {
      category: 'Endocrinien',
      icon: '🔄',
      color: 'from-blue-500 to-blue-600',
      symptoms: [
        'Soif excessive', 'Urines fréquentes', 'Amaigrissement inexpliqué', 
        'Plaies qui cicatrisent mal', 'Gonflement au cou', 'Difficulté à avaler', 
        'Sensation d\'étouffement'
      ]
    },
    {
      category: 'Hématologique',
      icon: '🩸',
      color: 'from-pink-500 to-pink-600',
      symptoms: [
        'Pâleur', 'Ongles cassants', 'Diminution des globules rouges'
      ]
    },
    {
      category: 'Urologique',
      icon: '🚽',
      color: 'from-green-500 to-green-600',
      symptoms: [
        'Difficulté à uriner', 'Besoin fréquent d\'uriner', 'Jet d\'urine faible', 
        'Douleur à la miction', 'Grosseur au niveau de l\'aine', 'Douleur ou gêne en position debout'
      ]
    },
    {
      category: 'Respiratoire',
      icon: '🫁',
      color: 'from-cyan-500 to-cyan-600',
      symptoms: [
        'Sifflements respiratoires', 'Toux persistante', 'Oppression thoracique', 
        'Nez bouché', 'Douleur au visage', 'Écoulement nasal', 'Maux de tête frontaux'
      ]
    },
    {
      category: 'Oncologique',
      icon: '🎗️',
      color: 'from-purple-500 to-purple-600',
      symptoms: [
        'Perte de poids inexpliquée', 'Douleurs localisées', 'Boule anormale', 
        'Saignements inhabituels'
      ]
    },
    {
      category: 'Neurologique',
      icon: '🧠',
      color: 'from-indigo-500 to-indigo-600',
      symptoms: [
        'Crises convulsives', 'Perte de conscience temporaire', 'Tremblements involontaires', 
        'Regard fixe'
      ]
    },
    {
      category: 'Hépatique',
      icon: '🫀',
      color: 'from-yellow-500 to-yellow-600',
      symptoms: [
        'Jaunisse', 'Urines foncées', 'Douleur côté droit', 'Nausées', 'Vomissements'
      ]
    },
    {
      category: 'Digestif',
      icon: '🍽️',
      color: 'from-orange-500 to-orange-600',
      symptoms: [
        'Brûlure gastrique', 'Ballonnements', 'Douleur au talon', 
        'Sensation de piqûre sous le pied'
      ]
    },
    {
      category: 'Gynécologique',
      icon: '👩',
      color: 'from-rose-500 to-rose-600',
      symptoms: [
        'Cycles menstruels irréguliers', 'Douleurs pelviennes', 'Règles très abondantes', 
        'Règles très faibles', 'Difficulté à concevoir', 'Douleur pendant les rapports', 
        'Baisse de désir sexuel'
      ]
    },
    {
      category: 'Musculo-squelettique',
      icon: '🦴',
      color: 'from-gray-500 to-gray-600',
      symptoms: [
        'Douleur articulaire', 'Raideur', 'Gonflement des articulations', 
        'Diminution de la mobilité', 'Douleur articulaire intense', 
        'Rougeur et chaleur de l\'articulation'
      ]
    },
    {
      category: 'Sexuel masculin',
      icon: '👨',
      color: 'from-blue-600 to-blue-700',
      symptoms: [
        'Dysfonction érectile', 'Éjaculation précoce', 'Baisse de libido'
      ]
    },
    {
      category: 'Oculaire',
      icon: '👁️',
      color: 'from-emerald-500 to-emerald-600',
      symptoms: [
        'Picotements', 'Sensibilité à la lumière', 'Rougeur ou démangeaisons oculaires'
      ]
    },
    {
      category: 'Infectieux',
      icon: '🦠',
      color: 'from-red-600 to-red-700',
      symptoms: [
        'Forte fièvre', 'Frissons', 'Sueurs abondantes', 'Douleur musculaire', 
        'Confusion', 'Infections fréquentes', 'Cicatrisation lente'
      ]
    },
    {
      category: 'Général',
      icon: '⚕️',
      color: 'from-slate-500 to-slate-600',
      symptoms: [
        'Fatigue persistante', 'Manque d\'énergie', 'Difficulté de concentration', 
        'Perte d\'appétit', 'Faiblesse musculaire', 'Changements de voix'
      ]
    }
  ];


  const handleSymptomToggle = (symptom: string) => {
    setSymptoms(prev => 
      prev.includes(symptom) 
        ? prev.filter(s => s !== symptom)
        : [...prev, symptom]
    );
  };

  const handlePatientInfoChange = (field: keyof PatientInfo, value: string | number) => {
    setPatientInfo(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const performDiagnostic = async () => {
    setIsAnalyzing(true);
    setAnalysisProgress(0);

    // Simulation du progrès d'analyse
    const progressInterval = setInterval(() => {
      setAnalysisProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + Math.random() * 15;
      });
    }, 200);

    try {
      const response = await fetch('/api/diagnostic', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          symptoms,
          patientInfo
        }),
      });

      const result = await response.json();
      
      if (result.success) {
        setDiagnosticResults(result.data);
        setTimeout(() => {
          setCurrentStep(3);
          setIsAnalyzing(false);
        }, 2000);
      } else {
        throw new Error('Erreur lors du diagnostic');
      }
    } catch (error) {
      console.error('Erreur diagnostic:', error);
      setIsAnalyzing(false);
    }
  };

  const nextStep = () => {
    if (currentStep === 0) {
      // Validation des informations de base
      if (!patientInfo.firstName || !patientInfo.lastName || !patientInfo.age || !patientInfo.gender) {
        alert('Veuillez remplir tous les champs obligatoires');
        return;
      }
    }
    
    if (currentStep === 1) {
      // Validation des symptômes
      if (symptoms.length === 0) {
        alert('Veuillez sélectionner au moins un symptôme');
        return;
      }
      performDiagnostic();
      return;
    }
    
    setCurrentStep(prev => prev + 1);
  };

  const prevStep = () => {
    setCurrentStep(prev => Math.max(0, prev - 1));
  };

  const resetDiagnostic = () => {
    setCurrentStep(0);
    setSymptoms([]);
    setPatientInfo({
      firstName: '',
      lastName: '',
      age: 0,
      gender: '',
      phone: '',
      email: '',
      address: '',
      medicalHistory: '',
      allergies: '',
      currentMedications: ''
    });
    setDiagnosticResults(null);
      setIsAnalyzing(false);
    setAnalysisProgress(0);
  };

  const generatePDF = () => {
    if (!diagnosticResults) return;

    // Créer un document HTML stylé pour le PDF
    const htmlContent = `
      <!DOCTYPE html>
      <html lang="fr">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Diagnostic AFRIQUADIS - ${diagnosticResults.patientInfo.firstName} ${diagnosticResults.patientInfo.lastName}</title>
        <style>
          @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');
          
          * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
          }
          
          body {
            font-family: 'Inter', sans-serif;
            line-height: 1.6;
            color: #333;
            background: #fff;
            padding: 20px;
            max-width: 800px;
            margin: 0 auto;
            font-size: 14px;
          }
          
          .header {
            text-align: center;
            margin-bottom: 30px;
            padding: 25px;
            background: linear-gradient(135deg, #2D5016 0%, #4A7C59 100%);
            color: white;
            border-radius: 12px;
            box-shadow: 0 5px 15px rgba(45, 80, 22, 0.2);
          }
          
          .logo {
            font-size: 2.2em;
            font-weight: 700;
            margin-bottom: 8px;
            text-shadow: 1px 1px 2px rgba(0,0,0,0.3);
          }
          
          .subtitle {
            font-size: 1.1em;
            font-weight: 300;
            opacity: 0.9;
          }
          
          .section {
            margin-bottom: 25px;
            background: #f8f9fa;
            padding: 20px;
            border-radius: 10px;
            border-left: 4px solid #2D5016;
            box-shadow: 0 3px 10px rgba(0,0,0,0.06);
          }
          
          .section-title {
            font-size: 1.2em;
            font-weight: 600;
            color: #2D5016;
            margin-bottom: 15px;
            display: flex;
            align-items: center;
          }
          
          .section-title::before {
            content: "📋";
            margin-right: 10px;
            font-size: 1.2em;
          }
          
          .patient-info {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 12px;
            margin-bottom: 15px;
          }
          
          .info-item {
            background: white;
            padding: 12px;
            border-radius: 6px;
            border: 1px solid #e9ecef;
          }
          
          .info-label {
            font-weight: 600;
            color: #2D5016;
            font-size: 0.9em;
            text-transform: uppercase;
            letter-spacing: 0.5px;
          }
          
          .info-value {
            font-size: 1.1em;
            margin-top: 5px;
            color: #333;
          }
          
          .pathology-card {
            background: white;
            margin-bottom: 20px;
            padding: 20px;
            border-radius: 10px;
            border: 1px solid #e9ecef;
            box-shadow: 0 2px 8px rgba(0,0,0,0.04);
          }
          
          .pathology-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 15px;
            padding-bottom: 12px;
            border-bottom: 2px solid #f8f9fa;
          }
          
          .pathology-name {
            font-size: 1.1em;
            font-weight: 600;
            color: #2D5016;
          }
          
          .confidence-badge {
            background: linear-gradient(135deg, #28a745, #20c997);
            color: white;
            padding: 6px 12px;
            border-radius: 15px;
            font-weight: 600;
            font-size: 0.8em;
          }
          
          .pathology-category {
            color: #6c757d;
            font-size: 0.9em;
            margin-top: 5px;
          }
          
          .symptoms-list {
            background: #f8f9fa;
            padding: 12px;
            border-radius: 6px;
            margin-bottom: 15px;
          }
          
          .symptoms-title {
            font-weight: 600;
            color: #2D5016;
            margin-bottom: 8px;
            font-size: 0.9em;
          }
          
          .symptoms-items {
            display: flex;
            flex-wrap: wrap;
            gap: 8px;
          }
          
          .symptom-tag {
            background: #2D5016;
            color: white;
            padding: 3px 8px;
            border-radius: 12px;
            font-size: 0.75em;
            font-weight: 500;
          }
          
          .advice-box {
            background: linear-gradient(135deg, #fff3cd, #ffeaa7);
            border: 1px solid #ffeaa7;
            padding: 15px;
            border-radius: 8px;
            margin-bottom: 15px;
          }
          
          .advice-title {
            font-weight: 600;
            color: #856404;
            margin-bottom: 8px;
            display: flex;
            align-items: center;
            font-size: 0.9em;
          }
          
          .advice-title::before {
            content: "💡";
            margin-right: 8px;
          }
          
          .advice-text {
            color: #856404;
            line-height: 1.6;
            font-size: 0.9em;
          }
          
          .products-section {
            margin-bottom: 15px;
          }
          
          .products-title {
            font-weight: 600;
            color: #2D5016;
            margin-bottom: 12px;
            display: flex;
            align-items: center;
            font-size: 0.9em;
          }
          
          .products-title::before {
            content: "💊";
            margin-right: 8px;
          }
          
          .product-item {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 10px 12px;
            background: white;
            border: 1px solid #e9ecef;
            border-radius: 6px;
            margin-bottom: 6px;
          }
          
          .product-name {
            font-weight: 500;
            color: #333;
            font-size: 0.9em;
          }
          
          .product-category {
            font-size: 0.75em;
            color: #6c757d;
            margin-top: 2px;
          }
          
          .product-price {
            font-weight: 600;
            color: #2D5016;
            font-size: 0.95em;
          }
          
          .kit-total {
            background: linear-gradient(135deg, #2D5016, #4A7C59);
            color: white;
            padding: 12px;
            border-radius: 8px;
            text-align: center;
            margin-top: 12px;
          }
          
          .kit-total-label {
            font-size: 0.8em;
            opacity: 0.9;
            margin-bottom: 4px;
          }
          
          .kit-total-amount {
            font-size: 1.2em;
            font-weight: 700;
          }
          
          .grand-total {
            background: linear-gradient(135deg, #6f42c1, #8e44ad);
            color: white;
            padding: 20px;
            border-radius: 12px;
            text-align: center;
            margin: 25px 0;
            box-shadow: 0 5px 15px rgba(111, 66, 193, 0.2);
          }
          
          .grand-total-label {
            font-size: 1em;
            opacity: 0.9;
            margin-bottom: 8px;
          }
          
          .grand-total-amount {
            font-size: 1.6em;
            font-weight: 700;
            text-shadow: 1px 1px 2px rgba(0,0,0,0.3);
          }
          
          .contact-section {
            background: linear-gradient(135deg, #28a745, #20c997);
            color: white;
            padding: 20px;
            border-radius: 10px;
            text-align: center;
            margin: 25px 0;
          }
          
          .contact-title {
            font-size: 1.1em;
            font-weight: 600;
            margin-bottom: 12px;
          }
          
          .whatsapp-link {
            font-size: 1em;
            font-weight: 600;
            text-decoration: none;
            color: white;
            background: rgba(255,255,255,0.2);
            padding: 10px 20px;
            border-radius: 20px;
            display: inline-block;
            margin-top: 8px;
            transition: all 0.3s ease;
          }
          
          .disclaimer {
            background: #f8d7da;
            border: 1px solid #f5c6cb;
            color: #721c24;
            padding: 15px;
            border-radius: 8px;
            margin-top: 25px;
            text-align: center;
            font-size: 0.9em;
          }
          
          .disclaimer-title {
            font-weight: 600;
            margin-bottom: 8px;
            font-size: 0.95em;
          }
          
          .footer {
            text-align: center;
            margin-top: 30px;
            padding-top: 15px;
            border-top: 2px solid #e9ecef;
            color: #6c757d;
            font-size: 0.8em;
          }
          
          @media print {
            body { 
              padding: 15px; 
              font-size: 12px;
            }
            .header { 
              break-inside: avoid; 
              margin-bottom: 20px;
            }
            .pathology-card { 
              break-inside: avoid; 
              margin-bottom: 15px;
            }
            .section {
              margin-bottom: 20px;
            }
            .grand-total {
              margin: 20px 0;
            }
            .contact-section {
              margin: 20px 0;
            }
          }
        </style>
      </head>
      <body>
        <div class="header">
          <div class="logo">AFRIQUADIS</div>
          <div class="subtitle">Diagnostic Médical Intelligent</div>
        </div>
        
        <div class="section">
          <div class="section-title">Informations Patient</div>
          <div class="patient-info">
            <div class="info-item">
              <div class="info-label">Nom Complet</div>
              <div class="info-value">${diagnosticResults.patientInfo.firstName} ${diagnosticResults.patientInfo.lastName}</div>
            </div>
            <div class="info-item">
              <div class="info-label">Âge</div>
              <div class="info-value">${diagnosticResults.patientInfo.age} ans</div>
            </div>
            <div class="info-item">
              <div class="info-label">Genre</div>
              <div class="info-value">${diagnosticResults.patientInfo.gender === 'male' ? 'Masculin' : diagnosticResults.patientInfo.gender === 'female' ? 'Féminin' : 'Autre'}</div>
            </div>
            <div class="info-item">
              <div class="info-label">Date du Diagnostic</div>
              <div class="info-value">${new Date(diagnosticResults.timestamp).toLocaleDateString('fr-FR')}</div>
            </div>
            ${diagnosticResults.patientInfo.phone ? `
            <div class="info-item">
              <div class="info-label">Téléphone</div>
              <div class="info-value">${diagnosticResults.patientInfo.phone}</div>
            </div>
            ` : ''}
            ${diagnosticResults.patientInfo.email ? `
            <div class="info-item">
              <div class="info-label">Email</div>
              <div class="info-value">${diagnosticResults.patientInfo.email}</div>
            </div>
            ` : ''}
          </div>
        </div>
        
        <div class="section">
          <div class="section-title">Symptômes Analysés</div>
          <div class="symptoms-list">
            <div class="symptoms-title">${diagnosticResults.totalSymptoms} symptôme(s) analysé(s)</div>
            <div class="symptoms-items">
              ${diagnosticResults.matchedSymptoms.map(symptom => 
                `<span class="symptom-tag">${symptom}</span>`
              ).join('')}
            </div>
          </div>
        </div>
        
        <div class="section">
          <div class="section-title">Pathologies Détectées</div>
          ${diagnosticResults.pathologies.map((pathology, index) => `
            <div class="pathology-card">
              <div class="pathology-header">
                <div>
                  <div class="pathology-name">${index + 1}. ${pathology.name}</div>
                  <div class="pathology-category">${pathology.category}</div>
                </div>
                <div class="confidence-badge">${pathology.confidence}% de confiance</div>
              </div>
              
              <div class="symptoms-list">
                <div class="symptoms-title">Symptômes correspondants</div>
                <div class="symptoms-items">
                  ${pathology.matchedSymptoms.map(symptom => 
                    `<span class="symptom-tag">${symptom}</span>`
                  ).join('')}
                </div>
              </div>
              
              <div class="advice-box">
                <div class="advice-title">Conseils Médicaux</div>
                <div class="advice-text">${pathology.advice}</div>
              </div>
              
              <div class="products-section">
                <div class="products-title">Produits Recommandés</div>
                ${pathology.recommendedProducts.map(product => `
                  <div class="product-item">
                    <div>
                      <div class="product-name">${product.name}</div>
                      <div class="product-category">${product.category}</div>
                    </div>
                    <div class="product-price">${product.price.toLocaleString()} FCFA</div>
                  </div>
                `).join('')}
                
                <div class="kit-total">
                  <div class="kit-total-label">Coût Total du Kit</div>
                  <div class="kit-total-amount">${pathology.recommendedProducts.reduce((total, product) => total + product.price, 0).toLocaleString()} FCFA</div>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
        
        <div class="grand-total">
          <div class="grand-total-label">Coût Total Général</div>
          <div class="grand-total-amount">${diagnosticResults.pathologies.reduce((total, pathology) => 
            total + pathology.recommendedProducts.reduce((pathTotal, product) => pathTotal + product.price, 0), 0
          ).toLocaleString()} FCFA</div>
        </div>
        
        <div class="contact-section">
          <div class="contact-title">Contact Expert AFRIQUADIS</div>
          <div>Pour plus d'informations ou une consultation personnalisée</div>
          <a href="https://wa.me/22892543376" class="whatsapp-link">📱 WhatsApp: +228 92543376</a>
        </div>
        
        <div class="disclaimer">
          <div class="disclaimer-title">⚠️ Avertissement Important</div>
          <div>Ce diagnostic est préliminaire et ne remplace pas une consultation médicale professionnelle. Consultez toujours un médecin pour un diagnostic définitif et un traitement approprié.</div>
        </div>
        
        <div class="footer">
          <div>Généré le ${new Date().toLocaleString('fr-FR')} par AFRIQUADIS Diagnostic IA</div>
          <div>© 2024 AFRIQUADIS - Solutions Naturelles pour Votre Santé</div>
        </div>
      </body>
      </html>
    `;

    // Ouvrir une nouvelle fenêtre avec le contenu HTML
    const newWindow = window.open('', '_blank');
    if (newWindow) {
      newWindow.document.write(htmlContent);
      newWindow.document.close();
      
      // Attendre que le contenu soit chargé puis imprimer
      newWindow.onload = () => {
        setTimeout(() => {
          newWindow.print();
        }, 500);
      };
    }
  };

  const saveDiagnostic = async () => {
    if (!diagnosticResults) return;

    try {
      const diagnosticData = {
        patientInfo: diagnosticResults.patientInfo,
        pathologies: diagnosticResults.pathologies,
        totalSymptoms: diagnosticResults.totalSymptoms,
        matchedSymptoms: diagnosticResults.matchedSymptoms,
        timestamp: diagnosticResults.timestamp,
        totalCost: diagnosticResults.pathologies.reduce((total, pathology) => 
          total + pathology.recommendedProducts.reduce((pathTotal, product) => pathTotal + product.price, 0), 0
        )
      };

      // Sauvegarder dans le localStorage pour l'instant
      const savedDiagnostics = JSON.parse(localStorage.getItem('afriquadis_diagnostics') || '[]');
      savedDiagnostics.push(diagnosticData);
      localStorage.setItem('afriquadis_diagnostics', JSON.stringify(savedDiagnostics));

      // Afficher une notification de succès
      alert('Diagnostic sauvegardé avec succès !');
    } catch (error) {
      console.error('Erreur lors de la sauvegarde:', error);
      alert('Erreur lors de la sauvegarde du diagnostic');
    }
  };

  const orderProducts = () => {
    if (!diagnosticResults) return;

    // Générer le message de commande
    const patientName = `${diagnosticResults.patientInfo.firstName} ${diagnosticResults.patientInfo.lastName}`;
    const totalCost = diagnosticResults.pathologies.reduce((total, pathology) => 
      total + pathology.recommendedProducts.reduce((pathTotal, product) => pathTotal + product.price, 0), 0
    );

    let message = `🛒 *COMMANDE AFRIQUADIS*\n\n`;
    message += `👤 *Patient:* ${patientName}\n`;
    message += `📅 *Date:* ${new Date(diagnosticResults.timestamp).toLocaleDateString('fr-FR')}\n\n`;
    message += `🏥 *DIAGNOSTIC MÉDICAL:*\n`;
    
    diagnosticResults.pathologies.forEach((pathology, index) => {
      message += `\n${index + 1}. *${pathology.name}* (${pathology.confidence}% de confiance)\n`;
      message += `   💊 *Produits recommandés:*\n`;
      
      pathology.recommendedProducts.forEach(product => {
        message += `   • ${product.name}: ${product.price.toLocaleString()} FCFA\n`;
      });
      
      const kitCost = pathology.recommendedProducts.reduce((total, product) => total + product.price, 0);
      message += `   💰 *Coût du kit: ${kitCost.toLocaleString()} FCFA*\n`;
    });
    
    message += `\n💰 *TOTAL GÉNÉRAL: ${totalCost.toLocaleString()} FCFA*\n\n`;
    message += `📋 *Détails du diagnostic:*\n`;
    message += `• ${diagnosticResults.totalSymptoms} symptôme(s) analysé(s)\n`;
    message += `• ${diagnosticResults.pathologies.length} pathologie(s) détectée(s)\n\n`;
    message += `📱 *Pour confirmer cette commande, veuillez répondre à ce message.*\n`;
    message += `\n🏥 *AFRIQUADIS - Solutions Naturelles pour Votre Santé*`;

    // Encoder le message pour URL
    const encodedMessage = encodeURIComponent(message);
    
    // Ouvrir WhatsApp avec le message
    const whatsappUrl = `https://wa.me/22892543376?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 0:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Informations Personnelles
              </h2>
              <p className="text-gray-600">
                Ces informations nous aident à personnaliser votre diagnostic et à assurer un suivi optimal
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Informations obligatoires */}
              <div className="md:col-span-2">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <UserIcon className="w-5 h-5 mr-2 text-orange-600" />
                  Informations Obligatoires
                </h3>
              </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                  Prénom *
                </label>
                <input
                  type="text"
                  value={patientInfo.firstName}
                  onChange={(e) => handlePatientInfoChange('firstName', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200"
                  placeholder="Votre prénom"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nom *
                </label>
                <input
                  type="text"
                  value={patientInfo.lastName}
                  onChange={(e) => handlePatientInfoChange('lastName', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200"
                  placeholder="Votre nom"
                />
              </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                  Âge *
              </label>
              <input
                type="number"
                  value={patientInfo.age || ''}
                  onChange={(e) => handlePatientInfoChange('age', parseInt(e.target.value) || 0)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200"
                placeholder="Votre âge"
                  min="1"
                  max="120"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                  Genre *
              </label>
              <select
                  value={patientInfo.gender}
                  onChange={(e) => handlePatientInfoChange('gender', e.target.value)}
                  title="Sélectionnez votre genre"
                  aria-label="Genre"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200"
              >
                <option value="">Sélectionnez votre genre</option>
                <option value="male">Masculin</option>
                <option value="female">Féminin</option>
                <option value="other">Autre</option>
              </select>
            </div>

              {/* Informations optionnelles */}
              <div className="md:col-span-2 mt-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <ClipboardDocumentListIcon className="w-5 h-5 mr-2 text-blue-600" />
                  Informations Optionnelles (pour un meilleur suivi)
                </h3>
          </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <PhoneIcon className="w-4 h-4 inline mr-1" />
                  Téléphone
                </label>
                <input
                  type="tel"
                  value={patientInfo.phone || ''}
                  onChange={(e) => handlePatientInfoChange('phone', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200"
                  placeholder="Votre numéro de téléphone"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <EnvelopeIcon className="w-4 h-4 inline mr-1" />
                  Email
                </label>
                <input
                  type="email"
                  value={patientInfo.email || ''}
                  onChange={(e) => handlePatientInfoChange('email', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200"
                  placeholder="Votre adresse email"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <ClipboardDocumentListIcon className="w-4 h-4 inline mr-1" />
                  Adresse
                </label>
                <input
                  type="text"
                  value={patientInfo.address || ''}
                  onChange={(e) => handlePatientInfoChange('address', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200"
                  placeholder="Votre adresse complète"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <ClipboardDocumentListIcon className="w-4 h-4 inline mr-1" />
                  Antécédents médicaux
                </label>
                <textarea
                  value={patientInfo.medicalHistory || ''}
                  onChange={(e) => handlePatientInfoChange('medicalHistory', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200"
                  rows={3}
                  placeholder="Décrivez vos antécédents médicaux, maladies passées, interventions chirurgicales..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <ExclamationTriangleIcon className="w-4 h-4 inline mr-1" />
                  Allergies connues
                </label>
                <textarea
                  value={patientInfo.allergies || ''}
                  onChange={(e) => handlePatientInfoChange('allergies', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200"
                  rows={2}
                  placeholder="Médicaments, aliments, substances..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <BeakerIcon className="w-4 h-4 inline mr-1" />
                  Médicaments actuels
                </label>
                <textarea
                  value={patientInfo.currentMedications || ''}
                  onChange={(e) => handlePatientInfoChange('currentMedications', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200"
                  rows={2}
                  placeholder="Médicaments que vous prenez actuellement..."
                />
              </div>
          </div>
          </motion.div>
        );

      case 1:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Sélectionnez vos symptômes
              </h2>
              <p className="text-gray-600">
                Cliquez sur les symptômes que vous ressentez actuellement
              </p>
              <div className="mt-4 inline-flex items-center px-4 py-2 bg-orange-100 text-orange-800 rounded-full text-sm font-medium">
                <HeartIcon className="w-4 h-4 mr-2" />
                {symptoms.length} symptôme{symptoms.length > 1 ? 's' : ''} sélectionné{symptoms.length > 1 ? 's' : ''}
              </div>
            </div>

            <div className="space-y-6 max-h-96 overflow-y-auto">
              {symptomsByCategory.map((category, categoryIndex) => (
                <motion.div
                  key={category.category}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: categoryIndex * 0.05 }}
                  className="bg-white rounded-xl p-4 shadow-sm border border-gray-200"
                >
                  {/* En-tête de catégorie */}
                  <div className={`flex items-center mb-3 p-3 rounded-lg bg-gradient-to-r ${category.color} text-white`}>
                    <span className="text-2xl mr-3">{category.icon}</span>
            <div>
                      <h3 className="font-bold text-lg">{category.category}</h3>
                      <p className="text-sm opacity-90">
                        {category.symptoms.length} symptôme{category.symptoms.length > 1 ? 's' : ''}
                      </p>
                    </div>
                  </div>

                  {/* Symptômes de la catégorie */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {category.symptoms.map((symptom, symptomIndex) => (
                      <motion.button
                    key={symptom}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.2, delay: symptomIndex * 0.03 }}
                    onClick={() => handleSymptomToggle(symptom)}
                        className={`p-2 rounded-lg text-left transition-all duration-200 ${
                      symptoms.includes(symptom)
                            ? 'bg-orange-500 text-white shadow-lg transform scale-105'
                            : 'bg-gray-50 text-gray-700 hover:bg-gray-100 hover:shadow-md'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium">{symptom}</span>
                          {symptoms.includes(symptom) && (
                            <CheckCircleIcon className="w-4 h-4 text-white" />
                          )}
                        </div>
                      </motion.button>
                ))}
              </div>
                </motion.div>
              ))}
            </div>
            
            {symptoms.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6 p-4 bg-blue-50 rounded-lg"
              >
                <h3 className="font-semibold text-blue-900 mb-3 flex items-center">
                  <CheckCircleIcon className="w-5 h-5 mr-2" />
                  Symptômes sélectionnés ({symptoms.length})
                </h3>
                <div className="space-y-3">
                  {symptomsByCategory.map((category) => {
                    const categorySymptoms = symptoms.filter(symptom => 
                      category.symptoms.includes(symptom)
                    );
                    
                    if (categorySymptoms.length === 0) return null;
                    
                    return (
                      <div key={category.category} className="bg-white rounded-lg p-3">
                        <div className="flex items-center mb-2">
                          <span className="text-lg mr-2">{category.icon}</span>
                          <span className="font-medium text-gray-700">{category.category}</span>
                          <span className="ml-2 text-xs bg-gray-200 text-gray-600 px-2 py-1 rounded-full">
                            {categorySymptoms.length}
                          </span>
              </div>
                        <div className="flex flex-wrap gap-1">
                          {categorySymptoms.map((symptom) => (
                            <span
                              key={symptom}
                              className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs"
                            >
                              {symptom}
                            </span>
                          ))}
                        </div>
          </div>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </motion.div>
        );

      case 2:
        return (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="text-center space-y-8"
          >
            <div className="flex justify-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="w-20 h-20 border-4 border-orange-200 border-t-orange-500 rounded-full"
              />
            </div>
            
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Analyse en cours...
              </h2>
              <p className="text-xl text-gray-600 mb-6">
                Notre IA AFRIQUADIS analyse vos symptômes et compare avec notre base de données de 27 pathologies
              </p>
            </div>

            <div className="w-full max-w-md mx-auto">
              <div className="flex justify-between text-sm text-gray-600 mb-2">
                <span>Progression</span>
                <span>{Math.round(analysisProgress)}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <motion.div
                  className="bg-gradient-to-r from-orange-500 to-blue-600 h-3 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${analysisProgress}%` }}
                  transition={{ duration: 0.3 }}
                />
          </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600">
              <div className="flex items-center justify-center">
                <CpuChipIcon className="w-5 h-5 mr-2 text-orange-500" />
                Analyse des symptômes
              </div>
              <div className="flex items-center justify-center">
                <HeartIcon className="w-5 h-5 mr-2 text-red-500" />
                Comparaison pathologique
              </div>
              <div className="flex items-center justify-center">
                <BeakerIcon className="w-5 h-5 mr-2 text-blue-500" />
                Recommandations produits
              </div>
          </div>
          </motion.div>
        );

      case 3:
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-8"
          >
            {diagnosticResults && (
              <>
                {/* Informations du patient */}
                <div className="bg-gradient-to-r from-blue-50 to-orange-50 rounded-xl p-6">
                  <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                    <UserIcon className="w-6 h-6 mr-2 text-orange-600" />
                    Profil Patient
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-600">Nom complet</p>
                      <p className="font-semibold text-gray-900">
                        {diagnosticResults.patientInfo.firstName} {diagnosticResults.patientInfo.lastName}
                      </p>
              </div>
                    <div>
                      <p className="text-sm text-gray-600">Âge / Genre</p>
                      <p className="font-semibold text-gray-900">
                        {diagnosticResults.patientInfo.age} ans / {diagnosticResults.patientInfo.gender === 'male' ? 'Masculin' : diagnosticResults.patientInfo.gender === 'female' ? 'Féminin' : 'Autre'}
              </p>
            </div>
                    {diagnosticResults.patientInfo.phone && (
                      <div>
                        <p className="text-sm text-gray-600">Téléphone</p>
                        <p className="font-semibold text-gray-900">{diagnosticResults.patientInfo.phone}</p>
                      </div>
                    )}
                    {diagnosticResults.patientInfo.email && (
                      <div>
                        <p className="text-sm text-gray-600">Email</p>
                        <p className="font-semibold text-gray-900">{diagnosticResults.patientInfo.email}</p>
                      </div>
                    )}
                  </div>
            </div>

                {/* Résumé du diagnostic */}
                <div className="bg-white rounded-xl p-6 shadow-lg">
                  <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                    <CheckCircleIcon className="w-6 h-6 mr-2 text-green-600" />
                    Résumé du Diagnostic
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                    <div className="text-center p-4 bg-blue-50 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">{diagnosticResults.totalSymptoms}</div>
                      <div className="text-sm text-gray-600">Symptômes analysés</div>
                    </div>
                    <div className="text-center p-4 bg-orange-50 rounded-lg">
                      <div className="text-2xl font-bold text-orange-600">{diagnosticResults.pathologies.length}</div>
                      <div className="text-sm text-gray-600">Pathologies détectées</div>
                    </div>
                    <div className="text-center p-4 bg-green-50 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">{diagnosticResults.matchedSymptoms.length}</div>
                      <div className="text-sm text-gray-600">Symptômes correspondants</div>
                    </div>
                    <div className="text-center p-4 bg-purple-50 rounded-lg">
                      <div className="text-2xl font-bold text-purple-600">
                        {diagnosticResults.pathologies.reduce((total, pathology) => 
                          total + pathology.recommendedProducts.reduce((pathTotal, product) => pathTotal + product.price, 0), 0
                        ).toLocaleString()}
                      </div>
                      <div className="text-sm text-gray-600">FCFA total</div>
                    </div>
                  </div>
                  
                  {/* Résumé des coûts par pathologie */}
                  <div className="mt-6 p-4 bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg border border-purple-200">
                    <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
                      <ShoppingCartIcon className="w-5 h-5 mr-2 text-purple-600" />
                      Coût Total des Traitements Recommandés
                    </h3>
                    <div className="space-y-2">
                      {diagnosticResults.pathologies.map((pathology) => {
                        const totalCost = pathology.recommendedProducts.reduce((total, product) => total + product.price, 0);
                        return (
                          <div key={pathology.id} className="flex justify-between items-center bg-white rounded-lg p-3">
                            <div className="flex items-center">
                              <span className="text-sm font-medium text-gray-700">{pathology.name}</span>
                              <span className="ml-2 text-xs bg-gray-200 text-gray-600 px-2 py-1 rounded-full">
                                {pathology.recommendedProducts.length} produit{pathology.recommendedProducts.length > 1 ? 's' : ''}
                              </span>
                            </div>
                            <div className="text-lg font-bold text-purple-600">
                              {totalCost.toLocaleString()} FCFA
                            </div>
                          </div>
                        );
                      })}
                      <div className="border-t border-purple-200 pt-3 mt-3">
                        <div className="flex justify-between items-center">
                          <span className="text-lg font-bold text-gray-900">Total Général :</span>
                          <span className="text-2xl font-bold text-purple-600">
                            {diagnosticResults.pathologies.reduce((total, pathology) => 
                              total + pathology.recommendedProducts.reduce((pathTotal, product) => pathTotal + product.price, 0), 0
                            ).toLocaleString()} FCFA
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Pathologies détectées */}
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold text-gray-900 flex items-center">
                    <ExclamationTriangleIcon className="w-6 h-6 mr-2 text-red-600" />
                    Pathologies Détectées ({diagnosticResults.pathologies.length})
                  </h2>

                  {diagnosticResults.pathologies.map((pathology, index) => (
                    <motion.div
                      key={pathology.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="bg-white rounded-xl p-6 shadow-lg border-l-4 border-orange-500"
                    >
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="text-xl font-bold text-gray-900">{pathology.name}</h3>
                          <p className="text-gray-600">{pathology.category}</p>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-orange-600">{pathology.confidence}%</div>
                          <div className="text-sm text-gray-600">Confiance</div>
                </div>
              </div>

                      {/* Symptômes correspondants */}
                      <div className="mb-4">
                        <h4 className="font-semibold text-gray-900 mb-2">Symptômes correspondants :</h4>
                        <div className="flex flex-wrap gap-2">
                          {pathology.matchedSymptoms.map((symptom) => (
                            <span
                              key={symptom}
                              className="px-3 py-1 bg-orange-100 text-orange-800 rounded-full text-sm"
                            >
                              {symptom}
                            </span>
                          ))}
              </div>
            </div>

                      {/* Conseils médicaux */}
                      <div className="mb-6 p-4 bg-blue-50 rounded-lg">
                        <h4 className="font-semibold text-blue-900 mb-2 flex items-center">
                          <ShieldCheckIcon className="w-5 h-5 mr-2" />
                          Conseils médicaux
                        </h4>
                        <p className="text-blue-800">{pathology.advice}</p>
                      </div>

                      {/* Produits recommandés */}
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                          <BeakerIcon className="w-5 h-5 mr-2 text-green-600" />
                          Kit Produits AFRIQUADIS Recommandés
                        </h4>
                        
                        {/* Prix total */}
                        <div className="mb-4 p-3 bg-gradient-to-r from-green-100 to-blue-100 rounded-lg border border-green-200">
                          <div className="flex items-center justify-between">
                            <span className="font-semibold text-gray-900">Prix total du kit :</span>
                            <span className="text-2xl font-bold text-green-600">
                              {pathology.recommendedProducts.reduce((total, product) => total + product.price, 0).toLocaleString()} FCFA
                            </span>
                          </div>
                          <div className="text-sm text-gray-600 mt-1">
                            {pathology.recommendedProducts.length} produit{pathology.recommendedProducts.length > 1 ? 's' : ''} recommandé{pathology.recommendedProducts.length > 1 ? 's' : ''}
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                          {pathology.recommendedProducts.map((product) => (
                            <div
                              key={product.id}
                              className="bg-gradient-to-br from-green-50 to-blue-50 rounded-lg p-4 border border-green-200"
                            >
                              <h5 className="font-semibold text-gray-900 mb-2">{product.name}</h5>
                              <p className="text-sm text-gray-600 mb-2">{product.mainBenefit}</p>
                              <div className="text-lg font-bold text-green-600 mb-2">
                                {product.price.toLocaleString()} FCFA
            </div>
                              <div className="text-xs text-gray-500">
                                {product.category}
          </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Actions */}
                <div className="space-y-4">
                  {/* Actions principales */}
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => window.open('https://wa.me/22892543376', '_blank')}
                      className="bg-green-500 text-white px-6 py-3 rounded-lg font-semibold flex items-center justify-center"
                    >
                      <PhoneIcon className="w-5 h-5 mr-2" />
                      Contacter un Expert (+228 92543376)
                    </motion.button>
                    
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => window.location.href = '/pharmacie'}
                      className="bg-orange-500 text-white px-6 py-3 rounded-lg font-semibold flex items-center justify-center"
                    >
                      <ShoppingCartIcon className="w-5 h-5 mr-2" />
                      Voir la Pharmacie AFRIQUADIS
                    </motion.button>
                  </div>

                  {/* Actions de sauvegarde et téléchargement */}
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={generatePDF}
                      className="bg-blue-500 text-white px-6 py-3 rounded-lg font-semibold flex items-center justify-center"
                    >
                      <DocumentArrowDownIcon className="w-5 h-5 mr-2" />
                      Télécharger le Rapport
                    </motion.button>
                    
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={saveDiagnostic}
                      className="bg-purple-500 text-white px-6 py-3 rounded-lg font-semibold flex items-center justify-center"
                    >
                      <BookmarkIcon className="w-5 h-5 mr-2" />
                      Sauvegarder le Diagnostic
                    </motion.button>
                  </div>

                  {/* Action de commande WhatsApp */}
                  <div className="flex justify-center">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={orderProducts}
                      className="bg-green-500 text-white px-8 py-4 rounded-lg font-semibold flex items-center justify-center text-lg shadow-lg hover:shadow-xl transition-all duration-200"
                    >
                      <PhoneIcon className="w-6 h-6 mr-3" />
                      🛒 Commander les Produits sur WhatsApp
                    </motion.button>
                  </div>

                  {/* Action de reset */}
                  <div className="flex justify-center">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={resetDiagnostic}
                      className="bg-gray-500 text-white px-6 py-3 rounded-lg font-semibold flex items-center justify-center"
                    >
                      <DocumentTextIcon className="w-5 h-5 mr-2" />
                      Nouveau Diagnostic
                    </motion.button>
                  </div>
                </div>
              </>
            )}
          </motion.div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-orange-50">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
        <motion.div
            initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Diagnostic IA AFRIQUADIS
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Analyse intelligente de vos symptômes avec recommandations personnalisées de produits AFRIQUADIS
          </p>
        </motion.div>
        </div>

        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex justify-between items-center">
            {steps.map((step, index) => (
              <div key={index} className="flex flex-col items-center">
                <motion.div
                  initial={{ scale: 0.8 }}
                  animate={{ scale: currentStep >= index ? 1.1 : 1 }}
                  transition={{ duration: 0.3 }}
                  className={`w-12 h-12 rounded-full flex items-center justify-center mb-2 ${
                    currentStep >= index
                    ? 'bg-gradient-to-r from-orange-500 to-blue-600 text-white'
                    : 'bg-gray-200 text-gray-500'
                  }`}
                >
                  <step.icon className="w-6 h-6" />
                </motion.div>
                <div className="text-center">
                  <div className={`text-sm font-medium ${
                    currentStep >= index ? 'text-gray-900' : 'text-gray-500'
                  }`}>
                    {step.title}
                </div>
                  <div className={`text-xs ${
                    currentStep >= index ? 'text-gray-600' : 'text-gray-400'
                  }`}>
                    {step.description}
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-6 text-center">
            <h2 className="text-xl font-semibold text-gray-900">
              {steps[currentStep]?.title || 'Étape'}
            </h2>
            <p className="text-gray-600">
              {steps[currentStep]?.description || 'Description'}
            </p>
          </div>
        </div>

        {/* Contenu de l'étape */}
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-xl shadow-lg p-8 mb-8"
        >
          {renderStepContent()}
        </motion.div>

        {/* Navigation */}
        {currentStep < 2 && (
          <div className="flex justify-between">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={prevStep}
              disabled={currentStep === 0}
              className={`px-6 py-3 rounded-lg font-semibold ${
                currentStep === 0
                  ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  : 'bg-gray-500 text-white hover:bg-gray-600'
              }`}
            >
              Précédent
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={nextStep}
              disabled={isAnalyzing}
              className="bg-gradient-to-r from-orange-500 to-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:from-orange-600 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {currentStep === 1 ? 'Analyser' : 'Suivant'}
            </motion.button>
          </div>
        )}
      </div>
    </div>
  );
};

export default DiagnosticPage;