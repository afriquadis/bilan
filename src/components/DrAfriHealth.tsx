'use client';

import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import * as Ably from 'ably';
import { useSession } from 'next-auth/react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, FlaskConical, FileDown, ShoppingCart, Phone } from 'lucide-react';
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
  const [analysis, setAnalysis] = useState<HealthAnalysis | null>(null);
  const [language, setLanguage] = useState('fr');
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState<{ from: 'user'|'doctor'; text: string; at: number }[]>([
    { from: 'doctor', text: 'Bonjour, je suis Docteur AFRIQUADIS. Comment puis-je vous aider ?', at: Date.now() }
  ]);
  const searchParams = useSearchParams();
  const { data: session } = useSession();

  useEffect(() => {
    if (searchParams?.get('chat') === '1') setIsChatOpen(true);
  }, [searchParams]);

  // Ably realtime chat setup
  useEffect(() => {
    let realtime: Ably.Realtime | null = null;
    let channel: Ably.Types.RealtimeChannelCallbacks | null = null;
    const apiBase = process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:4000';
    const userId = (((session?.user) as any)?.id || session?.user?.email || session?.user?.name)
      || (typeof window !== 'undefined' && (localStorage.getItem('afq_userId') || 'guest'))
      || 'guest';
    const channelName = `afriquadis:doctor-chat:${userId}`;
    const init = async () => {
      try {
        realtime = new Ably.Realtime({ authUrl: '/api/chat/token' });
        realtime.connection.on('connected', () => {
          channel = realtime!.channels.get(channelName);
          channel.subscribe('message', (msg) => {
            if (msg?.data?.text) {
              setChatMessages((prev) => [...prev, { from: 'doctor', text: String(msg.data.text), at: Date.now() }]);
              // persist incoming doctor messages
              fetch(`${apiBase}/api/chat`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ userId, sender: 'doctor', content: String(msg.data.text) })
              }).catch(() => {});
            }
          });
        });
      } catch (e) {
        // Silencieux: mode dégradé local déjà présent
      }
    };
    init();
    return () => {
      try {
        channel?.detach?.();
        realtime?.close?.();
      } catch {}
    };
  }, [session]);

  const languages = [
    { code: 'fr', name: 'Français', flag: '🇫🇷' },
    { code: 'en', name: 'English', flag: '🇬🇧' },
    { code: 'es', name: 'Español', flag: '🇪🇸' }
  ];

  const t = {
    fr: {
      title: 'Consultation Virtuelle Docteur AFRIQUADIS',
      greeting: 'Bonjour ! Je suis Docteur AFRIQUADIS, votre médecin virtuel',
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
      title: 'Virtual Consultation Docteur AFRIQUADIS',
      greeting: 'Hello! I am Docteur AFRIQUADIS, your virtual doctor',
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
      title: 'Consulta Virtual Docteur AFRIQUADIS',
      greeting: '¡Hola! Soy Docteur AFRIQUADIS, su médico virtual',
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
          <Heart className="w-12 h-12 text-white" />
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
            title="Sélectionnez votre genre"
            aria-label="Sélection du genre"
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
        <FlaskConical className="w-16 h-16 text-white" />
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
              <FileDown className="w-5 h-5" />
              {currentT.downloadPDF}
            </Button>
            
            <Button className="btn-secondary flex items-center gap-2">
              <ShoppingCart className="w-5 h-5" />
              {currentT.orderProducts}
            </Button>
            
            <Button className="btn-modern flex items-center gap-2">
              <Phone className="w-5 h-5" />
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
    <div className="relative overflow-hidden page-transition">
      {/* Bouton chat flottant Docteur AFRIQUADIS */}
      <a
        href="/consultation?chat=1"
        className="fixed bottom-6 right-6 z-50 inline-flex items-center gap-2 px-4 h-12 rounded-full text-white bg-gradient-to-r from-green-500 to-emerald-600 shadow-lg hover:shadow-xl transition-all"
        aria-label="Chat en direct avec Docteur AFRIQUADIS"
      >
        <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-white/20">💬</span>
        <span className="text-sm font-semibold leading-none">Chat Docteur AFRIQUADIS</span>
      </a>

      {/* Panneau de chat */}
      {isChatOpen && (
        <div className="fixed bottom-24 right-6 z-50 w-[min(92vw,360px)] rounded-2xl md3-card shadow-xl overflow-hidden">
          <div className="px-4 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white flex items-center justify-between">
            <span className="font-semibold">Chat — Docteur AFRIQUADIS</span>
            <button onClick={() => setIsChatOpen(false)} className="text-white/90 hover:text-white">×</button>
          </div>
          <div className="h-64 overflow-y-auto p-3 space-y-2 bg-white dark:bg-neutral-900">
            {chatMessages.map((m, i) => (
              <div key={i} className={`flex ${m.from === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] px-3 py-2 rounded-xl text-sm ${m.from === 'user' ? 'bg-emerald-50 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-200' : 'bg-neutral-100 text-neutral-800 dark:bg-neutral-800 dark:text-neutral-200'}`}>
                  {m.text}
                </div>
              </div>
            ))}
          </div>
          <div className="p-3 bg-neutral-50 dark:bg-neutral-900 border-t border-neutral-200 dark:border-neutral-800 flex items-center gap-2">
            <input
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && chatInput.trim()) {
                  const text = chatInput.trim();
                  setChatInput('');
                  setChatMessages((prev) => [...prev, { from: 'user', text, at: Date.now() }]);
                  const apiBase = process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:4000';
                  const userId = (((session?.user) as any)?.id || session?.user?.email || session?.user?.name)
                    || (typeof window !== 'undefined' && (localStorage.getItem('afq_userId') || 'guest'))
                    || 'guest';
                  const channelName = `afriquadis:doctor-chat:${userId}`;
                  try {
                    const r = new Ably.Realtime({ authUrl: '/api/chat/token' });
                    const ch = r.channels.get(channelName);
                    ch.publish('message', { text });
                    setTimeout(() => r.close(), 500);
                  } catch {}
                  // persist user message
                  fetch(`${apiBase}/api/chat`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ userId, sender: 'patient', content: text })
                  }).catch(() => {});
                }
              }}
              placeholder="Écrire un message..."
              className="flex-1 input"
            />
            <button
              onClick={() => {
                if (!chatInput.trim()) return;
                const text = chatInput.trim();
                setChatInput('');
                setChatMessages((prev) => [...prev, { from: 'user', text, at: Date.now() }]);
                const apiBase = process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:4000';
                const userId = (((session?.user) as any)?.id || session?.user?.email || session?.user?.name)
                  || (typeof window !== 'undefined' && (localStorage.getItem('afq_userId') || 'guest'))
                  || 'guest';
                const channelName = `afriquadis:doctor-chat:${userId}`;
                try {
                  const r = new Ably.Realtime({ authUrl: '/api/chat/token' });
                  const ch = r.channels.get(channelName);
                  ch.publish('message', { text });
                  setTimeout(() => r.close(), 500);
                } catch {}
                // persist user message
                fetch(`${apiBase}/api/chat`, {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({ userId, sender: 'patient', content: text })
                }).catch(() => {});
              }}
              className="btn btn-primary"
            >
              Envoyer
            </button>
          </div>
        </div>
      )}
      {/* Éléments décoratifs flottants */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-orange-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-float"></div>
      <div className="absolute top-40 right-10 w-24 h-24 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-float-delay-2s"></div>
      <div className="absolute bottom-20 left-1/4 w-20 h-20 bg-orange-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-float-delay-4s"></div>

      {/* Sélecteur de langue */}
      <div className="absolute top-6 right-6 z-10">
        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          className="language-selector"
          title="Sélectionner la langue"
          aria-label="Sélection de la langue"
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
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              {currentT.title}
            </h1>
            <p className="text-xl text-neutral-600 dark:text-neutral-300 max-w-2xl mx-auto">
              Consultation médicale virtuelle personnalisée avec recommandations AFRIQUADIS
            </p>
          </div>

          {/* Indicateur de progression */}
          <div className="mb-8">
            <div className="flex justify-between items-center">
              {steps.map((_, index) => (
                <div key={index} className="flex items-center">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium ${
                    index <= currentStep
                      ? 'bg-orange-100 text-orange-600'
                      : 'bg-neutral-100 text-neutral-400 dark:bg-neutral-800 dark:text-neutral-500'
                  }`}>
                    {index + 1}
                  </div>
                  {index < steps.length - 1 && (
                    <div className={`w-16 h-1 mx-2 ${
                      index < currentStep ? 'bg-orange-300' : 'bg-neutral-200 dark:bg-neutral-700'
                    }`}></div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Contenu de l'étape */}
          <div className="md3-card rounded-2xl p-8">
            <AnimatePresence mode="wait">
              {steps[currentStep]?.content}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DrAfriHealth;
