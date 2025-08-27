'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  UserIcon, 
  HeartIcon, 
  ClipboardDocumentListIcon,
  BeakerIcon,
  DocumentArrowDownIcon,
  ShoppingCartIcon,
  PhoneIcon,
  ChatBubbleLeftRightIcon
} from '@heroicons/react/24/outline';
import Button from './Button';

interface PatientInfo {
  name: string;
  age: string;
  gender: string;
}

interface Symptom {
  id: string;
  name: string;
  category: string;
  intensity: number;
}

interface HealthAnalysis {
  conditions: Array<{
    name: string;
    description: string;
    advice: string;
    products: Array<{
      name: string;
      price: number;
      description: string;
    }>;
  }>;
  totalPrice: number;
  recommendations: string[];
}

const DrAfriHealth: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [patientInfo, setPatientInfo] = useState<PatientInfo>({ name: '', age: '', gender: '' });
  const [selectedSymptoms, setSelectedSymptoms] = useState<Symptom[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<HealthAnalysis | null>(null);
  const [language, setLanguage] = useState('fr');

  const languages = [
    { code: 'fr', name: 'Français', flag: '🇫🇷' },
    { code: 'en', name: 'English', flag: '🇬🇧' },
    { code: 'es', name: 'Español', flag: '🇪🇸' }
  ];

  const t = {
    fr: {
      title: 'Consultation Virtuelle Dr. AfriHealth',
      greeting: 'Bonjour ! Je suis Dr. AfriHealth, votre médecin virtuel AFRIQUADIS',
      step1: 'Informations du patient',
      step2: 'Sélection des symptômes',
      step3: 'Analyse en cours',
      step4: 'Résultats et recommandations',
      name: 'Nom complet',
      age: 'Âge',
      gender: 'Genre',
      male: 'Masculin',
      female: 'Féminin',
      other: 'Autre',
      next: 'Suivant',
      previous: 'Précédent',
      analyzing: 'Analyse en cours...',
      analyzingText: 'Je suis en train d\'analyser votre cas en laboratoire',
      downloadPDF: 'Télécharger PDF',
      orderProducts: 'Commander les produits',
      contactExpert: 'Contacter un expert',
      totalPrice: 'Prix total',
      disclaimer: 'Cette consultation virtuelle ne remplace pas une consultation médicale professionnelle. En cas d\'urgence, contactez immédiatement les services d\'urgence.'
    },
    en: {
      title: 'Virtual Consultation Dr. AfriHealth',
      greeting: 'Hello! I am Dr. AfriHealth, your AFRIQUADIS virtual doctor',
      step1: 'Patient Information',
      step2: 'Symptom Selection',
      step3: 'Analysis in Progress',
      step4: 'Results and Recommendations',
      name: 'Full Name',
      age: 'Age',
      gender: 'Gender',
      male: 'Male',
      female: 'Female',
      other: 'Other',
      next: 'Next',
      previous: 'Previous',
      analyzing: 'Analyzing...',
      analyzingText: 'I am analyzing your case in the laboratory',
      downloadPDF: 'Download PDF',
      orderProducts: 'Order Products',
      contactExpert: 'Contact Expert',
      totalPrice: 'Total Price',
      disclaimer: 'This virtual consultation does not replace professional medical consultation. In case of emergency, immediately contact emergency services.'
    },
    es: {
      title: 'Consulta Virtual Dr. AfriHealth',
      greeting: '¡Hola! Soy Dr. AfriHealth, su médico virtual AFRIQUADIS',
      step1: 'Información del Paciente',
      step2: 'Selección de Síntomas',
      step3: 'Análisis en Progreso',
      step4: 'Resultados y Recomendaciones',
      name: 'Nombre Completo',
      age: 'Edad',
      gender: 'Género',
      male: 'Masculino',
      female: 'Femenino',
      other: 'Otro',
      next: 'Siguiente',
      previous: 'Anterior',
      analyzing: 'Analizando...',
      analyzingText: 'Estoy analizando su caso en el laboratorio',
      downloadPDF: 'Descargar PDF',
      orderProducts: 'Ordenar Productos',
      contactExpert: 'Contactar Experto',
      totalPrice: 'Precio Total',
      disclaimer: 'Esta consulta virtual no reemplaza la consulta médica profesional. En caso de emergencia, contacte inmediatamente los servicios de emergencia.'
    }
  };

  const currentT = t[language as keyof typeof t];

  const handleNext = () => {
    if (currentStep < 3) setCurrentStep(currentStep + 1);
  };

  const handlePrevious = () => {
    if (currentStep > 0) setCurrentStep(currentStep - 1);
  };

  const handlePatientInfoSubmit = () => {
    if (patientInfo.name && patientInfo.age && patientInfo.gender) {
      handleNext();
    }
  };

  const handleSymptomsSubmit = () => {
    if (selectedSymptoms.length > 0) {
      setIsAnalyzing(true);
      handleNext();
      
      // Simulation de l'analyse
      setTimeout(() => {
        const mockAnalysis: HealthAnalysis = {
          conditions: [
            {
              name: 'Fatigue générale',
              description: 'Fatigue modérée liée au stress et au manque de sommeil',
              advice: 'Améliorer l\'hygiène de vie, pratiquer une activité physique régulière',
              products: [
                { name: 'Kit Vitalité Plus', price: 45000, description: 'Complément alimentaire pour la vitalité' },
                { name: 'Complexe Vitamines B', price: 25000, description: 'Vitamines du groupe B pour l\'énergie' }
              ]
            }
          ],
          totalPrice: 70000,
          recommendations: [
            'Dormir 7-8 heures par nuit',
            'Pratiquer une activité physique modérée',
            'Éviter le stress excessif'
          ]
        };
        
        setAnalysis(mockAnalysis);
        setIsAnalyzing(false);
        handleNext();
      }, 3000);
    }
  };

  const renderStep1 = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="text-center mb-8">
        <div className="doctor-avatar w-24 h-24 rounded-full mx-auto mb-4 flex items-center justify-center">
          <HeartIcon className="w-12 h-12 text-white" />
        </div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">{currentT.greeting}</h2>
        <p className="text-gray-600">Commençons par collecter vos informations</p>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {currentT.name}
          </label>
          <input
            type="text"
            value={patientInfo.name}
            onChange={(e) => setPatientInfo({ ...patientInfo, name: e.target.value })}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            placeholder="Votre nom complet"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {currentT.age}
          </label>
          <input
            type="number"
            value={patientInfo.age}
            onChange={(e) => setPatientInfo({ ...patientInfo, age: e.target.value })}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            placeholder="Votre âge"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {currentT.gender}
          </label>
          <select
            value={patientInfo.gender}
            onChange={(e) => setPatientInfo({ ...patientInfo, gender: e.target.value })}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
          >
            <option value="">Sélectionnez votre genre</option>
            <option value="male">{currentT.male}</option>
            <option value="female">{currentT.female}</option>
            <option value="other">{currentT.other}</option>
          </select>
        </div>
      </div>

      <div className="flex justify-end">
        <Button
          onClick={handlePatientInfoSubmit}
          disabled={!patientInfo.name || !patientInfo.age || !patientInfo.gender}
          className="btn-modern"
        >
          {currentT.next}
        </Button>
      </div>
    </motion.div>
  );

  const renderStep2 = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Sélection des symptômes</h2>
        <p className="text-gray-600">Sélectionnez tous les symptômes qui s'appliquent à votre situation</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {['Fatigue', 'Maux de tête', 'Douleurs articulaires', 'Problèmes digestifs', 'Stress', 'Insomnie'].map((symptom) => (
          <div
            key={symptom}
            onClick={() => {
              const exists = selectedSymptoms.find(s => s.name === symptom);
              if (exists) {
                setSelectedSymptoms(selectedSymptoms.filter(s => s.name !== symptom));
              } else {
                setSelectedSymptoms([...selectedSymptoms, { id: symptom.toLowerCase(), name: symptom, category: 'general', intensity: 1 }]);
              }
            }}
            className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
              selectedSymptoms.find(s => s.name === symptom)
                ? 'border-orange-500 bg-orange-50'
                : 'border-gray-200 hover:border-orange-300'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="font-medium">{symptom}</span>
              {selectedSymptoms.find(s => s.name === symptom) && (
                <div className="w-5 h-5 bg-orange-500 rounded-full flex items-center justify-center">
                  <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-between">
        <Button onClick={handlePrevious} variant="outline">
          {currentT.previous}
        </Button>
        <Button
          onClick={handleSymptomsSubmit}
          disabled={selectedSymptoms.length === 0}
          className="btn-modern"
        >
          {currentT.next}
        </Button>
      </div>
    </motion.div>
  );

  const renderStep3 = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="text-center space-y-8"
    >
      <div className="doctor-avatar w-32 h-32 rounded-full mx-auto mb-8 flex items-center justify-center">
        <BeakerIcon className="w-16 h-16 text-white" />
      </div>
      
      <h2 className="text-3xl font-bold text-gray-800 mb-4">{currentT.analyzing}</h2>
      <p className="text-xl text-gray-600 mb-8">{currentT.analyzingText}</p>
      
      <div className="flex justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-orange-500"></div>
      </div>
    </motion.div>
  );

  const renderStep4 = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Résultats de votre consultation</h2>
        <p className="text-gray-600">Voici mon analyse et mes recommandations</p>
      </div>

      {analysis && (
        <div className="space-y-6">
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Informations du patient</h3>
            <div className="grid grid-cols-3 gap-4 text-sm">
              <div>
                <span className="font-medium">Nom:</span> {patientInfo.name}
              </div>
              <div>
                <span className="font-medium">Âge:</span> {patientInfo.age} ans
              </div>
              <div>
                <span className="font-medium">Genre:</span> {patientInfo.gender}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-lg">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Symptômes sélectionnés</h3>
            <div className="flex flex-wrap gap-2">
              {selectedSymptoms.map((symptom) => (
                <span key={symptom.id} className="symptom-bubble">
                  {symptom.name}
                </span>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-lg">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Analyse et recommandations</h3>
            {analysis.conditions.map((condition, index) => (
              <div key={index} className="mb-6 p-4 bg-orange-50 rounded-lg">
                <h4 className="font-semibold text-orange-800 mb-2">{condition.name}</h4>
                <p className="text-gray-700 mb-3">{condition.description}</p>
                <p className="text-gray-600 mb-4">{condition.advice}</p>
                
                <div className="space-y-3">
                  <h5 className="font-medium text-gray-800">Produits AFRIQUADIS recommandés:</h5>
                  {condition.products.map((product, pIndex) => (
                    <div key={pIndex} className="flex justify-between items-center p-3 bg-white rounded-lg">
                      <div>
                        <p className="font-medium">{product.name}</p>
                        <p className="text-sm text-gray-600">{product.description}</p>
                      </div>
                      <span className="font-bold text-orange-600">{product.price.toLocaleString()} FCFA</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="bg-gradient-to-r from-orange-500 to-blue-600 rounded-xl p-6 text-white">
            <div className="flex justify-between items-center">
              <span className="text-lg font-semibold">{currentT.totalPrice}:</span>
              <span className="text-2xl font-bold">{analysis.totalPrice.toLocaleString()} FCFA</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-4 justify-center">
            <Button className="btn-modern flex items-center gap-2">
              <DocumentArrowDownIcon className="w-5 h-5" />
              {currentT.downloadPDF}
            </Button>
            
            <Button className="btn-secondary flex items-center gap-2">
              <ShoppingCartIcon className="w-5 h-5" />
              {currentT.orderProducts}
            </Button>
            
            <Button className="btn-modern flex items-center gap-2">
              <PhoneIcon className="w-5 h-5" />
              {currentT.contactExpert}
            </Button>
          </div>

          <div className="text-center text-sm text-gray-500 mt-8">
            <p>{currentT.disclaimer}</p>
          </div>
        </div>
      )}
    </motion.div>
  );

  const steps = [
    { title: currentT.step1, content: renderStep1() },
    { title: currentT.step2, content: renderStep2() },
    { title: currentT.step3, content: renderStep3() },
    { title: currentT.step4, content: renderStep4() }
  ];

  return (
    <div className="min-h-screen bg-gradient-hero relative overflow-hidden">
      {/* Éléments décoratifs flottants */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-orange-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-float"></div>
      <div className="absolute top-40 right-10 w-24 h-24 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-float" style={{animationDelay: '2s'}}></div>
      <div className="absolute bottom-20 left-1/4 w-20 h-20 bg-orange-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-float" style={{animationDelay: '4s'}}></div>

      {/* Sélecteur de langue */}
      <div className="absolute top-6 right-6 z-10">
        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          className="language-selector"
        >
          {languages.map((lang) => (
            <option key={lang.code} value={lang.code}>
              {lang.flag} {lang.name}
            </option>
          ))}
        </select>
      </div>

      <div className="container mx-auto px-4 py-8 relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* En-tête */}
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
              {currentT.title}
            </h1>
            <p className="text-xl text-white/90 max-w-2xl mx-auto">
              Consultation médicale virtuelle personnalisée avec recommandations AFRIQUADIS
            </p>
          </div>

          {/* Indicateur de progression */}
          <div className="mb-8">
            <div className="flex justify-between items-center">
              {steps.map((step, index) => (
                <div key={index} className="flex items-center">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium ${
                    index <= currentStep
                      ? 'bg-white text-orange-600'
                      : 'bg-white/20 text-white/60'
                  }`}>
                    {index + 1}
                  </div>
                  {index < steps.length - 1 && (
                    <div className={`w-16 h-1 mx-2 ${
                      index < currentStep ? 'bg-white' : 'bg-white/20'
                    }`}></div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Contenu de l'étape */}
          <div className="glass-card rounded-2xl p-8">
            <AnimatePresence mode="wait">
              {steps[currentStep].content}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DrAfriHealth;
