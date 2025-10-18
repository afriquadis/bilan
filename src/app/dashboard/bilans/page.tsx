'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  ArrowLeftIcon,
  DocumentTextIcon,
  CalendarIcon,
  HeartIcon,
  EyeIcon,
  TrashIcon,
  PlusIcon,
  MagnifyingGlassIcon,
  DownloadIcon,
  ShareIcon,
  PrinterIcon,
  ChartBarIcon,
  TrendingUpIcon,
  TrendingDownIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon,
  ClockIcon,
  UserIcon,
  FunnelIcon,
  SortAscendingIcon
} from '@heroicons/react/24/outline';

interface Bilan {
  id: string;
  patientNom: string;
  pathology: string;
  confidence: number;
  symptoms: string[];
  date: string;
  recommendations: string[];
  products: string[];
  totalPrice: number;
  status: 'completed' | 'pending' | 'reviewed';
  doctorNotes?: string;
  followUpDate?: string;
}

export default function DashboardBilansPage() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [bilans, setBilans] = useState<Bilan[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'date' | 'confidence' | 'name'>('date');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [selectedBilan, setSelectedBilan] = useState<Bilan | null>(null);
  const [showBilanModal, setShowBilanModal] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const token = localStorage.getItem('auth-token');
        const userData = localStorage.getItem('user');
        
        if (!token || !userData) {
          router.push('/');
          return;
        }
        
        const user = JSON.parse(userData);
        setUser(user);
        
        // Charger les bilans depuis localStorage
        loadBilans();
      } catch (error) {
        console.error('Erreur de vérification auth:', error);
        router.push('/');
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, [router]);

  const loadBilans = () => {
    try {
      const savedBilans = JSON.parse(localStorage.getItem('afriquadis_diagnostics') || '[]');
      // Transformer les données pour correspondre à l'interface Bilan
      const transformedBilans: Bilan[] = savedBilans.map((bilan: any, index: number) => ({
        id: `bilan-${index}`,
        patientNom: bilan.patientNom || 'Patient anonyme',
        pathology: bilan.pathology || 'Non déterminée',
        confidence: bilan.confidence || 0,
        symptoms: bilan.symptoms || [],
        date: bilan.date || new Date().toISOString(),
        recommendations: bilan.recommendations || [],
        products: bilan.products || [],
        totalPrice: bilan.totalPrice || 0,
        status: 'completed' as const,
        doctorNotes: bilan.doctorNotes,
        followUpDate: bilan.followUpDate
      }));
      setBilans(transformedBilans);
    } catch (error) {
      console.error('Erreur lors du chargement des bilans:', error);
      setBilans([]);
    }
  };

  const deleteBilan = (id: string) => {
    const newBilans = bilans.filter(bilan => bilan.id !== id);
    setBilans(newBilans);
    // Mettre à jour localStorage
    const updatedDiagnostics = newBilans.map(bilan => ({
      patientNom: bilan.patientNom,
      pathology: bilan.pathology,
      confidence: bilan.confidence,
      symptoms: bilan.symptoms,
      date: bilan.date,
      recommendations: bilan.recommendations,
      products: bilan.products,
      totalPrice: bilan.totalPrice,
      doctorNotes: bilan.doctorNotes,
      followUpDate: bilan.followUpDate
    }));
    localStorage.setItem('afriquadis_diagnostics', JSON.stringify(updatedDiagnostics));
  };

  const filteredAndSortedBilans = bilans
    .filter(bilan => {
      const matchesSearch = 
        bilan.patientNom.toLowerCase().includes(searchTerm.toLowerCase()) ||
        bilan.pathology.toLowerCase().includes(searchTerm.toLowerCase()) ||
        bilan.symptoms.some(symptom => symptom.toLowerCase().includes(searchTerm.toLowerCase()));
      
      const matchesStatus = selectedStatus === 'all' || bilan.status === selectedStatus;
      
      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
      let comparison = 0;
      
      switch (sortBy) {
        case 'date':
          comparison = new Date(a.date).getTime() - new Date(b.date).getTime();
          break;
        case 'confidence':
          comparison = a.confidence - b.confidence;
          break;
        case 'name':
          comparison = a.patientNom.localeCompare(b.patientNom);
          break;
      }
      
      return sortOrder === 'asc' ? comparison : -comparison;
    });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'reviewed':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 80) return 'text-green-600';
    if (confidence >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getConfidenceIcon = (confidence: number) => {
    if (confidence >= 80) return <CheckCircleIcon className="w-5 h-5 text-green-600" />;
    if (confidence >= 60) return <ExclamationTriangleIcon className="w-5 h-5 text-yellow-600" />;
    return <ExclamationTriangleIcon className="w-5 h-5 text-red-600" />;
  };

  const exportBilan = (bilan: Bilan) => {
    const content = `
BILAN MÉDICAL AFRIQUADIS
========================

Patient: ${bilan.patientNom}
Date: ${new Date(bilan.date).toLocaleDateString('fr-FR')}
Pathologie suspectée: ${bilan.pathology}
Confiance: ${bilan.confidence}%

SYMPTÔMES:
${bilan.symptoms.map(s => `• ${s}`).join('\n')}

RECOMMANDATIONS:
${bilan.recommendations.map(r => `• ${r}`).join('\n')}

PRODUITS RECOMMANDÉS:
${bilan.products.map(p => `• ${p}`).join('\n')}

Prix total: ${bilan.totalPrice.toLocaleString()} FCFA

---
Généré par AFRIQUADIS - Diagnostic IA
Contact: +228 92543376
    `.trim();

    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bilan-${bilan.patientNom}-${new Date(bilan.date).toISOString().split('T')[0]}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const shareBilan = (bilan: Bilan) => {
    if (navigator.share) {
      navigator.share({
        title: `Bilan médical - ${bilan.patientNom}`,
        text: `Bilan médical AFRIQUADIS pour ${bilan.patientNom}. Pathologie: ${bilan.pathology} (${bilan.confidence}% de confiance)`,
        url: window.location.href
      });
    } else {
      // Fallback: copier dans le presse-papier
      const text = `Bilan médical AFRIQUADIS\nPatient: ${bilan.patientNom}\nPathologie: ${bilan.pathology}\nConfiance: ${bilan.confidence}%\nDate: ${new Date(bilan.date).toLocaleDateString('fr-FR')}`;
      navigator.clipboard.writeText(text).then(() => {
        alert('Bilan copié dans le presse-papier !');
      });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-orange-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Chargement...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-blue-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Link 
                href="/dashboard"
                className="flex items-center space-x-2 text-gray-600 hover:text-orange-600 transition-colors"
              >
                <ArrowLeftIcon className="w-5 h-5" />
                <span>Retour</span>
              </Link>
              <div className="h-6 w-px bg-gray-300"></div>
              <h1 className="text-xl font-semibold text-gray-900">Gestion des Bilans</h1>
            </div>
            
            <Link 
              href="/diagnostic"
              className="flex items-center space-x-2 bg-gradient-to-r from-orange-500 to-blue-600 text-white px-4 py-2 rounded-lg hover:from-orange-600 hover:to-blue-700 transition-all duration-200"
            >
              <PlusIcon className="w-4 h-4" />
              <span>Nouveau Diagnostic</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Contenu principal */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Statistiques */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8"
        >
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                <DocumentTextIcon className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-900">{bilans.length}</div>
                <div className="text-gray-600">Bilans totaux</div>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-green-600 rounded-lg flex items-center justify-center">
                <CheckCircleIcon className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-900">
                  {bilans.filter(b => b.confidence >= 80).length}
                </div>
                <div className="text-gray-600">Diagnostics fiables</div>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-orange-600 rounded-lg flex items-center justify-center">
                <TrendingUpIcon className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-900">
                  {bilans.length > 0 ? Math.round(bilans.reduce((acc, b) => acc + b.confidence, 0) / bilans.length) : 0}%
                </div>
                <div className="text-gray-600">Confiance moyenne</div>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-purple-600 rounded-lg flex items-center justify-center">
                <ChartBarIcon className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-900">
                  {bilans.filter(b => {
                    const date = new Date(b.date);
                    const now = new Date();
                    const diffTime = Math.abs(now.getTime() - date.getTime());
                    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
                    return diffDays <= 30;
                  }).length}
                </div>
                <div className="text-gray-600">Ce mois-ci</div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Filtres et recherche */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-xl p-6 shadow-lg mb-8"
        >
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="relative">
              <MagnifyingGlassIcon className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
              <input
                type="text"
                placeholder="Rechercher..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
            </div>
            
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              title="Filtrer par statut"
              aria-label="Filtrer par statut"
            >
              <option value="all">Tous les statuts</option>
              <option value="completed">Terminés</option>
              <option value="pending">En attente</option>
              <option value="reviewed">Révisés</option>
            </select>
            
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              title="Trier par"
              aria-label="Trier par"
            >
              <option value="date">Trier par date</option>
              <option value="confidence">Trier par confiance</option>
              <option value="name">Trier par nom</option>
            </select>
            
            <button
              onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
              className="flex items-center justify-center space-x-2 px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <SortAscendingIcon className={`w-5 h-5 ${sortOrder === 'asc' ? 'text-orange-600' : 'text-gray-400'}`} />
              <span>{sortOrder === 'asc' ? 'Croissant' : 'Décroissant'}</span>
            </button>
          </div>
        </motion.div>

        {/* Liste des bilans */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-6"
        >
          {filteredAndSortedBilans.length === 0 ? (
            <div className="bg-white rounded-xl p-12 shadow-lg text-center">
              <DocumentTextIcon className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {searchTerm ? 'Aucun bilan trouvé' : 'Aucun bilan disponible'}
              </h3>
              <p className="text-gray-600 mb-6">
                {searchTerm 
                  ? 'Essayez avec d\'autres termes de recherche'
                  : 'Commencez par faire un diagnostic pour voir vos bilans ici'
                }
              </p>
              {!searchTerm && (
                <Link 
                  href="/diagnostic"
                  className="inline-flex items-center space-x-2 bg-gradient-to-r from-orange-500 to-blue-600 text-white px-6 py-3 rounded-lg hover:from-orange-600 hover:to-blue-700 transition-all duration-200"
                >
                  <PlusIcon className="w-5 h-5" />
                  <span>Faire un diagnostic</span>
                </Link>
              )}
            </div>
          ) : (
            filteredAndSortedBilans.map((bilan, index) => (
              <motion.div
                key={bilan.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-200"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-4 mb-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                        <DocumentTextIcon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">
                          {bilan.patientNom}
                        </h3>
                        <div className="flex items-center space-x-4 text-sm text-gray-600">
                          <span className="flex items-center space-x-1">
                            <CalendarIcon className="w-4 h-4" />
                            <span>{new Date(bilan.date).toLocaleDateString('fr-FR')}</span>
                          </span>
                          <span className="flex items-center space-x-1">
                            {getConfidenceIcon(bilan.confidence)}
                            <span className={getConfidenceColor(bilan.confidence)}>
                              {bilan.confidence}% de confiance
                            </span>
                          </span>
                          <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(bilan.status)}`}>
                            {bilan.status}
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div>
                        <h4 className="font-medium text-gray-900 mb-2">Pathologie suspectée:</h4>
                        <p className="text-gray-700">{bilan.pathology}</p>
                      </div>
                      
                      {bilan.totalPrice > 0 && (
                        <div>
                          <h4 className="font-medium text-gray-900 mb-2">Prix total:</h4>
                          <p className="text-green-600 font-semibold">
                            {bilan.totalPrice.toLocaleString()} FCFA
                          </p>
                        </div>
                      )}
                    </div>
                    
                    {bilan.symptoms && bilan.symptoms.length > 0 && (
                      <div className="mb-4">
                        <h4 className="font-medium text-gray-900 mb-2">Symptômes:</h4>
                        <div className="flex flex-wrap gap-2">
                          {bilan.symptoms.slice(0, 5).map((symptom, i) => (
                            <span 
                              key={i}
                              className="px-2 py-1 bg-orange-100 text-orange-800 text-xs rounded-full"
                            >
                              {symptom}
                            </span>
                          ))}
                          {bilan.symptoms.length > 5 && (
                            <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                              +{bilan.symptoms.length - 5} autres
                            </span>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                  
                  <div className="flex items-center space-x-2 ml-4">
                    <button
                      onClick={() => {
                        setSelectedBilan(bilan);
                        setShowBilanModal(true);
                      }}
                      className="p-2 text-gray-400 hover:text-blue-600 transition-colors"
                      title="Voir les détails"
                      aria-label="Voir les détails du bilan"
                    >
                      <EyeIcon className="w-5 h-5" />
                    </button>
                    
                    <button
                      onClick={() => exportBilan(bilan)}
                      className="p-2 text-gray-400 hover:text-green-600 transition-colors"
                      title="Exporter"
                    >
                      <DownloadIcon className="w-5 h-5" />
                    </button>
                    
                    <button
                      onClick={() => shareBilan(bilan)}
                      className="p-2 text-gray-400 hover:text-purple-600 transition-colors"
                      title="Partager"
                    >
                      <ShareIcon className="w-5 h-5" />
                    </button>
                    
                    <button
                      onClick={() => deleteBilan(bilan.id)}
                      className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                      title="Supprimer"
                    >
                      <TrashIcon className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </motion.div>
      </div>

      {/* Modal de détail du bilan */}
      {showBilanModal && selectedBilan && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
          >
            <div className="p-6 border-b">
              <div className="flex items-center justify-between">
                <h3 className="text-2xl font-semibold">Détails du Bilan</h3>
                <button
                  onClick={() => setShowBilanModal(false)}
                  className="p-2 hover:bg-gray-100 rounded-full"
                >
                  <XMarkIcon className="w-6 h-6" />
                </button>
              </div>
            </div>

            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-3">Informations Patient</h4>
                  <div className="space-y-2">
                    <p><strong>Nom:</strong> {selectedBilan.patientNom}</p>
                    <p><strong>Date:</strong> {new Date(selectedBilan.date).toLocaleDateString('fr-FR')}</p>
                    <p><strong>Statut:</strong> 
                      <span className={`ml-2 px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(selectedBilan.status)}`}>
                        {selectedBilan.status}
                      </span>
                    </p>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold mb-3">Diagnostic</h4>
                  <div className="space-y-2">
                    <p><strong>Pathologie:</strong> {selectedBilan.pathology}</p>
                    <p><strong>Confiance:</strong> 
                      <span className={`ml-2 ${getConfidenceColor(selectedBilan.confidence)}`}>
                        {selectedBilan.confidence}%
                      </span>
                    </p>
                    {selectedBilan.totalPrice > 0 && (
                      <p><strong>Prix total:</strong> 
                        <span className="ml-2 text-green-600 font-semibold">
                          {selectedBilan.totalPrice.toLocaleString()} FCFA
                        </span>
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {selectedBilan.symptoms && selectedBilan.symptoms.length > 0 && (
                <div className="mt-6">
                  <h4 className="font-semibold mb-3">Symptômes</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedBilan.symptoms.map((symptom, i) => (
                      <span 
                        key={i}
                        className="px-3 py-1 bg-orange-100 text-orange-800 text-sm rounded-full"
                      >
                        {symptom}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {selectedBilan.recommendations && selectedBilan.recommendations.length > 0 && (
                <div className="mt-6">
                  <h4 className="font-semibold mb-3">Recommandations</h4>
                  <ul className="space-y-2">
                    {selectedBilan.recommendations.map((rec, i) => (
                      <li key={i} className="flex items-start space-x-2">
                        <CheckCircleIcon className="w-5 h-5 text-green-500 mt-0.5" />
                        <span>{rec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {selectedBilan.products && selectedBilan.products.length > 0 && (
                <div className="mt-6">
                  <h4 className="font-semibold mb-3">Produits Recommandés</h4>
                  <ul className="space-y-2">
                    {selectedBilan.products.map((product, i) => (
                      <li key={i} className="flex items-start space-x-2">
                        <HeartIcon className="w-5 h-5 text-blue-500 mt-0.5" />
                        <span>{product}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="p-6 border-t bg-gray-50">
              <div className="flex justify-end space-x-3">
                <button
                  onClick={() => exportBilan(selectedBilan)}
                  className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors flex items-center space-x-2"
                >
                  <DownloadIcon className="w-4 h-4" />
                  <span>Exporter</span>
                </button>
                <button
                  onClick={() => shareBilan(selectedBilan)}
                  className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors flex items-center space-x-2"
                >
                  <ShareIcon className="w-4 h-4" />
                  <span>Partager</span>
                </button>
                <button
                  onClick={() => setShowBilanModal(false)}
                  className="px-4 py-2 bg-gradient-to-r from-orange-500 to-blue-600 text-white rounded-lg hover:from-orange-600 hover:to-blue-700 transition-all duration-200"
                >
                  Fermer
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}