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
  ClockIcon
} from '@heroicons/react/24/outline';

interface Symptom {
  id: string;
  name: string;
  category: string;
  severity: 'low' | 'medium' | 'high';
}

interface Pathology {
  id: string;
  name: string;
  description: string;
  symptoms: string[];
  confidence: number;
  recommendations: string[];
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
    phone: ''
  });
  const [diagnosticResult, setDiagnosticResult] = useState<Pathology | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const symptoms: Symptom[] = [
    { id: 'fever', name: 'Fièvre', category: 'Général', severity: 'high' },
    { id: 'headache', name: 'Maux de tête', category: 'Neurologique', severity: 'medium' },
    { id: 'fatigue', name: 'Fatigue', category: 'Général', severity: 'low' },
    { id: 'cough', name: 'Toux', category: 'Respiratoire', severity: 'medium' },
    { id: 'nausea', name: 'Nausées', category: 'Digestif', severity: 'medium' },
    { id: 'dizziness', name: 'Vertiges', category: 'Neurologique', severity: 'high' },
    { id: 'chest_pain', name: 'Douleur thoracique', category: 'Cardiovasculaire', severity: 'high' },
    { id: 'abdominal_pain', name: 'Douleur abdominale', category: 'Digestif', severity: 'medium' },
    { id: 'joint_pain', name: 'Douleur articulaire', category: 'Musculaire', severity: 'low' },
    { id: 'skin_rash', name: 'Éruption cutanée', category: 'Dermatologique', severity: 'medium' }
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
      // Simulation d'analyse IA
      await new Promise(resolve => setTimeout(resolve, 3000));

      // Résultat simulé basé sur les symptômes sélectionnés
      const mockResult: Pathology = {
        id: 'malaria',
        name: 'Paludisme',
        description: 'Maladie infectieuse transmise par les moustiques',
        symptoms: selectedSymptoms,
        confidence: 85,
        recommendations: [
          'Consulter un médecin immédiatement',
          'Prendre du repos',
          'Boire beaucoup d\'eau',
          'Éviter les moustiques'
        ]
      };

      setDiagnosticResult(mockResult);
      setCurrentStep(3);
    } catch (error) {
      console.error('Erreur lors de l\'analyse:', error);
    } finally {
      setIsAnalyzing(false);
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

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Progression */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            {[1, 2, 3].map((step) => (
              <div key={step} className="flex items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  currentStep >= step 
                    ? 'bg-gradient-to-r from-orange-500 to-blue-500 text-white' 
                    : 'bg-gray-200 text-gray-600'
                }`}>
                  {step}
                </div>
                {step < 3 && (
                  <div className={`w-20 h-1 mx-2 ${
                    currentStep > step ? 'bg-gradient-to-r from-orange-500 to-blue-500' : 'bg-gray-200'
                  }`} />
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-2">
            <span className="text-sm text-gray-600">Informations patient</span>
            <span className="text-sm text-gray-600">Symptômes</span>
            <span className="text-sm text-gray-600">Résultats</span>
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
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              {symptoms.map((symptom) => (
                <button
                  key={symptom.id}
                  onClick={() => handleSymptomToggle(symptom.id)}
                  className={`p-4 rounded-xl border-2 transition-all duration-200 text-left ${
                    selectedSymptoms.includes(symptom.id)
                      ? 'border-orange-500 bg-orange-50'
                      : 'border-gray-200 hover:border-orange-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-gray-900">{symptom.name}</span>
                    <span className={`px-2 py-1 rounded-full text-xs border ${getSeverityColor(symptom.severity)}`}>
                      {symptom.severity === 'high' ? 'Élevé' : symptom.severity === 'medium' ? 'Moyen' : 'Faible'}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mt-1">{symptom.category}</p>
                </button>
              ))}
            </div>
            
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
                <span>Analyser</span>
              </button>
            </div>
          </div>
        )}

        {/* Étape 3: Résultats */}
        {currentStep === 3 && diagnosticResult && (
          <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/60 p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Résultats du diagnostic</h2>
            
            <div className="space-y-6">
              {/* Pathologie identifiée */}
              <div className="bg-gradient-to-r from-orange-50 to-blue-50 rounded-2xl p-6 border border-orange-200">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-gray-900">{diagnosticResult.name}</h3>
                  <div className="flex items-center space-x-2">
                    <CheckCircleIcon className="w-6 h-6 text-green-500" />
                    <span className="text-sm font-medium text-gray-600">
                      Confiance: {diagnosticResult.confidence}%
                    </span>
                  </div>
                </div>
                <p className="text-gray-700">{diagnosticResult.description}</p>
              </div>
              
              {/* Recommandations */}
              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-4">Recommandations</h4>
                <div className="space-y-3">
                  {diagnosticResult.recommendations.map((recommendation, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <CheckCircleIcon className="w-5 h-5 text-green-500 mt-0.5" />
                      <span className="text-gray-700">{recommendation}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Actions */}
              <div className="flex justify-between pt-6 border-t border-gray-200">
                <button
                  onClick={() => {
                    setCurrentStep(1);
                    setDiagnosticResult(null);
                    setSelectedSymptoms([]);
                    setPatientInfo({ name: '', age: '', gender: '', phone: '' });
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
              <h3 className="text-xl font-bold text-gray-900 mb-2">Analyse en cours</h3>
              <p className="text-gray-600">Notre IA analyse vos symptômes...</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}