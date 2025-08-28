'use client';

import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

import {
  DocumentArrowDownIcon,
  BookmarkIcon, useState, useEffect } from 'react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

import {
  DocumentArrowDownIcon,
  BookmarkIcon, useRouter } from 'next/navigation';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

import {
  DocumentArrowDownIcon,
  BookmarkIcon, 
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
  SparklesIcon,
  DocumentArrowDownIcon,
  BookmarkIcon
} from '@heroicons/react/24/outline';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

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
          description: 'Traitement naturel et préventif du paludisme',
          products: [
            'Artemisia annua concentrée',
            'Quinine naturelle',
            'Vitamines et minéraux',
            'Antioxydants naturels'
          ],
          price: '45 000 FCFA'
        },
        prevention: [
          'Utiliser des moustiquaires',
          'Éviter les zones humides',
          'Porter des vêtements longs',
          'Utiliser des répulsifs naturels',
          'Surveillance médicale'
        ],
        emergency: true
      },
      {
        id: 'typhoid',
        name: 'Fièvre typhoïde',
        description: 'Infection bactérienne causée par Salmonella typhi, caractérisée par une fièvre élevée et des troubles digestifs.',
        symptoms: symptoms,
        confidence: 78,
        severity: 'élevée',
        category: 'infectieuse',
        recommendations: [
          'Antibiothérapie adaptée',
          'Hydratation intensive',
          'Repos strict',
          'Surveillance des constantes',
          'Isolement recommandé'
        ],
        afriquadisKit: {
          id: 'kit_typhoid_001',
          name: 'Kit Anti-Typhoïde AFRIQUADIS',
          description: 'Traitement naturel de la fièvre typhoïde',
          products: [
            'Extrait d\'ail concentré',
            'Probiotiques gastro-résistants',
            'Vitamine C naturelle',
            'Antibactériens naturels'
          ],
          price: '38 000 FCFA'
        },
        prevention: [
          'Hygiène alimentaire stricte',
          'Eau potable uniquement',
          'Vaccination recommandée',
          'Surveillance sanitaire',
          'Éducation à l\'hygiène'
        ],
        emergency: true
      },
      {
        id: 'hypertension',
        name: 'Hypertension',
        description: 'Élévation anormale de la pression artérielle, facteur de risque cardiovasculaire majeur.',
        symptoms: symptoms,
        confidence: 72,
        severity: 'élevée',
        category: 'cardiovasculaire',
        recommendations: [
          'Contrôle tensionnel régulier',
          'Régime pauvre en sel',
          'Exercice physique modéré',
          'Gestion du stress',
          'Surveillance médicale'
        ],
        afriquadisKit: {
          id: 'kit_hypertension_001',
          name: 'Kit Anti-Hypertension AFRIQUADIS',
          description: 'Régulation naturelle de la tension artérielle',
          products: [
            'Extrait d\'olivier',
            'Magnésium naturel',
            'Omega-3 concentré',
            'Antioxydants naturels'
          ],
          price: '52 000 FCFA'
        },
        prevention: [
          'Alimentation équilibrée',
          'Réduction du sel',
          'Exercice régulier',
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
            'Complexe de fibres solubules',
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

    // Retourner au moins 3 pathologies avec les scores les plus élevés
    return possiblePathologies
      .sort((a, b) => b.confidence - a.confidence)
      .slice(0, Math.max(3, Math.min(6, possiblePathologies.length)));
  };

  const generatePDF = async () => {
    try {
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const margin = 20;
      let yPosition = margin;

      // En-tête avec logo AFRIQUADIS
      pdf.setFillColor(255, 140, 0); // Orange
      pdf.rect(0, 0, pageWidth, 40, 'F');
      
      pdf.setTextColor(255, 255, 255);
      pdf.setFontSize(24);
      pdf.setFont('helvetica', 'bold');
      pdf.text('AFRIQUADIS', pageWidth / 2, 25, { align: 'center' });
      
      pdf.setTextColor(0, 0, 0);
      pdf.setFontSize(16);
      pdf.setFont('helvetica', 'bold');
      pdf.text('RAPPORT DE DIAGNOSTIC MÉDICAL', pageWidth / 2, 60, { align: 'center' });

      yPosition = 80;

      // Informations du patient
      pdf.setFontSize(14);
      pdf.setFont('helvetica', 'bold');
      pdf.text('INFORMATIONS DU PATIENT', margin, yPosition);
      yPosition += 10;

      pdf.setFontSize(12);
      pdf.setFont('helvetica', 'normal');
      pdf.text(`Nom: ${patientInfo.name}`, margin, yPosition);
      yPosition += 8;
      pdf.text(`Âge: ${patientInfo.age} ans`, margin, yPosition);
      yPosition += 8;
      pdf.text(`Genre: ${patientInfo.gender === 'male' ? 'Homme' : 'Femme'}`, margin, yPosition);
      yPosition += 8;
      pdf.text(`Téléphone: ${patientInfo.phone || 'Non renseigné'}`, margin, yPosition);
      yPosition += 8;
      pdf.text(`Poids: ${patientInfo.weight || 'Non renseigné'} kg`, margin, yPosition);
      yPosition += 8;
      pdf.text(`Taille: ${patientInfo.height || 'Non renseigné'} cm`, margin, yPosition);
      yPosition += 15;

      // Symptômes sélectionnés
      pdf.setFontSize(14);
      pdf.setFont('helvetica', 'bold');
      pdf.text('SYMPTÔMES SÉLECTIONNÉS', margin, yPosition);
      yPosition += 10;

      pdf.setFontSize(12);
      pdf.setFont('helvetica', 'normal');
      const selectedSymptomsList = selectedSymptoms.map(id => {
        const symptom = Object.values(symptomsByCategory)
          .flat()
          .find(s => s.id === id);
        return symptom ? symptom.name : id;
      });
      
      selectedSymptomsList.forEach((symptom, index) => {
        if (yPosition > pageHeight - 100) {
          pdf.addPage();
          yPosition = margin;
        }
        pdf.text(`• ${symptom}`, margin + 5, yPosition);
        yPosition += 8;
      });

      yPosition += 15;

      // Résultats du diagnostic
      pdf.setFontSize(14);
      pdf.setFont('helvetica', 'bold');
      pdf.text('RÉSULTATS DU DIAGNOSTIC IA', margin, yPosition);
      yPosition += 15;

      diagnosticResults.forEach((result, index) => {
        if (yPosition > pageHeight - 150) {
          pdf.addPage();
          yPosition = margin;
        }

        pdf.setFontSize(13);
        pdf.setFont('helvetica', 'bold');
        pdf.text(`${index + 1}. ${result.name}`, margin, yPosition);
        yPosition += 8;

        pdf.setFontSize(11);
        pdf.setFont('helvetica', 'normal');
        pdf.text(`Confiance: ${result.confidence}% | Sévérité: ${result.severity} | Catégorie: ${result.category}`, margin, yPosition);
        yPosition += 8;

        pdf.text(`Description: ${result.description}`, margin, yPosition);
        yPosition += 8;

        // Kit AFRIQUADIS
        pdf.setFontSize(12);
        pdf.setFont('helvetica', 'bold');
        pdf.text(`Kit AFRIQUADIS: ${result.afriquadisKit.name}`, margin, yPosition);
        yPosition += 8;

        pdf.setFontSize(11);
        pdf.setFont('helvetica', 'normal');
        pdf.text(`Prix: ${result.afriquadisKit.price}`, margin, yPosition);
        yPosition += 8;

        pdf.text(`Produits inclus:`, margin, yPosition);
        yPosition += 8;

        result.afriquadisKit.products.forEach(product => {
          pdf.text(`  • ${product}`, margin + 5, yPosition);
          yPosition += 6;
        });

        yPosition += 10;
      });

      // Pied de page
      const currentDate = new Date().toLocaleDateString('fr-FR');
      pdf.setFontSize(10);
      pdf.setTextColor(128, 128, 128);
      pdf.text(`Généré le ${currentDate} par AFRIQUADIS Diagnostic IA`, pageWidth / 2, pageHeight - 10, { align: 'center' });

      // Télécharger le PDF
      pdf.save(`diagnostic-afriquadis-${patientInfo.name}-${currentDate}.pdf`);
    } catch (error) {
      console.error('Erreur lors de la génération du PDF:', error);
      alert('Erreur lors de la génération du PDF');
    }
  };

  const saveBilan = () => {
    try {
      const bilan = {
        id: Date.now().toString(),
        patientInfo,
        selectedSymptoms,
        diagnosticResults,
        timestamp: new Date().toISOString(),
        symptomsList: selectedSymptoms.map(id => {
          const symptom = Object.values(symptomsByCategory)
            .flat()
            .find(s => s.id === id);
          return symptom ? symptom.name : id;
        })
      };

      // Sauvegarder dans localStorage
      const savedBilans = JSON.parse(localStorage.getItem('afriquadis-bilans') || '[]');
      savedBilans.push(bilan);
      localStorage.setItem('afriquadis-bilans', JSON.stringify(savedBilans));

      // Mettre à jour les sessions
      setDiagnosticSessions(prev => [bilan, ...prev]);

      alert('Bilan sauvegardé avec succès !');
    } catch (error) {
      console.error('Erreur lors de la sauvegarde:', error);
      alert('Erreur lors de la sauvegarde du bilan');
    }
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
            {/* En-tête avec boutons d'action */}
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-8 gap-4">
              <div>
                <h2 className="text-3xl font-bold bg-gradient-to-r from-orange-600 to-blue-600 bg-clip-text text-transparent">
                  Résultats du Diagnostic IA
                </h2>
                <p className="text-gray-600 mt-2">
                  Analyse basée sur {selectedSymptoms.length} symptôme(s) sélectionné(s)
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={generatePDF}
                  className="flex items-center space-x-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-3 rounded-xl hover:shadow-lg transition-all duration-200 transform hover:scale-105"
                >
                  <DocumentArrowDownIcon className="w-5 h-5" />
                  <span>Télécharger PDF</span>
                </button>
                
                <button
                  onClick={saveBilan}
                  className="flex items-center space-x-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-6 py-3 rounded-xl hover:shadow-lg transition-all duration-200 transform hover:scale-105"
                >
                  <BookmarkIcon className="w-5 h-5" />
                  <span>Sauvegarder</span>
                </button>
              </div>
            </div>

            {/* Résultats détaillés */}
            <div className="space-y-8">
              {diagnosticResults.map((result, index) => (
                <div key={result.id} className="bg-gradient-to-br from-orange-50 via-white to-blue-50 rounded-2xl p-8 border border-orange-200 shadow-lg hover:shadow-xl transition-all duration-300">
                  {/* En-tête de la pathologie */}
                  <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-6 gap-4">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                        <h3 className="text-2xl font-bold text-gray-900">{result.name}</h3>
                      </div>
                      <div className="flex flex-wrap gap-3 text-sm">
                        <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full font-medium capitalize">
                          {result.category}
                        </span>
                        <span className={`px-3 py-1 rounded-full font-medium ${
                          result.severity === 'élevée' ? 'bg-red-100 text-red-800' :
                          result.severity === 'moyenne' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-green-100 text-green-800'
                        }`}>
                          Sévérité: {result.severity}
                        </span>
                        <span className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full font-medium">
                          Confiance: {result.confidence}%
                        </span>
                      </div>
                    </div>
                    
                    {result.emergency && (
                      <div className="flex items-center space-x-2 bg-red-100 text-red-800 px-4 py-2 rounded-full">
                        <ExclamationTriangleIcon className="w-5 h-5" />
                        <span className="font-semibold">URGENCE MÉDICALE</span>
                      </div>
                    )}
                  </div>

                  {/* Description */}
                  <div className="bg-white/80 rounded-xl p-4 mb-6 border border-gray-200">
                    <p className="text-gray-700 leading-relaxed">{result.description}</p>
                  </div>

                  {/* Symptômes correspondants */}
                  <div className="mb-6">
                    <h4 className="text-lg font-semibold text-gray-800 mb-3 flex items-center space-x-2">
                      <EyeIcon className="w-5 h-5 text-blue-500" />
                      <span>Symptômes correspondants</span>
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {result.symptoms.map((symptom, idx) => (
                        <span key={idx} className="px-3 py-2 bg-blue-100 text-blue-800 text-sm rounded-full border border-blue-200">
                          {symptom}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Kit AFRIQUADIS */}
                  <div className="bg-gradient-to-r from-orange-100 to-blue-100 rounded-2xl p-6 border border-orange-300 mb-6">
                    <div className="flex items-center space-x-3 mb-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-blue-500 rounded-full flex items-center justify-center">
                        <SparklesIcon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h4 className="text-xl font-bold text-gray-900">Kit AFRIQUADIS Recommandé</h4>
                        <p className="text-gray-600">Traitement naturel et efficace</p>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      <div>
                        <h5 className="font-bold text-gray-800 text-lg mb-2">{result.afriquadisKit.name}</h5>
                        <p className="text-gray-700 mb-4">{result.afriquadisKit.description}</p>
                        
                        <div className="bg-white/80 rounded-xl p-4">
                          <h6 className="text-sm font-semibold text-gray-700 mb-3 uppercase tracking-wide">Produits inclus:</h6>
                          <ul className="space-y-2">
                            {result.afriquadisKit.products.map((product, idx) => (
                              <li key={idx} className="flex items-center space-x-3">
                                <CheckCircleIcon className="w-5 h-5 text-green-500 flex-shrink-0" />
                                <span className="text-gray-700">{product}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                      
                      <div className="flex flex-col justify-between">
                        <div className="bg-white/80 rounded-xl p-4 text-center">
                          <div className="text-3xl font-bold text-orange-600 mb-2">
                            {result.afriquadisKit.price}
                          </div>
                          <p className="text-gray-600 text-sm">Prix du kit complet</p>
                        </div>
                        
                        <div className="bg-gradient-to-r from-orange-500 to-blue-500 text-white rounded-xl p-4 text-center">
                          <button className="w-full bg-white/20 hover:bg-white/30 transition-colors duration-200 rounded-lg py-2 font-semibold">
                            Commander le Kit
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Recommandations et prévention */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="bg-white/80 rounded-xl p-4 border border-gray-200">
                      <h5 className="font-semibold text-gray-800 mb-3 flex items-center space-x-2">
                        <CheckCircleIcon className="w-5 h-5 text-green-500" />
                        <span>Recommandations médicales</span>
                      </h5>
                      <ul className="space-y-2">
                        {result.recommendations.map((rec, idx) => (
                          <li key={idx} className="flex items-start space-x-2">
                            <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                            <span className="text-gray-700 text-sm">{rec}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div className="bg-white/80 rounded-xl p-4 border border-gray-200">
                      <h5 className="font-semibold text-gray-800 mb-3 flex items-center space-x-2">
                        <ShieldCheckIcon className="w-5 h-5 text-blue-500" />
                        <span>Mesures de prévention</span>
                      </h5>
                      <ul className="space-y-2">
                        {result.prevention.map((prev, idx) => (
                          <li key={idx} className="flex items-start space-x-2">
                            <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                            <span className="text-gray-700 text-sm">{prev}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Boutons de navigation */}
            <div className="flex justify-between mt-8 pt-6 border-t border-gray-200">
              <button
                onClick={() => setCurrentStep(2)}
                className="px-6 py-3 text-gray-600 hover:text-gray-900 transition-colors flex items-center space-x-2"
              >
                <ArrowRightIcon className="w-5 h-5 rotate-180" />
                <span>Retour aux symptômes</span>
              </button>
              
              <button
                onClick={() => setCurrentStep(1)}
                className="px-6 py-3 bg-gradient-to-r from-gray-500 to-gray-600 text-white rounded-xl hover:shadow-lg transition-all duration-200"
              >
                Nouveau diagnostic
              </button>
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
