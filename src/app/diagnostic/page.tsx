'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { generateDiagnosticPDF } from '@/utils/pdfGenerator';
import { saveBilan, Bilan } from '@/utils/bilanManager';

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

interface PatientInfo {
  name: string;
  age: string;
  gender: string;
  phone: string;
  weight: string;
  height: string;
  medicalHistory: string;
  allergies: string;
  currentMedications: string;
}

export default function DiagnosticPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [patientInfo, setPatientInfo] = useState<PatientInfo>({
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
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [diagnosticResults, setDiagnosticResults] = useState<Pathology[]>([]);
  const [loading, setLoading] = useState(false);

  const symptoms: Symptom[] = [
    // Symptômes généraux
    { id: '1', name: 'Fièvre', category: 'Général', severity: 'medium', description: 'Température corporelle élevée' },
    { id: '2', name: 'Fatigue', category: 'Général', severity: 'low', description: 'Sensation de fatigue persistante' },
    { id: '3', name: 'Perte d\'appétit', category: 'Général', severity: 'low', description: 'Diminution de l\'envie de manger' },
    { id: '4', name: 'Perte de poids', category: 'Général', severity: 'medium', description: 'Diminution du poids corporel' },
    
    // Symptômes digestifs
    { id: '5', name: 'Nausées', category: 'Digestif', severity: 'medium', description: 'Sensation de malaise gastrique' },
    { id: '6', name: 'Vomissements', category: 'Digestif', severity: 'high', description: 'Rejet du contenu gastrique' },
    { id: '7', name: 'Douleurs abdominales', category: 'Digestif', severity: 'high', description: 'Douleurs dans la région du ventre' },
    { id: '8', name: 'Diarrhée', category: 'Digestif', severity: 'medium', description: 'Selles liquides fréquentes' },
    { id: '9', name: 'Constipation', category: 'Digestif', severity: 'low', description: 'Difficulté à évacuer les selles' },
    
    // Symptômes respiratoires
    { id: '10', name: 'Toux', category: 'Respiratoire', severity: 'medium', description: 'Toux sèche ou grasse' },
    { id: '11', name: 'Essoufflement', category: 'Respiratoire', severity: 'high', description: 'Difficulté à respirer' },
    { id: '12', name: 'Douleurs thoraciques', category: 'Respiratoire', severity: 'high', description: 'Douleurs dans la poitrine' },
    
    // Symptômes neurologiques
    { id: '13', name: 'Maux de tête', category: 'Neurologique', severity: 'medium', description: 'Douleurs dans la tête' },
    { id: '14', name: 'Vertiges', category: 'Neurologique', severity: 'medium', description: 'Sensation de tournis' },
    { id: '15', name: 'Troubles de la vision', category: 'Neurologique', severity: 'high', description: 'Problèmes de vue' },
    
    // Symptômes cutanés
    { id: '16', name: 'Éruptions cutanées', category: 'Cutané', severity: 'low', description: 'Boutons ou plaques sur la peau' },
    { id: '17', name: 'Démangeaisons', category: 'Cutané', severity: 'low', description: 'Sensation de grattage' },
    { id: '18', name: 'Jaunisse', category: 'Cutané', severity: 'high', description: 'Coloration jaune de la peau' },
    
    // Symptômes urinaires
    { id: '19', name: 'Douleurs urinaires', category: 'Urinaire', severity: 'high', description: 'Douleurs lors de la miction' },
    { id: '20', name: 'Fréquence urinaire', category: 'Urinaire', severity: 'medium', description: 'Besoin fréquent d\'uriner' },
    
    // Symptômes musculo-squelettiques
    { id: '21', name: 'Douleurs articulaires', category: 'Musculo-squelettique', severity: 'medium', description: 'Douleurs dans les articulations' },
    { id: '22', name: 'Douleurs musculaires', category: 'Musculo-squelettique', severity: 'low', description: 'Douleurs dans les muscles' },
    { id: '23', name: 'Raideur', category: 'Musculo-squelettique', severity: 'low', description: 'Difficulté à bouger' },
    
    // Symptômes cardiovasculaires
    { id: '24', name: 'Palpitations', category: 'Cardiovasculaire', severity: 'high', description: 'Battements cardiaques rapides' },
    { id: '25', name: 'Œdèmes', category: 'Cardiovasculaire', severity: 'medium', description: 'Gonflement des membres' },
    
    // Symptômes endocriniens
    { id: '26', name: 'Soif excessive', category: 'Endocrinien', severity: 'medium', description: 'Besoin constant de boire' },
    { id: '27', name: 'Faim excessive', category: 'Endocrinien', severity: 'low', description: 'Appétit augmenté' }
  ];

  const handleSymptomToggle = (symptomName: string) => {
    setSelectedSymptoms(prev => 
      prev.includes(symptomName)
        ? prev.filter(s => s !== symptomName)
        : [...prev, symptomName]
    );
  };

  const analyzeSymptoms = (): Pathology[] => {
    // Simulation d'analyse des symptômes
    const results: Pathology[] = [];
    
    // Analyse basée sur les symptômes sélectionnés
    if (selectedSymptoms.includes('Fièvre') && selectedSymptoms.includes('Toux')) {
      results.push({
        id: '1',
        name: 'Infection Respiratoire',
        description: 'Infection des voies respiratoires supérieures ou inférieures',
        symptoms: ['Fièvre', 'Toux', 'Fatigue'],
        confidence: 85,
        severity: 'Moyenne',
        category: 'Respiratoire',
        recommendations: [
          'Repos au lit',
          'Hydratation abondante',
          'Surveillance de la température'
        ],
        afriquadisKit: {
          id: 'kit-resp-001',
          name: 'Kit Respiratoire AFRIQUADIS',
          description: 'Composé de plantes médicinales africaines pour traiter les infections respiratoires',
          products: ['Sirop de guimauve', 'Infusion de thym', 'Huile essentielle d\'eucalyptus'],
          price: '15 000 FCFA'
        },
        prevention: [
          'Se laver les mains régulièrement',
          'Éviter les contacts avec les personnes malades',
          'Maintenir une bonne hygiène'
        ],
        emergency: false
      });
    }

    if (selectedSymptoms.includes('Douleurs abdominales') && selectedSymptoms.includes('Nausées')) {
      results.push({
        id: '2',
        name: 'Gastrite',
        description: 'Inflammation de la muqueuse gastrique',
        symptoms: ['Douleurs abdominales', 'Nausées', 'Perte d\'appétit'],
        confidence: 78,
        severity: 'Moyenne',
        category: 'Digestif',
        recommendations: [
          'Éviter les aliments épicés',
          'Manger en petites quantités',
          'Éviter l\'alcool et le tabac'
        ],
        afriquadisKit: {
          id: 'kit-dig-001',
          name: 'Kit Digestif AFRIQUADIS',
          description: 'Mélange de plantes pour apaiser les troubles digestifs',
          products: ['Infusion de camomille', 'Gélules de gingembre', 'Sirop de réglisse'],
          price: '12 000 FCFA'
        },
        prevention: [
          'Manger lentement',
          'Éviter les repas trop copieux',
          'Gérer le stress'
        ],
        emergency: false
      });
    }

    if (selectedSymptoms.includes('Soif excessive') && selectedSymptoms.includes('Faim excessive')) {
      results.push({
        id: '3',
        name: 'Diabète',
        description: 'Trouble du métabolisme du glucose',
        symptoms: ['Soif excessive', 'Faim excessive', 'Fatigue'],
        confidence: 82,
        severity: 'Élevée',
        category: 'Endocrinien',
        recommendations: [
          'Surveillance glycémique',
          'Régime alimentaire équilibré',
          'Activité physique régulière'
        ],
        afriquadisKit: {
          id: 'kit-endoc-001',
          name: 'Kit Diabète AFRIQUADIS',
          description: 'Plantes médicinales pour réguler la glycémie',
          products: ['Gélules de fenugrec', 'Infusion de feuilles de mûrier', 'Extrait de cannelle'],
          price: '18 000 FCFA'
        },
        prevention: [
          'Maintenir un poids santé',
          'Exercice régulier',
          'Alimentation équilibrée'
        ],
        emergency: false
      });
    }

    if (selectedSymptoms.includes('Fatigue') && selectedSymptoms.includes('Pâleur')) {
      results.push({
        id: '4',
        name: 'Anémie',
        description: 'Diminution du taux d\'hémoglobine dans le sang',
        symptoms: ['Fatigue', 'Pâleur', 'Essoufflement'],
        confidence: 75,
        severity: 'Moyenne',
        category: 'Hématologique',
        recommendations: [
          'Régime riche en fer',
          'Supplémentation en vitamine B12',
          'Repos suffisant'
        ],
        afriquadisKit: {
          id: 'kit-hem-001',
          name: 'Kit Anémie AFRIQUADIS',
          description: 'Compléments naturels pour augmenter le taux de fer',
          products: ['Gélules de spiruline', 'Sirop de fer naturel', 'Vitamines B complexes'],
          price: '16 000 FCFA'
        },
        prevention: [
          'Alimentation équilibrée',
          'Consommation de viande rouge',
          'Légumes verts feuillus'
        ],
        emergency: false
      });
    }

    if (selectedSymptoms.includes('Douleurs articulaires') && selectedSymptoms.includes('Raideur')) {
      results.push({
        id: '5',
        name: 'Arthrite',
        description: 'Inflammation des articulations',
        symptoms: ['Douleurs articulaires', 'Raideur', 'Fatigue'],
        confidence: 80,
        severity: 'Moyenne',
        category: 'Musculo-squelettique',
        recommendations: [
          'Exercices de mobilité',
          'Application de chaleur',
          'Protection des articulations'
        ],
        afriquadisKit: {
          id: 'kit-arth-001',
          name: 'Kit Arthrite AFRIQUADIS',
          description: 'Plantes anti-inflammatoires pour soulager les douleurs articulaires',
          products: ['Gélules de curcuma', 'Huile de massage au gingembre', 'Infusion de saule'],
          price: '14 000 FCFA'
        },
        prevention: [
          'Maintenir un poids santé',
          'Exercice régulier modéré',
          'Éviter les mouvements répétitifs'
        ],
        emergency: false
      });
    }

    if (selectedSymptoms.includes('Maux de tête') && selectedSymptoms.includes('Nausées')) {
      results.push({
        id: '6',
        name: 'Migraine',
        description: 'Maux de tête intenses et récurrents',
        symptoms: ['Maux de tête', 'Nausées', 'Sensibilité à la lumière'],
        confidence: 88,
        severity: 'Élevée',
        category: 'Neurologique',
        recommendations: [
          'Repos dans une pièce sombre',
          'Hydratation',
          'Éviter les déclencheurs'
        ],
        afriquadisKit: {
          id: 'kit-mig-001',
          name: 'Kit Migraine AFRIQUADIS',
          description: 'Remèdes naturels pour soulager les migraines',
          products: ['Gélules de grande camomille', 'Huile essentielle de menthe', 'Infusion de gingembre'],
          price: '13 000 FCFA'
        },
        prevention: [
          'Identifier les déclencheurs',
          'Gérer le stress',
          'Maintenir un rythme de sommeil régulier'
        ],
        emergency: false
      });
    }

    return results;
  };

  const handleNextStep = () => {
    if (currentStep === 1 && patientInfo.name && patientInfo.age && patientInfo.gender) {
      setCurrentStep(2);
    } else if (currentStep === 2 && selectedSymptoms.length > 0) {
      setCurrentStep(3);
      setLoading(true);
      // Simulation d'analyse
      setTimeout(() => {
        const results = analyzeSymptoms();
        setDiagnosticResults(results);
        setLoading(false);
      }, 2000);
    }
  };

  const handlePreviousStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleDownloadPDF = () => {
    const success = generateDiagnosticPDF(
      patientInfo,
      selectedSymptoms,
      diagnosticResults,
      selectedSymptoms
    );
    if (success) {
      alert('PDF généré avec succès !');
    } else {
      alert('Erreur lors de la génération du PDF');
    }
  };

  const handleSaveBilan = () => {
    const bilan: Bilan = {
      id: Date.now().toString(),
      patientInfo,
      selectedSymptoms,
      diagnosticResults,
      timestamp: new Date().toISOString(),
      symptomsList: selectedSymptoms
    };
    
    const success = saveBilan(bilan);
    if (success) {
      alert('Bilan sauvegardé avec succès !');
    } else {
      alert('Erreur lors de la sauvegarde');
    }
  };

  const canProceed = () => {
    if (currentStep === 1) {
      return patientInfo.name && patientInfo.age && patientInfo.gender;
    } else if (currentStep === 2) {
      return selectedSymptoms.length > 0;
    }
    return true;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-blue-50">
      {/* Header */}
      <header className="bg-white/90 backdrop-blur-xl shadow-lg border-b border-white/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-3">
              <img
                src="/logo/afriquadis-logo.jpeg"
                alt="AFRIQUADIS Logo"
                className="h-10 w-auto"
              />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">AFRIQUADIS</h1>
                <p className="text-sm text-gray-600">Diagnostic IA - Analyse médicale intelligente</p>
              </div>
            </div>
            <button
              onClick={() => router.push('/dashboard')}
              className="flex items-center space-x-2 text-gray-600 hover:text-orange-600 transition-colors"
            >
              <ArrowRightIcon className="w-5 h-5 rotate-180" />
              <span>Retour au Dashboard</span>
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Étapes de progression */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            {[1, 2, 3].map((step) => (
              <div key={step} className="flex items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold ${
                  currentStep >= step
                    ? 'bg-gradient-to-r from-orange-500 to-blue-500 text-white'
                    : 'bg-gray-200 text-gray-600'
                }`}>
                  {step}
                </div>
                {step < 3 && (
                  <div className={`w-16 h-1 mx-2 ${
                    currentStep > step ? 'bg-gradient-to-r from-orange-500 to-blue-500' : 'bg-gray-200'
                  }`} />
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-2 text-sm text-gray-600">
            <span>Informations Patient</span>
            <span>Sélection Symptômes</span>
            <span>Résultats Diagnostic</span>
          </div>
        </div>

        {/* Étape 1: Informations Patient */}
        {currentStep === 1 && (
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="text-center mb-8">
              <UserIcon className="w-16 h-16 text-orange-500 mx-auto mb-4" />
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Informations du Patient</h2>
              <p className="text-gray-600">Veuillez remplir les informations de base du patient</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Nom complet *</label>
                <input
                  type="text"
                  value={patientInfo.name}
                  onChange={(e) => setPatientInfo(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="Nom et prénom"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Âge *</label>
                <input
                  type="number"
                  value={patientInfo.age}
                  onChange={(e) => setPatientInfo(prev => ({ ...prev, age: e.target.value }))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="Âge en années"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Genre *</label>
                <select
                  value={patientInfo.gender}
                  onChange={(e) => setPatientInfo(prev => ({ ...prev, gender: e.target.value }))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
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
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="Numéro de téléphone"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Poids (kg)</label>
                <input
                  type="number"
                  value={patientInfo.weight}
                  onChange={(e) => setPatientInfo(prev => ({ ...prev, weight: e.target.value }))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="Poids en kg"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Taille (cm)</label>
                <input
                  type="number"
                  value={patientInfo.height}
                  onChange={(e) => setPatientInfo(prev => ({ ...prev, height: e.target.value }))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="Taille en cm"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">Antécédents médicaux</label>
                <textarea
                  value={patientInfo.medicalHistory}
                  onChange={(e) => setPatientInfo(prev => ({ ...prev, medicalHistory: e.target.value }))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  rows={3}
                  placeholder="Antécédents médicaux, chirurgies, etc."
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">Allergies</label>
                <textarea
                  value={patientInfo.allergies}
                  onChange={(e) => setPatientInfo(prev => ({ ...prev, allergies: e.target.value }))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  rows={2}
                  placeholder="Allergies connues (médicaments, aliments, etc.)"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">Médicaments actuels</label>
                <textarea
                  value={patientInfo.currentMedications}
                  onChange={(e) => setPatientInfo(prev => ({ ...prev, currentMedications: e.target.value }))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  rows={2}
                  placeholder="Médicaments pris actuellement"
                />
              </div>
            </div>

            <div className="flex justify-end mt-8">
              <button
                onClick={handleNextStep}
                disabled={!canProceed()}
                className="px-8 py-3 bg-gradient-to-r from-orange-500 to-blue-500 text-white rounded-lg font-semibold hover:from-orange-600 hover:to-blue-600 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
              >
                <span>Continuer</span>
                <ArrowRightIcon className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}

        {/* Étape 2: Sélection des Symptômes */}
        {currentStep === 2 && (
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="text-center mb-8">
              <MagnifyingGlassIcon className="w-16 h-16 text-orange-500 mx-auto mb-4" />
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Sélection des Symptômes</h2>
              <p className="text-gray-600">Sélectionnez tous les symptômes que présente le patient</p>
            </div>

            {/* Filtres par catégorie */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Catégories de symptômes</h3>
              <div className="flex flex-wrap gap-2">
                {Array.from(new Set(symptoms.map(s => s.category))).map((category) => (
                  <button
                    key={category}
                    className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-orange-100 hover:text-orange-700 transition-colors"
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            {/* Liste des symptômes */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              {symptoms.map((symptom) => (
                <div
                  key={symptom.id}
                  className={`p-4 border-2 rounded-lg cursor-pointer transition-all duration-200 ${
                    selectedSymptoms.includes(symptom.name)
                      ? 'border-orange-500 bg-orange-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                  onClick={() => handleSymptomToggle(symptom.name)}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-gray-900">{symptom.name}</h4>
                      <p className="text-sm text-gray-600">{symptom.description}</p>
                      <div className="flex items-center space-x-2 mt-2">
                        <span className={`px-2 py-1 text-xs rounded-full ${
                          symptom.severity === 'high' ? 'bg-red-100 text-red-800' :
                          symptom.severity === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-green-100 text-green-800'
                        }`}>
                          {symptom.severity === 'high' ? 'Élevée' :
                           symptom.severity === 'medium' ? 'Moyenne' : 'Faible'}
                        </span>
                        <span className="px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded-full">
                          {symptom.category}
                        </span>
                      </div>
                    </div>
                    {selectedSymptoms.includes(symptom.name) && (
                      <CheckCircleIcon className="w-6 h-6 text-orange-500" />
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Symptômes sélectionnés */}
            {selectedSymptoms.length > 0 && (
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Symptômes sélectionnés ({selectedSymptoms.length})
                </h3>
                <div className="flex flex-wrap gap-2">
                  {selectedSymptoms.map((symptom) => (
                    <div
                      key={symptom}
                      className="flex items-center space-x-2 px-3 py-2 bg-orange-100 text-orange-800 rounded-lg"
                    >
                      <span>{symptom}</span>
                      <button
                        onClick={() => handleSymptomToggle(symptom)}
                        className="text-orange-600 hover:text-orange-800"
                        title="Retirer ce symptôme"
                        aria-label={`Retirer le symptôme ${symptom}`}
                      >
                        <XCircleIcon className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="flex justify-between mt-8">
              <button
                onClick={handlePreviousStep}
                className="px-6 py-3 bg-gray-100 text-gray-700 rounded-lg font-semibold hover:bg-gray-200 transition-colors flex items-center space-x-2"
              >
                <ArrowRightIcon className="w-5 h-5 rotate-180" />
                <span>Retour</span>
              </button>
              <button
                onClick={handleNextStep}
                disabled={!canProceed()}
                className="px-8 py-3 bg-gradient-to-r from-orange-500 to-blue-500 text-white rounded-lg font-semibold hover:from-orange-600 hover:to-blue-600 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
              >
                <span>Analyser les Symptômes</span>
                <ArrowRightIcon className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}

        {/* Étape 3: Résultats du Diagnostic */}
        {currentStep === 3 && (
          <div className="bg-white rounded-2xl shadow-xl p-8">
            {loading ? (
              <div className="text-center py-12">
                <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-orange-500 mx-auto mb-4"></div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Analyse en cours...</h2>
                <p className="text-gray-600">Notre IA analyse les symptômes pour établir un diagnostic</p>
              </div>
            ) : (
              <>
                <div className="text-center mb-8">
                  <SparklesIcon className="w-16 h-16 text-orange-500 mx-auto mb-4" />
                  <h2 className="text-3xl font-bold text-gray-900 mb-2">Résultats du Diagnostic IA</h2>
                  <p className="text-gray-600">Analyse basée sur les symptômes sélectionnés</p>
                </div>

                {/* Informations du patient */}
                <div className="bg-gray-50 rounded-lg p-6 mb-8">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                    <UserIcon className="w-5 h-5 mr-2" />
                    Informations du Patient
                  </h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div>
                      <span className="font-medium text-gray-700">Nom:</span>
                      <p className="text-gray-900">{patientInfo.name}</p>
                    </div>
                    <div>
                      <span className="font-medium text-gray-700">Âge:</span>
                      <p className="text-gray-900">{patientInfo.age} ans</p>
                    </div>
                    <div>
                      <span className="font-medium text-gray-700">Genre:</span>
                      <p className="text-gray-900">{patientInfo.gender === 'male' ? 'Homme' : 'Femme'}</p>
                    </div>
                    <div>
                      <span className="font-medium text-gray-700">Symptômes:</span>
                      <p className="text-gray-900">{selectedSymptoms.length}</p>
                    </div>
                  </div>
                </div>

                {/* Résultats du diagnostic */}
                {diagnosticResults.length > 0 ? (
                  <div className="space-y-6 mb-8">
                    <h3 className="text-xl font-semibold text-gray-900">Pathologies détectées</h3>
                    {diagnosticResults.map((result, index) => (
                      <div key={result.id} className="border border-gray-200 rounded-lg p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h4 className="text-xl font-bold text-gray-900 mb-2">
                              {index + 1}. {result.name}
                            </h4>
                            <p className="text-gray-600 mb-3">{result.description}</p>
                          </div>
                          {result.emergency && (
                            <div className="px-3 py-1 bg-red-100 text-red-800 rounded-full text-sm font-medium">
                              URGENCE
                            </div>
                          )}
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                          <div className="text-center p-3 bg-blue-50 rounded-lg">
                            <span className="text-sm text-gray-600">Confiance</span>
                            <p className="text-2xl font-bold text-blue-600">{result.confidence}%</p>
                          </div>
                          <div className="text-center p-3 bg-orange-50 rounded-lg">
                            <span className="text-sm text-gray-600">Sévérité</span>
                            <p className="text-2xl font-bold text-orange-600">{result.severity}</p>
                          </div>
                          <div className="text-center p-3 bg-green-50 rounded-lg">
                            <span className="text-sm text-gray-600">Catégorie</span>
                            <p className="text-2xl font-bold text-green-600">{result.category}</p>
                          </div>
                        </div>

                        {/* Kit AFRIQUADIS */}
                        <div className="bg-gradient-to-r from-orange-50 to-blue-50 rounded-lg p-4 mb-4">
                          <h5 className="font-semibold text-gray-900 mb-2 flex items-center">
                            <HeartIcon className="w-5 h-5 text-orange-500 mr-2" />
                            Kit AFRIQUADIS Recommandé
                          </h5>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                              <p className="font-medium text-gray-900">{result.afriquadisKit.name}</p>
                              <p className="text-sm text-gray-600 mb-2">{result.afriquadisKit.description}</p>
                              <p className="text-lg font-bold text-orange-600">{result.afriquadisKit.price}</p>
                            </div>
                            <div>
                              <p className="text-sm font-medium text-gray-700 mb-2">Produits inclus:</p>
                              <ul className="text-sm text-gray-600 space-y-1">
                                {result.afriquadisKit.products.map((product, idx) => (
                                  <li key={idx} className="flex items-center">
                                    <CheckCircleIcon className="w-4 h-4 text-green-500 mr-2" />
                                    {product}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </div>

                        {/* Recommandations */}
                        <div className="mb-4">
                          <h5 className="font-semibold text-gray-900 mb-2">Recommandations:</h5>
                          <ul className="space-y-1">
                            {result.recommendations.map((rec, idx) => (
                              <li key={idx} className="flex items-start">
                                <ArrowRightIcon className="w-4 h-4 text-orange-500 mr-2 mt-0.5 flex-shrink-0" />
                                <span className="text-gray-700">{rec}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Prévention */}
                        <div>
                          <h5 className="font-semibold text-gray-900 mb-2">Mesures de prévention:</h5>
                          <ul className="space-y-1">
                            {result.prevention.map((prev, idx) => (
                              <li key={idx} className="flex items-start">
                                <ShieldCheckIcon className="w-4 h-4 text-blue-500 mr-2 mt-0.5 flex-shrink-0" />
                                <span className="text-gray-700">{prev}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <ExclamationTriangleIcon className="w-16 h-16 text-yellow-500 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Aucune pathologie détectée</h3>
                    <p className="text-gray-600">Les symptômes sélectionnés ne correspondent à aucune pathologie connue dans notre base de données.</p>
                  </div>
                )}

                {/* Actions */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button
                    onClick={handleDownloadPDF}
                    className="px-6 py-3 bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-lg font-semibold hover:from-green-600 hover:to-blue-600 transition-all duration-200 flex items-center justify-center space-x-2"
                  >
                    <DocumentArrowDownIcon className="w-5 h-5" />
                    <span>Télécharger PDF</span>
                  </button>
                  <button
                    onClick={handleSaveBilan}
                    className="px-6 py-3 bg-gradient-to-r from-orange-500 to-purple-500 text-white rounded-lg font-semibold hover:from-orange-600 hover:to-purple-600 transition-all duration-200 flex items-center justify-center space-x-2"
                  >
                    <BookmarkIcon className="w-5 h-5" />
                    <span>Sauvegarder Bilan</span>
                  </button>
                  <button
                    onClick={() => setCurrentStep(1)}
                    className="px-6 py-3 bg-gray-100 text-gray-700 rounded-lg font-semibold hover:bg-gray-200 transition-colors flex items-center justify-center space-x-2"
                  >
                    <ArrowRightIcon className="w-5 h-5 rotate-180" />
                    <span>Nouveau Diagnostic</span>
                  </button>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
