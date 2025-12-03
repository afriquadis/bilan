'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FlaskConical, ShieldCheck, Cpu, Clock3, CheckCircle2, AlertTriangle, ArrowRight, ArrowLeft, User, Heart } from 'lucide-react';
import { runDiagnostic } from '@/lib/diagnosticEngineEnrichi';
import db from '@/data/db.json';
import { useAuth } from '@/hooks/useAuth';
import { useNotification } from '@/components/NotificationSystem';
import AppShell from '@/components/AppShell';

interface Symptom {
  id: string;
  name: string;
  category: string;
  severity: 'low' | 'medium' | 'high';
  duration: string;
  description?: string;
}

interface DiagnosticResult {
  id: string;
  symptoms: Symptom[];
  possibleConditions: Array<{
    name: string;
    probability: number;
    description: string;
    recommendations: string[];
  }>;
  generalRecommendations: string[];
  urgency: 'low' | 'medium' | 'high';
  createdAt: string;
}

const DiagnosticPage = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [symptoms, setSymptoms] = useState<Symptom[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<DiagnosticResult | null>(null);
  const resultsRef = useRef<HTMLDivElement | null>(null);
  const [formData, setFormData] = useState({
    age: '',
    gender: '',
    medicalHistory: '',
    currentMedications: ''
  });

  const { user, isDemoMode } = useAuth();
  const { addNotification } = useNotification();

  const steps = [
    { id: 'personal', title: 'Informations personnelles', icon: User },
    { id: 'symptoms', title: 'Symptômes', icon: Heart },
    { id: 'analysis', title: 'Analyse IA', icon: Cpu },
    { id: 'results', title: 'Résultats', icon: CheckCircle2 }
  ];

  const symptomCategories = [
    {
      name: 'Général',
      symptoms: [
        'Fatigue', 'Fièvre', 'Perte de poids', 'Gain de poids', 'Malaise général'
      ]
    },
    {
      name: 'Cardiovasculaire',
      symptoms: [
        'Douleur thoracique', 'Essoufflement', 'Palpitations', 'Vertiges', 'Œdème'
      ]
    },
    {
      name: 'Respiratoire',
      symptoms: [
        'Toux', 'Difficulté respiratoire', 'Douleur thoracique', 'Expectoration', 'Sifflement'
      ]
    },
    {
      name: 'Digestif',
      symptoms: [
        'Nausées', 'Vomissements', 'Douleur abdominale', 'Diarrhée', 'Constipation'
      ]
    },
    {
      name: 'Neurologique',
      symptoms: [
        'Maux de tête', 'Étourdissements', 'Troubles de la vision', 'Faiblesse', 'Engourdissement'
      ]
    }
  ];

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

  const exportResultsAsPdf = () => {
    if (!resultsRef.current) return;
    const printContents = resultsRef.current.innerHTML;
    const win = window.open('', '_blank', 'width=800,height=900');
    if (!win) return;
    win.document.open();
    win.document.write(`
      <html>
        <head>
          <title>Ordonnance AFRIQUADIS</title>
          <style>
            body { font-family: Arial, sans-serif; color: #111; }
            h1,h2,h3 { margin: 0 0 8px; }
            .section { margin-bottom: 16px; }
            .badge { display:inline-block; padding:4px 8px; border-radius:8px; background:#eef; color:#225; font-size:12px; }
            ul { margin: 8px 0 0 18px; }
          </style>
        </head>
        <body>
          <h1>Ordonnance AFRIQUADIS</h1>
          <div class="section">Date: ${new Date().toLocaleString()}</div>
          ${printContents}
        </body>
      </html>
    `);
    win.document.close();
    win.focus();
    win.print();
    win.close();
  };

  const downloadOrdonnancePdf = async () => {
    try {
      if (!result) return;
      const serverBase = process.env.NEXT_PUBLIC_SERVER_BASE_URL || 'http://localhost:4000';
      const patientName = (user?.name || 'Patient AFRIQUADIS').toString();
      const prescriptions: string[] = [];
      result.possibleConditions.forEach((c) => {
        c.recommendations.forEach((r) => {
          if (r.toLowerCase().includes('produit afriquadis recommandé')) prescriptions.push(r);
        });
      });
      if (prescriptions.length === 0) prescriptions.push('Conseils hygiène de vie AFRIQUADIS');

      const resp = await fetch(`${serverBase}/api/ordonnance/download`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ patientName, prescriptions })
      });
      if (!resp.ok) throw new Error('Génération échouée');

      const blob = await resp.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `ordonnance_${patientName.replace(/\s/g, '_')}.pdf`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
      addNotification({ type: 'success', title: 'Ordonnance', message: 'Téléchargement démarré.' });
    } catch (e) {
      addNotification({ type: 'error', title: 'Ordonnance', message: "Impossible de télécharger l'ordonnance." });
    }
  };

  const addSymptom = (symptomName: string, category: string) => {
    const newSymptom: Symptom = {
      id: Date.now().toString(),
      name: symptomName,
      category,
      severity: 'medium',
      duration: '1-3 jours'
    };
    setSymptoms([...symptoms, newSymptom]);
    addNotification({
      type: 'success',
      title: 'Symptôme ajouté',
      message: `${symptomName} a été ajouté à votre liste`
    });
  };

  const removeSymptom = (symptomId: string) => {
    setSymptoms(symptoms.filter(s => s.id !== symptomId));
  };

  const startAnalysis = async () => {
    setIsAnalyzing(true);
    try {
      const selected = symptoms.map(s => s.name);
      const results: any[] = await runDiagnostic(selected);
      const localProducts: any[] = (db as any)?.products || [];

      const top = (results || []).slice(0, 3);
      const mappedConditions = top.map((r: any) => {
        const recs: string[] = [];
        if (Array.isArray(r?.productKit?.products)) {
          r.productKit.products.forEach((kp: any) => {
            const match = localProducts.find((p: any) => p.id === kp.id || p.name === kp.name);
            if (match?.name) recs.push(`Produit AFRIQUADIS recommandé: ${match.name}`);
          });
        }
        if (Array.isArray(r?.aiInsights)) {
          recs.push(...r.aiInsights.slice(0, 3));
        }
        return {
          name: r.pathologyName || 'Pathologie probable',
          probability: Math.max(0, Math.min(100, Number(r.confidence) || 0)),
          description: (r?.aiInsights && r.aiInsights[0]) || 'Analyse basée sur vos symptômes déclarés.',
          recommendations: recs.length ? recs : ['Consultez un professionnel si les symptômes persistent.']
        };
      });

      const urgency: 'low' | 'medium' | 'high' = top.some((t: any) => t.urgency === 'high')
        ? 'high'
        : top.some((t: any) => t.urgency === 'medium')
          ? 'medium'
          : 'low';

      const resultPayload: DiagnosticResult = {
        id: Date.now().toString(),
        symptoms,
        possibleConditions: mappedConditions,
        generalRecommendations: [
          'Diagnostic établi uniquement sur vos symptômes sélectionnés.',
          'Les produits recommandés sont exclusivement des produits AFRIQUADIS présents en base.',
          'Contactez Docteur AFRIQUADIS pour un avis personnalisé.'
        ],
        urgency,
        createdAt: new Date().toISOString()
      };

      setResult(resultPayload);
      setCurrentStep(3);
      addNotification({ type: 'success', title: 'Analyse terminée', message: 'Résultats disponibles.' });
    } catch (e) {
      console.error(e);
      addNotification({ type: 'error', title: 'Analyse impossible', message: 'Réessayez plus tard.' });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div className="text-center mb-8">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4">
                Informations personnelles
              </h2>
              <p className="text-gray-600 dark:text-gray-300">
                Ces informations nous aident à personnaliser votre diagnostic
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="label">Âge</label>
                <input
                  type="number"
                  className="input"
                  placeholder="Votre âge"
                  value={formData.age}
                  onChange={(e) => setFormData({...formData, age: e.target.value})}
                />
              </div>
              
              <div>
                <label className="label">Genre</label>
                <select
                  className="input"
                  value={formData.gender}
                  onChange={(e) => setFormData({...formData, gender: e.target.value})}
                >
                  <option value="">Sélectionnez</option>
                  <option value="male">Homme</option>
                  <option value="female">Femme</option>
                  <option value="other">Autre</option>
                </select>
              </div>
            </div>

            <div>
              <label className="label">Antécédents médicaux</label>
              <textarea
                className="input h-24 resize-none"
                placeholder="Décrivez vos antécédents médicaux..."
                value={formData.medicalHistory}
                onChange={(e) => setFormData({...formData, medicalHistory: e.target.value})}
              />
            </div>

            <div>
              <label className="label">Médicaments actuels</label>
              <textarea
                className="input h-24 resize-none"
                placeholder="Listez vos médicaments actuels..."
                value={formData.currentMedications}
                onChange={(e) => setFormData({...formData, currentMedications: e.target.value})}
              />
            </div>
          </motion.div>
        );

      case 1:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div className="text-center mb-8">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4">
                Décrivez vos symptômes
              </h2>
              <p className="text-gray-600 dark:text-gray-300">
                Sélectionnez les symptômes que vous ressentez actuellement
              </p>
            </div>

            {/* Symptômes sélectionnés */}
            {symptoms.length > 0 && (
              <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
                <h3 className="font-semibold text-blue-900 dark:text-blue-100 mb-3">
                  Symptômes sélectionnés ({symptoms.length})
                </h3>
                <div className="flex flex-wrap gap-2">
                  {symptoms.map((symptom) => (
                    <span
                      key={symptom.id}
                      className="inline-flex items-center px-3 py-1 bg-blue-100 dark:bg-blue-800 text-blue-800 dark:text-blue-200 rounded-full text-sm"
                    >
                      {symptom.name}
                      <button
                        onClick={() => removeSymptom(symptom.id)}
                        className="ml-2 text-blue-600 dark:text-blue-300 hover:text-blue-800 dark:hover:text-blue-100"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Catégories de symptômes */}
            <div className="space-y-6">
              {symptomCategories.map((category) => (
                <div key={category.name} className="card card-body">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                    {category.name}
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                    {category.symptoms.map((symptom) => (
                      <button
                        key={symptom}
                        onClick={() => addSymptom(symptom, category.name)}
                        className="p-3 text-sm font-medium text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 hover:bg-blue-100 dark:hover:bg-blue-900/30 hover:text-blue-700 dark:hover:text-blue-300 rounded-lg transition-colors"
                      >
                        {symptom}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        );

      case 2:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-center space-y-8"
          >
            <div className="space-y-4">
              <div className="w-20 h-20 mx-auto bg-gradient-to-br from-blue-500 to-orange-500 rounded-full flex items-center justify-center">
                <Cpu className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
                Analyse en cours
              </h2>
              <p className="text-gray-600 dark:text-gray-300 max-w-md mx-auto">
                Notre intelligence artificielle analyse vos symptômes pour vous fournir 
                des recommandations personnalisées.
              </p>
            </div>

            {isAnalyzing ? (
              <div className="space-y-6">
                <div className="w-16 h-16 mx-auto">
                  <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-200 border-t-blue-600"></div>
                </div>
                <div className="space-y-2">
                  <p className="text-gray-600 dark:text-gray-300">Analyse des symptômes...</p>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div className="bg-gradient-to-r from-blue-500 to-orange-500 h-2 rounded-full animate-pulse" style={{width: '60%'}}></div>
                  </div>
                </div>
              </div>
            ) : (
              <button
                onClick={startAnalysis}
                className="btn btn-primary text-lg px-8 py-4"
                disabled={symptoms.length === 0}
              >
                Lancer l'analyse IA
              </button>
            )}
          </motion.div>
        );

      case 3:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            {result && (
              <>
                <div className="text-center mb-8">
                  <div className="w-16 h-16 mx-auto bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mb-4">
                    <CheckCircle2 className="w-8 h-8 text-green-600 dark:text-green-400" />
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
                    Diagnostic terminé
                  </h2>
                  <p className="text-gray-600 dark:text-gray-300">
                    Voici les résultats de l'analyse de vos symptômes
                  </p>
                  <div className="mt-4">
                    <div className="flex items-center justify-center gap-3 flex-wrap">
                      <button onClick={exportResultsAsPdf} className="btn btn-outline">
                        Imprimer (aperçu navigateur)
                      </button>
                      <button onClick={downloadOrdonnancePdf} className="btn btn-primary">
                        Télécharger l'ordonnance (PDF)
                      </button>
                    </div>
                  </div>
                </div>

                {/* Conditions possibles */}
                <div ref={resultsRef} className="space-y-4">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                    Conditions possibles
                  </h3>
                  {result.possibleConditions.map((condition, index) => (
                    <div key={index} className="card card-body">
                      <div className="flex items-start justify-between mb-3">
                        <h4 className="text-lg font-semibold text-gray-900 dark:text-white">
                          {condition.name}
                        </h4>
                        <span className="badge badge-primary">
                          {condition.probability}% de probabilité
                        </span>
                      </div>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        {condition.description}
                      </p>
                      <div>
                        <h5 className="font-medium text-gray-900 dark:text-white mb-2">
                          Recommandations :
                        </h5>
                        <ul className="space-y-1">
                          {condition.recommendations.map((rec, i) => (
                            <li key={i} className="flex items-start space-x-2 text-sm text-gray-600 dark:text-gray-300">
                              <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                              <span>{rec}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Recommandations générales */}
                <div className="card card-body">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                    Recommandations générales
                  </h3>
                  <ul className="space-y-2">
                    {result.generalRecommendations.map((rec, index) => (
                      <li key={index} className="flex items-start space-x-3 text-gray-600 dark:text-gray-300">
                        <ArrowRight className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
                        <span>{rec}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Niveau d'urgence */}
                <div className={`card card-body ${
                  result.urgency === 'high' ? 'border-red-200 bg-red-50 dark:bg-red-900/20' :
                  result.urgency === 'medium' ? 'border-yellow-200 bg-yellow-50 dark:bg-yellow-900/20' :
                  'border-green-200 bg-green-50 dark:bg-green-900/20'
                }`}>
                  <div className="flex items-center space-x-3">
                    <AlertTriangle className={`w-6 h-6 ${
                      result.urgency === 'high' ? 'text-red-500' :
                      result.urgency === 'medium' ? 'text-yellow-500' :
                      'text-green-500'
                    }`} />
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-white">
                        Niveau d'urgence : {result.urgency === 'high' ? 'Élevé' : result.urgency === 'medium' ? 'Modéré' : 'Faible'}
                      </h4>
                      <p className="text-sm text-gray-600 dark:text-gray-300">
                        {result.urgency === 'high' ? 'Consultez un médecin rapidement' :
                         result.urgency === 'medium' ? 'Surveillez vos symptômes et consultez si nécessaire' :
                         'Continuez à surveiller vos symptômes'}
                      </p>
                    </div>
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
    <AppShell>
      <div className="container-responsive section-padding">
        {/* Mode Indicator */}
        <div className="mb-8">
          <div className={`inline-flex items-center space-x-2 px-4 py-2 rounded-full text-sm font-medium ${
            isDemoMode
              ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300'
              : 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300'
          }`}>
            {isDemoMode ? (
              <FlaskConical className="w-4 h-4" />
            ) : (
              <ShieldCheck className="w-4 h-4" />
            )}
            <span>{isDemoMode ? 'Mode Démonstration' : 'Mode Production'}</span>
          </div>
        </div>

        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <div className={`flex items-center justify-center w-10 h-10 rounded-full ${
                  index <= currentStep
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-200 dark:bg-gray-700 text-gray-500 dark:text-gray-400'
                }`}>
                  <step.icon className="w-5 h-5" />
                </div>
                <div className="ml-3 hidden sm:block">
                  <p className={`text-sm font-medium ${
                    index <= currentStep
                      ? 'text-blue-600 dark:text-blue-400'
                      : 'text-gray-500 dark:text-gray-400'
                  }`}>
                    {step.title}
                  </p>
                </div>
                {index < steps.length - 1 && (
                  <div className={`hidden sm:block w-16 h-0.5 mx-4 ${
                    index < currentStep ? 'bg-blue-500' : 'bg-gray-200 dark:bg-gray-700'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-4xl mx-auto">
          <div className="md3-card card-body">
            <AnimatePresence mode="wait">
              {renderStep()}
            </AnimatePresence>

            {/* Navigation */}
            <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
              <button
                onClick={handlePrevious}
                disabled={currentStep === 0}
                className="btn btn-outline flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Précédent</span>
              </button>

              <div className="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400">
                <Clock3 className="w-4 h-4" />
                <span>Étape {currentStep + 1} sur {steps.length}</span>
              </div>

              {currentStep < steps.length - 1 ? (
                <button
                  onClick={handleNext}
                  disabled={currentStep === 1 && symptoms.length === 0}
                  className="btn btn-primary flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <span>Suivant</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={() => {
                    setCurrentStep(0);
                    setSymptoms([]);
                    setResult(null);
                    setFormData({ age: '', gender: '', medicalHistory: '', currentMedications: '' });
                  }}
                  className="btn btn-secondary"
                >
                  Nouveau diagnostic
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
};

export default DiagnosticPage;