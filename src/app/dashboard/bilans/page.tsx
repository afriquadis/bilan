'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { 
  DocumentTextIcon,
  CalendarIcon,
  UserIcon,
  ArrowDownTrayIcon,
  TrashIcon,
  EyeIcon,
  ClockIcon
} from '@heroicons/react/24/outline';

interface Bilan {
  id: string;
  patientInfo: {
    name: string;
    age: string;
    gender: string;
    phone: string;
    weight: string;
    height: string;
    medicalHistory: string;
    allergies: string;
    currentMedications: string;
  };
  selectedSymptoms: string[];
  results: any[];
  timestamp: Date;
}

export default function BilansPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [bilans, setBilans] = useState<Bilan[]>([]);

  useEffect(() => {
    checkAuth();
    loadBilans();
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

  const loadBilans = async () => {
    try {
      const response = await fetch('/api/bilans');
      if (response.ok) {
        const data = await response.json();
        setBilans(data.bilans || []);
      }
    } catch (error) {
      console.error('Erreur lors du chargement des bilans:', error);
    }
  };

  const deleteBilan = async (bilanId: string) => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer ce bilan ?')) return;
    
    try {
      const response = await fetch(`/api/bilans/${bilanId}`, {
        method: 'DELETE',
      });
      
      if (response.ok) {
        setBilans(prev => prev.filter(bilan => bilan.id !== bilanId));
      }
    } catch (error) {
      console.error('Erreur lors de la suppression:', error);
    }
  };

  const downloadPDF = async (bilan: Bilan) => {
    try {
      const response = await fetch('/api/bilans/download', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(bilan),
      });
      
      if (response.ok) {
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `bilan-${bilan.patientInfo.name}-${new Date(bilan.timestamp).toLocaleDateString()}.pdf`;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
      }
    } catch (error) {
      console.error('Erreur lors du téléchargement:', error);
    }
  };

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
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
                <p className="text-sm text-gray-600">Mes Bilans - Historique des diagnostics</p>
              </div>
            </div>
            <div className="flex space-x-4">
              <button
                onClick={() => router.push('/diagnostic')}
                className="bg-gradient-to-r from-orange-500 to-blue-500 text-white px-4 py-2 rounded-xl hover:shadow-lg transition-all duration-200"
              >
                Nouveau diagnostic
              </button>
              <button
                onClick={() => router.push('/dashboard')}
                className="text-gray-600 hover:text-gray-900 transition-colors"
              >
                Retour au tableau de bord
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Mes Bilans de Diagnostic</h2>
          <p className="text-gray-600">Consultez et gérez tous vos diagnostics AFRIQUADIS</p>
        </div>

        {bilans.length === 0 ? (
          <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/60 p-12 text-center">
            <DocumentTextIcon className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Aucun bilan trouvé</h3>
            <p className="text-gray-600 mb-6">Vous n'avez pas encore effectué de diagnostic ou vos bilans n'ont pas été sauvegardés.</p>
            <button
              onClick={() => router.push('/diagnostic')}
              className="bg-gradient-to-r from-orange-500 to-blue-500 text-white px-6 py-3 rounded-xl hover:shadow-lg transition-all duration-200"
            >
              Effectuer un diagnostic
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {bilans.map((bilan) => (
              <div key={bilan.id} className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/60 p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center space-x-4 mb-3">
                      <div className="flex items-center space-x-2">
                        <UserIcon className="w-5 h-5 text-orange-500" />
                        <h3 className="text-xl font-bold text-gray-900">{bilan.patientInfo.name}</h3>
                        <span className="text-sm text-gray-500">({bilan.patientInfo.age} ans, {bilan.patientInfo.gender === 'male' ? 'Homme' : 'Femme'})</span>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                      <div className="flex items-center space-x-2">
                        <CalendarIcon className="w-4 h-4 text-blue-500" />
                        <span className="text-sm text-gray-600">
                          {formatDate(bilan.timestamp)}
                        </span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <DocumentTextIcon className="w-4 h-4 text-green-500" />
                        <span className="text-sm text-gray-600">
                          {bilan.selectedSymptoms.length} symptôme(s) analysé(s)
                        </span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <EyeIcon className="w-4 h-4 text-purple-500" />
                        <span className="text-sm text-gray-600">
                          {bilan.results.length} pathologie(s) identifiée(s)
                        </span>
                      </div>
                    </div>

                    {/* Symptômes sélectionnés */}
                    <div className="mb-4">
                      <h4 className="text-sm font-semibold text-gray-800 mb-2">Symptômes analysés:</h4>
                      <div className="flex flex-wrap gap-2">
                        {bilan.selectedSymptoms.map((symptom, idx) => (
                          <span key={idx} className="px-2 py-1 bg-orange-100 text-orange-800 text-xs rounded-full">
                            {symptom}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Pathologies identifiées */}
                    <div className="mb-4">
                      <h4 className="text-sm font-semibold text-gray-800 mb-2">Pathologies identifiées:</h4>
                      <div className="space-y-2">
                        {bilan.results.map((result, idx) => (
                          <div key={idx} className="flex items-center space-x-2">
                            <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
                            <span className="text-sm text-gray-700">{result.name}</span>
                            <span className="text-xs text-gray-500">({result.confidence}% de confiance)</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-col space-y-2 ml-4">
                    <button
                      onClick={() => downloadPDF(bilan)}
                      className="flex items-center space-x-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white px-4 py-2 rounded-xl hover:shadow-lg transition-all duration-200"
                      title="Télécharger le PDF"
                    >
                      <ArrowDownTrayIcon className="w-4 h-4" />
                      <span>PDF</span>
                    </button>
                    
                    <button
                      onClick={() => router.push(`/diagnostic/final-results?bilanId=${bilan.id}`)}
                      className="flex items-center space-x-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-4 py-2 rounded-xl hover:shadow-lg transition-all duration-200"
                      title="Voir les détails"
                    >
                      <EyeIcon className="w-4 h-4" />
                      <span>Détails</span>
                    </button>
                    
                    <button
                      onClick={() => deleteBilan(bilan.id)}
                      className="flex items-center space-x-2 bg-red-500 text-white px-4 py-2 rounded-xl hover:bg-red-600 transition-all duration-200"
                      title="Supprimer le bilan"
                    >
                      <TrashIcon className="w-4 h-4" />
                      <span>Supprimer</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
