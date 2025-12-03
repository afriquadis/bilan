'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  PlayIcon, 
  ShieldCheckIcon, 
  CpuChipIcon, 
  BeakerIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
  ClockIcon,
  ChartBarIcon,
  SparklesIcon
} from '@heroicons/react/24/outline';
import { useAuth } from '@/hooks/useAuth';
import { ModeIndicator } from '@/components/ProtectedRoute';

interface TestResult {
  testName: string;
  status: 'success' | 'error' | 'warning';
  message: string;
  duration: number;
  details?: any;
}

export default function TestPage() {
  const [isRunning, setIsRunning] = useState(false);
  const [testResults, setTestResults] = useState<TestResult[]>([]);
  const [currentTest, setCurrentTest] = useState<string>('');
  const [progress, setProgress] = useState(0);
  const { isDemoMode, user } = useAuth();

  const tests = [
    {
      id: 'auth',
      name: 'Test d\'Authentification',
      description: 'Vérification du système d\'authentification',
      demo: false,
      real: true
    },
    {
      id: 'diagnostic',
      name: 'Test du Diagnostic IA',
      description: 'Test du moteur de diagnostic intelligent',
      demo: true,
      real: true
    },
    {
      id: 'database',
      name: 'Test de Base de Données',
      description: 'Vérification de la connexion à la base de données',
      demo: false,
      real: true
    },
    {
      id: 'api',
      name: 'Test des API',
      description: 'Test des endpoints API',
      demo: true,
      real: true
    },
    {
      id: 'security',
      name: 'Test de Sécurité',
      description: 'Vérification des mesures de sécurité',
      demo: false,
      real: true
    }
  ];

  const runTest = async (testId: string) => {
    const test = tests.find(t => t.id === testId);
    if (!test) return;

    // Vérifier si le test est disponible dans le mode actuel
    if (isDemoMode && !test.demo) {
      setTestResults(prev => [...prev, {
        testName: test.name,
        status: 'warning',
        message: 'Test non disponible en mode démonstration',
        duration: 0
      }]);
      return;
    }

    if (!isDemoMode && !test.real) {
      setTestResults(prev => [...prev, {
        testName: test.name,
        status: 'warning',
        message: 'Test non disponible en mode réel',
        duration: 0
      }]);
      return;
    }

    const startTime = Date.now();
    setCurrentTest(test.name);

    try {
      let result: TestResult;

      switch (testId) {
        case 'auth':
          result = await testAuthentication();
          break;
        case 'diagnostic':
          result = await testDiagnostic();
          break;
        case 'database':
          result = await testDatabase();
          break;
        case 'api':
          result = await testAPI();
          break;
        case 'security':
          result = await testSecurity();
          break;
        default:
          result = {
            testName: test.name,
            status: 'error',
            message: 'Test non implémenté',
            duration: Date.now() - startTime
          };
      }

      result.duration = Date.now() - startTime;
      setTestResults(prev => [...prev, result]);
    } catch (error) {
      setTestResults(prev => [...prev, {
        testName: test.name,
        status: 'error',
        message: `Erreur: ${error}`,
        duration: Date.now() - startTime
      }]);
    } finally {
      setCurrentTest('');
    }
  };

  const testAuthentication = async (): Promise<TestResult> => {
    try {
      const response = await fetch('/api/auth/me');
      if (response.ok) {
        return {
          testName: 'Test d\'Authentification',
          status: 'success',
          message: 'Système d\'authentification fonctionnel',
          duration: 0,
          details: { status: response.status }
        };
      } else {
        return {
          testName: 'Test d\'Authentification',
          status: 'warning',
          message: 'Authentification requise (normal si non connecté)',
          duration: 0,
          details: { status: response.status }
        };
      }
    } catch (error) {
      return {
        testName: 'Test d\'Authentification',
        status: 'error',
        message: 'Erreur de connexion au système d\'authentification',
        duration: 0,
        details: { error: (error as Error).toString() }
      };
    }
  };

  const testDiagnostic = async (): Promise<TestResult> => {
    try {
      const headers: HeadersInit = {
        'Content-Type': 'application/json',
      };

      if (isDemoMode) {
        headers['x-mode'] = 'demo';
      }

      const response = await fetch('/api/diagnostic', {
        method: 'POST',
        headers,
        body: JSON.stringify({
          patientNom: 'Test',
          patientPrenom: 'User',
          patientAge: 30,
          patientGenre: 'M',
          selectedSymptoms: ['fievre', 'fatigue']
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        return {
          testName: 'Test du Diagnostic IA',
          status: 'success',
          message: `Diagnostic effectué avec succès (${data.data.results?.length || 0} résultats)`,
          duration: 0,
          details: { 
            mode: data.data.mode,
            resultsCount: data.data.results?.length || 0
          }
        };
      } else {
        return {
          testName: 'Test du Diagnostic IA',
          status: 'error',
          message: data.error || 'Erreur lors du diagnostic',
          duration: 0,
          details: { status: response.status }
        };
      }
    } catch (error) {
      return {
        testName: 'Test du Diagnostic IA',
        status: 'error',
        message: 'Erreur de connexion au service de diagnostic',
        duration: 0,
        details: { error: (error as Error).toString() }
      };
    }
  };

  const testDatabase = async (): Promise<TestResult> => {
    try {
      const response = await fetch('/api/products');
      if (response.ok) {
        const data = await response.json();
        return {
          testName: 'Test de Base de Données',
          status: 'success',
          message: 'Connexion à la base de données réussie',
          duration: 0,
          details: { productsCount: data.data?.length || 0 }
        };
      } else {
        return {
          testName: 'Test de Base de Données',
          status: 'error',
          message: 'Erreur de connexion à la base de données',
          duration: 0,
          details: { status: response.status }
        };
      }
    } catch (error) {
      return {
        testName: 'Test de Base de Données',
        status: 'error',
        message: 'Impossible de se connecter à la base de données',
        duration: 0,
        details: { error: (error as Error).toString() }
      };
    }
  };

  const testAPI = async (): Promise<TestResult> => {
    try {
      const endpoints = ['/api/products', '/api/bilans'];
      let successCount = 0;
      let totalCount = endpoints.length;

      for (const endpoint of endpoints) {
        try {
          const response = await fetch(endpoint);
          if (response.ok) {
            successCount++;
          }
        } catch (error) {
          // Ignore individual endpoint errors
        }
      }

      if (successCount === totalCount) {
        return {
          testName: 'Test des API',
          status: 'success',
          message: `Toutes les API sont fonctionnelles (${successCount}/${totalCount})`,
          duration: 0,
          details: { successCount, totalCount }
        };
      } else {
        return {
          testName: 'Test des API',
          status: 'warning',
          message: `Certaines API ne répondent pas (${successCount}/${totalCount})`,
          duration: 0,
          details: { successCount, totalCount }
        };
      }
    } catch (error) {
      return {
        testName: 'Test des API',
        status: 'error',
        message: 'Erreur lors du test des API',
        duration: 0,
        details: { error: (error as Error).toString() }
      };
    }
  };

  const testSecurity = async (): Promise<TestResult> => {
    try {
      // Test de sécurité basique
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: 'test@test.com', password: 'wrongpassword' })
      });

      if (response.status === 401 || response.status === 400) {
        return {
          testName: 'Test de Sécurité',
          status: 'success',
          message: 'Mesures de sécurité actives (rejet des identifiants incorrects)',
          duration: 0,
          details: { status: response.status }
        };
      } else {
        return {
          testName: 'Test de Sécurité',
          status: 'warning',
          message: 'Réponse inattendue du système de sécurité',
          duration: 0,
          details: { status: response.status }
        };
      }
    } catch (error) {
      return {
        testName: 'Test de Sécurité',
        status: 'error',
        message: 'Erreur lors du test de sécurité',
        duration: 0,
        details: { error: (error as Error).toString() }
      };
    }
  };

  const runAllTests = async () => {
    setIsRunning(true);
    setTestResults([]);
    setProgress(0);

    const availableTests = tests.filter(test => 
      (isDemoMode && test.demo) || (!isDemoMode && test.real)
    );

    for (let i = 0; i < availableTests.length; i++) {
      const t = availableTests[i];
      if (!t) continue;
      setProgress((i / availableTests.length) * 100);
      await runTest(t.id);
    }

    setProgress(100);
    setIsRunning(false);
  };

  const clearResults = () => {
    setTestResults([]);
    setProgress(0);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'success':
        return <CheckCircleIcon className="w-5 h-5 text-green-500" />;
      case 'error':
        return <ExclamationTriangleIcon className="w-5 h-5 text-red-500" />;
      case 'warning':
        return <ExclamationTriangleIcon className="w-5 h-5 text-yellow-500" />;
      default:
        return <ClockIcon className="w-5 h-5 text-gray-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'success':
        return 'bg-green-50 border-green-200';
      case 'error':
        return 'bg-red-50 border-red-200';
      case 'warning':
        return 'bg-yellow-50 border-yellow-200';
      default:
        return 'bg-gray-50 border-gray-200';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-blue-50">
      {/* Indicateur de mode */}
      <ModeIndicator feature="Tests Système" />
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <BeakerIcon className="w-8 h-8 text-white" />
            </div>
            
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Tests Système AFRIQUADIS
            </h1>
            
            <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-6">
              Vérifiez le bon fonctionnement de toutes les fonctionnalités de l'application
            </p>

            {/* Mode Info */}
            <div className="inline-flex items-center space-x-2 bg-blue-50 border border-blue-200 rounded-lg px-4 py-2 text-blue-700">
              {isDemoMode ? (
                <>
                  <PlayIcon className="w-4 h-4" />
                  <span className="text-sm font-medium">Mode Démonstration - Tests limités</span>
                </>
              ) : (
                <>
                  <ShieldCheckIcon className="w-4 h-4" />
                  <span className="text-sm font-medium">Mode Réel - Tests complets</span>
                </>
              )}
            </div>
          </motion.div>
        </div>

        {/* Controls */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white rounded-xl shadow-lg p-6 mb-8"
        >
          <div className="flex flex-col sm:flex-row gap-4 justify-between items-center">
            <div className="flex flex-wrap gap-2">
              <button
                onClick={runAllTests}
                disabled={isRunning}
                className="bg-gradient-to-r from-orange-500 to-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-orange-600 hover:to-blue-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
              >
                <BeakerIcon className="w-5 h-5" />
                <span>{isRunning ? 'Tests en cours...' : 'Lancer tous les tests'}</span>
              </button>
              
              <button
                onClick={clearResults}
                disabled={isRunning}
                className="border border-gray-300 text-gray-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Effacer les résultats
              </button>
            </div>

            {/* Progress Bar */}
            {isRunning && (
              <div className="flex items-center space-x-3">
                <div className="w-32 bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-orange-500 to-blue-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <span className="text-sm text-gray-600">{Math.round(progress)}%</span>
              </div>
            )}
          </div>

          {/* Current Test */}
          {currentTest && (
            <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-center space-x-2 text-blue-700">
                <ClockIcon className="w-4 h-4" />
                <span className="text-sm font-medium">Test en cours: {currentTest}</span>
              </div>
            </div>
          )}
        </motion.div>

        {/* Tests Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8"
        >
          {tests.map((test, index) => (
            <motion.div
              key={test.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 * index }}
              className={`bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-200 ${
                (!test.demo && isDemoMode) || (!test.real && !isDemoMode) ? 'opacity-50' : ''
              }`}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 bg-gradient-to-r from-orange-500 to-blue-600 rounded-lg flex items-center justify-center">
                  <CpuChipIcon className="w-5 h-5 text-white" />
                </div>
                
                <div className="flex space-x-1">
                  {test.demo && (
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                      <PlayIcon className="w-3 h-3 mr-1" />
                      Démo
                    </span>
                  )}
                  {test.real && (
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      <ShieldCheckIcon className="w-3 h-3 mr-1" />
                      Réel
                    </span>
                  )}
                </div>
              </div>
              
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {test.name}
              </h3>
              
              <p className="text-gray-600 text-sm mb-4">
                {test.description}
              </p>
              
              <button
                onClick={() => runTest(test.id)}
                disabled={isRunning || ((!test.demo && isDemoMode) || (!test.real && !isDemoMode))}
                className="w-full bg-gradient-to-r from-orange-500 to-blue-600 text-white py-2 px-4 rounded-lg font-medium hover:from-orange-600 hover:to-blue-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Lancer le test
              </button>
            </motion.div>
          ))}
        </motion.div>

        {/* Results */}
        {testResults.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-xl shadow-lg p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-gray-900">
                Résultats des Tests
              </h3>
              <div className="flex items-center space-x-2">
                <ChartBarIcon className="w-5 h-5 text-gray-500" />
                <span className="text-sm text-gray-600">
                  {testResults.length} test{testResults.length > 1 ? 's' : ''} effectué{testResults.length > 1 ? 's' : ''}
                </span>
              </div>
            </div>

            <div className="space-y-4">
              {testResults.map((result, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className={`border rounded-lg p-4 ${getStatusColor(result.status)}`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-3">
                      {getStatusIcon(result.status)}
                      <div>
                        <h4 className="font-semibold text-gray-900">
                          {result.testName}
                        </h4>
                        <p className="text-sm text-gray-600 mt-1">
                          {result.message}
                        </p>
                        {result.details && (
                          <div className="mt-2 text-xs text-gray-500">
                            <details>
                              <summary className="cursor-pointer hover:text-gray-700">
                                Détails techniques
                              </summary>
                              <pre className="mt-2 p-2 bg-gray-100 rounded text-xs overflow-x-auto">
                                {JSON.stringify(result.details, null, 2)}
                              </pre>
                            </details>
                          </div>
                        )}
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <div className="text-sm font-medium text-gray-900">
                        {result.duration}ms
                      </div>
                      <div className="text-xs text-gray-500">
                        Durée
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
