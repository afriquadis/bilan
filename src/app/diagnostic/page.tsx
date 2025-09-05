'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  HeartIcon, 
  CpuChipIcon, 
  ClockIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon
} from '@heroicons/react/24/outline';

const DiagnosticPage: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [symptoms, setSymptoms] = useState<string[]>([]);
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const steps = [
    {
      title: 'Informations de base',
      description: 'Donnez-nous quelques informations pour personnaliser votre diagnostic'
    },
    {
      title: 'Symptômes',
      description: 'Décrivez vos symptômes actuels'
    },
    {
      title: 'Analyse IA',
      description: 'Notre intelligence artificielle analyse vos informations'
    },
    {
      title: 'Résultats',
      description: 'Votre diagnostic personnalisé'
    }
  ];

  const commonSymptoms = [
    'Fièvre', 'Fatigue', 'Maux de tête', 'Nausées', 'Douleurs articulaires',
    'Toux', 'Essoufflement', 'Douleurs abdominales', 'Vertiges', 'Insomnie'
  ];

  const handleSymptomToggle = (symptom: string) => {
    setSymptoms(prev => 
      prev.includes(symptom) 
        ? prev.filter(s => s !== symptom)
        : [...prev, symptom]
    );
  };

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const startAnalysis = () => {
    setIsAnalyzing(true);
    // Simulation de l'analyse IA
    setTimeout(() => {
      setIsAnalyzing(false);
      setCurrentStep(3);
    }, 3000);
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 0:
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Âge
              </label>
              <input
                type="number"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                placeholder="Votre âge"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Genre
              </label>
              <select
                value={gender}
                onChange={(e) => setGender(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              >
                <option value="">Sélectionnez votre genre</option>
                <option value="male">Masculin</option>
                <option value="female">Féminin</option>
                <option value="other">Autre</option>
              </select>
            </div>
          </div>
        );

      case 1:
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-4">
                Sélectionnez vos symptômes actuels
              </label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {commonSymptoms.map((symptom) => (
                  <button
                    key={symptom}
                    onClick={() => handleSymptomToggle(symptom)}
                    className={`p-3 rounded-lg border-2 transition-all duration-200 ${
                      symptoms.includes(symptom)
                        ? 'border-orange-500 bg-orange-50 text-orange-700'
                        : 'border-gray-200 hover:border-orange-300 text-gray-700'
                    }`}
                  >
                    {symptom}
                  </button>
                ))}
              </div>
            </div>
            
            {symptoms.length > 0 && (
              <div className="p-4 bg-blue-50 rounded-lg">
                <p className="text-sm text-blue-700">
                  <strong>Symptômes sélectionnés :</strong> {symptoms.join(', ')}
                </p>
              </div>
            )}
          </div>
        );

      case 2:
        return (
          <div className="text-center space-y-6">
            <div className="w-24 h-24 mx-auto bg-gradient-to-br from-orange-500 to-blue-600 rounded-full flex items-center justify-center">
              <CpuChipIcon className="w-12 h-12 text-white" />
            </div>
            
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Analyse en cours...
              </h3>
              <p className="text-gray-600">
                Notre intelligence artificielle analyse vos symptômes pour établir un diagnostic préliminaire.
              </p>
            </div>

            {isAnalyzing ? (
              <div className="space-y-4">
                <div className="w-16 h-16 mx-auto border-4 border-orange-200 border-t-orange-600 rounded-full animate-spin"></div>
                <p className="text-sm text-gray-500">Analyse en cours, veuillez patienter...</p>
              </div>
            ) : (
              <button
                onClick={startAnalysis}
                className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-200"
              >
                Commencer l'analyse
              </button>
            )}
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <div className="w-24 h-24 mx-auto bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center mb-4">
                <CheckCircleIcon className="w-12 h-12 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                Diagnostic terminé !
              </h3>
              <p className="text-gray-600">
                Voici votre diagnostic préliminaire basé sur l'analyse IA
              </p>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
              <h4 className="font-semibold text-gray-900">Résumé de l'analyse</h4>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-blue-50 rounded-lg">
                  <h5 className="font-medium text-blue-900 mb-2">Symptômes analysés</h5>
                  <p className="text-sm text-blue-700">{symptoms.join(', ')}</p>
                </div>
                
                <div className="p-4 bg-green-50 rounded-lg">
                  <h5 className="font-medium text-green-900 mb-2">Profil</h5>
                  <p className="text-sm text-green-700">
                    {age} ans, {gender === 'male' ? 'Masculin' : gender === 'female' ? 'Féminin' : 'Non spécifié'}
                  </p>
                </div>
              </div>

              <div className="p-4 bg-orange-50 rounded-lg">
                <h5 className="font-medium text-orange-900 mb-2">⚠️ Recommandations importantes</h5>
                <p className="text-sm text-orange-700">
                  Ce diagnostic est préliminaire et ne remplace pas une consultation médicale. 
                  Consultez un professionnel de santé pour un diagnostic définitif.
                </p>
              </div>
            </div>

            <div className="flex justify-center space-x-4">
              <button
                onClick={() => setCurrentStep(0)}
                className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:border-orange-300 hover:text-orange-600 transition-colors"
              >
                Nouveau diagnostic
              </button>
              <button className="px-6 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors">
                Imprimer le rapport
              </button>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-orange-50 py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* En-tête */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="w-20 h-20 mx-auto bg-gradient-to-br from-orange-500 to-blue-600 rounded-full flex items-center justify-center mb-6">
            <HeartIcon className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Diagnostic IA de Santé
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Découvrez la puissance de l'intelligence artificielle pour analyser vos symptômes 
            et obtenir un diagnostic préliminaire personnalisé.
          </p>
        </motion.div>

        {/* Étapes */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <div key={index} className="flex items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold ${
                  index <= currentStep
                    ? 'bg-gradient-to-r from-orange-500 to-blue-600 text-white'
                    : 'bg-gray-200 text-gray-500'
                }`}>
                  {index + 1}
                </div>
                {index < steps.length - 1 && (
                  <div className={`w-16 h-1 mx-2 ${
                    index < currentStep ? 'bg-gradient-to-r from-orange-500 to-blue-600' : 'bg-gray-200'
                  }`} />
                )}
              </div>
            ))}
          </div>
          
          <div className="mt-4 text-center">
            <h2 className="text-xl font-semibold text-gray-900">
              {steps[currentStep].title}
            </h2>
            <p className="text-gray-600">
              {steps[currentStep].description}
            </p>
          </div>
        </div>

        {/* Contenu de l'étape */}
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
          className="bg-white rounded-2xl shadow-xl p-8"
        >
          {renderStepContent()}
        </motion.div>

        {/* Navigation */}
        {currentStep < 3 && (
          <div className="flex justify-between mt-8">
            <button
              onClick={handlePrevious}
              disabled={currentStep === 0}
              className={`px-6 py-3 rounded-lg transition-colors ${
                currentStep === 0
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Précédent
            </button>
            
            <button
              onClick={handleNext}
              disabled={
                (currentStep === 0 && (!age || !gender)) ||
                (currentStep === 1 && symptoms.length === 0)
              }
              className={`px-6 py-3 rounded-lg transition-colors ${
                (currentStep === 0 && (!age || !gender)) ||
                (currentStep === 1 && symptoms.length === 0)
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  : 'bg-gradient-to-r from-orange-500 to-orange-600 text-white hover:from-orange-600 hover:to-orange-700'
              }`}
            >
              Suivant
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default DiagnosticPage;
