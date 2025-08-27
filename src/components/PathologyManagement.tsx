'use client';

import { useState, useEffect } from 'react';
import { 
  PlusIcon, 
  PencilIcon, 
  TrashIcon, 
  MagnifyingGlassIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon,
  XMarkIcon
} from '@heroicons/react/24/outline';

interface Pathology {
  id: string;
  nom: string;
  description: string;
  symptomes: string[];
  traitement: string;
  gravite: string;
  categorie: string;
  dateCreation?: string;
  dateModification?: string;
}

interface PathologyFormData {
  nom: string;
  description: string;
  symptomes: string[];
  traitement: string;
  gravite: string;
  categorie: string;
}

export default function PathologyManagement() {
  const [pathologies, setPathologies] = useState<Pathology[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingPathology, setEditingPathology] = useState<Pathology | null>(null);
  const [formData, setFormData] = useState<PathologyFormData>({
    nom: '',
    description: '',
    symptomes: [''],
    traitement: '',
    gravite: 'modérée',
    categorie: 'générale'
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Charger les pathologies
  useEffect(() => {
    loadPathologies();
  }, []);

  const loadPathologies = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('auth-token');
      const headers: Record<string, string> = {
        'Content-Type': 'application/json'
      };
      
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }
      
      const response = await fetch('/api/admin/pathologies', {
        credentials: 'include',
        headers
      });
      const data = await response.json();
      
      if (data.success) {
        setPathologies(data.pathologies || []);
      } else {
        setError('Erreur lors du chargement des pathologies');
      }
    } catch (error) {
      console.error('Erreur:', error);
      setError('Erreur lors du chargement des pathologies');
    } finally {
      setLoading(false);
    }
  };

  // Filtrer les pathologies
  const filteredPathologies = pathologies.filter(pathology =>
    pathology.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
    pathology.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    pathology.categorie.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Gestion du formulaire
  const handleInputChange = (field: keyof PathologyFormData, value: string | string[]) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSymptomChange = (index: number, value: string) => {
    const newSymptomes = [...formData.symptomes];
    newSymptomes[index] = value;
    setFormData(prev => ({
      ...prev,
      symptomes: newSymptomes
    }));
  };

  const addSymptom = () => {
    setFormData(prev => ({
      ...prev,
      symptomes: [...prev.symptomes, '']
    }));
  };

  const removeSymptom = (index: number) => {
    if (formData.symptomes.length > 1) {
      const newSymptomes = formData.symptomes.filter((_, i) => i !== index);
      setFormData(prev => ({
        ...prev,
        symptomes: newSymptomes
      }));
    }
  };

  // Ajouter une pathologie
  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.nom || !formData.description || formData.symptomes.some(s => !s.trim())) {
      setError('Veuillez remplir tous les champs obligatoires');
      return;
    }

    try {
      const token = localStorage.getItem('auth-token');
      const headers: Record<string, string> = {
        'Content-Type': 'application/json'
      };
      
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }
      
      const response = await fetch('/api/admin/pathologies', {
        method: 'POST',
        credentials: 'include',
        headers,
        body: JSON.stringify({
          ...formData,
          symptomes: formData.symptomes.filter(s => s.trim())
        }),
      });

      const data = await response.json();

      if (data.success) {
        setSuccess('Pathologie ajoutée avec succès');
        setShowAddModal(false);
        resetForm();
        loadPathologies();
      } else {
        setError(data.error || 'Erreur lors de l\'ajout');
      }
    } catch (error) {
      console.error('Erreur:', error);
      setError('Erreur lors de l\'ajout de la pathologie');
    }
  };

  // Modifier une pathologie
  const handleEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!editingPathology || !formData.nom || !formData.description) {
      setError('Veuillez remplir tous les champs obligatoires');
      return;
    }

    try {
      const token = localStorage.getItem('auth-token');
      const headers: Record<string, string> = {
        'Content-Type': 'application/json'
      };
      
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }
      
      const response = await fetch('/api/admin/pathologies', {
        method: 'PUT',
        credentials: 'include',
        headers,
        body: JSON.stringify({
          id: editingPathology.id,
          ...formData,
          symptomes: formData.symptomes.filter(s => s.trim())
        }),
      });

      const data = await response.json();

      if (data.success) {
        setSuccess('Pathologie modifiée avec succès');
        setShowEditModal(false);
        setEditingPathology(null);
        resetForm();
        loadPathologies();
      } else {
        setError(data.error || 'Erreur lors de la modification');
      }
    } catch (error) {
      console.error('Erreur:', error);
      setError('Erreur lors de la modification de la pathologie');
    }
  };

  // Supprimer une pathologie
  const handleDelete = async (id: string) => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer cette pathologie ?')) {
      return;
    }

    try {
      const token = localStorage.getItem('auth-token');
      const headers: Record<string, string> = {
        'Content-Type': 'application/json'
      };
      
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }
      
      const response = await fetch(`/api/admin/pathologies?id=${id}`, {
        method: 'DELETE',
        credentials: 'include',
        headers,
      });

      const data = await response.json();

      if (data.success) {
        setSuccess('Pathologie supprimée avec succès');
        loadPathologies();
      } else {
        setError(data.error || 'Erreur lors de la suppression');
      }
    } catch (error) {
      console.error('Erreur:', error);
      setError('Erreur lors de la suppression de la pathologie');
    }
  };

  // Ouvrir le modal d'édition
  const openEditModal = (pathology: Pathology) => {
    setEditingPathology(pathology);
    setFormData({
      nom: pathology.nom,
      description: pathology.description,
      symptomes: pathology.symptomes.length > 0 ? pathology.symptomes : [''],
      traitement: pathology.traitement,
      gravite: pathology.gravite,
      categorie: pathology.categorie
    });
    setShowEditModal(true);
  };

  // Réinitialiser le formulaire
  const resetForm = () => {
    setFormData({
      nom: '',
      description: '',
      symptomes: [''],
      traitement: '',
      gravite: 'modérée',
      categorie: 'générale'
    });
    setError('');
  };

  // Fermer les modals
  const closeModals = () => {
    setShowAddModal(false);
    setShowEditModal(false);
    setEditingPathology(null);
    resetForm();
  };

  // Nettoyer les messages
  useEffect(() => {
    if (error || success) {
      const timer = setTimeout(() => {
        setError('');
        setSuccess('');
      }, 5000);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [error, success]);

  if (loading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="w-8 h-8 border-4 border-orange-500 border-t-transparent rounded-full animate-spin"></div>
        <span className="ml-2 text-gray-600">Chargement des pathologies...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-blue-600">
            Gestion des Pathologies
          </h2>
          <p className="text-gray-600 mt-1">
            Gérez la base de données des pathologies pour le diagnostic IA
          </p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-orange-500 to-blue-500 text-white rounded-xl hover:from-orange-600 hover:to-blue-600 transition-all duration-200 shadow-lg hover:shadow-xl"
        >
          <PlusIcon className="w-5 h-5 mr-2" />
          Ajouter une Pathologie
        </button>
      </div>

      {/* Messages */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-center">
          <ExclamationTriangleIcon className="w-5 h-5 text-red-500 mr-2" />
          <p className="text-red-600">{error}</p>
        </div>
      )}

      {success && (
        <div className="bg-green-50 border border-green-200 rounded-xl p-4 flex items-center">
          <CheckCircleIcon className="w-5 h-5 text-green-500 mr-2" />
          <p className="text-green-600">{success}</p>
        </div>
      )}

      {/* Recherche */}
      <div className="relative">
        <MagnifyingGlassIcon className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="Rechercher une pathologie..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
        />
      </div>

      {/* Statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
          <div className="flex items-center">
            <div className="p-3 bg-orange-100 rounded-xl">
              <ExclamationTriangleIcon className="w-6 h-6 text-orange-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Pathologies</p>
              <p className="text-2xl font-bold text-gray-900">{pathologies.length}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
          <div className="flex items-center">
            <div className="p-3 bg-blue-100 rounded-xl">
              <CheckCircleIcon className="w-6 h-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Résultats de Recherche</p>
              <p className="text-2xl font-bold text-gray-900">{filteredPathologies.length}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
          <div className="flex items-center">
            <div className="p-3 bg-green-100 rounded-xl">
              <PlusIcon className="w-6 h-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Catégories</p>
              <p className="text-2xl font-bold text-gray-900">
                {new Set(pathologies.map(p => p.categorie)).size}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Liste des pathologies */}
      <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Pathologie
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Catégorie
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Gravité
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Symptômes
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredPathologies.map((pathology) => (
                <tr key={pathology.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-gray-900">{pathology.nom}</div>
                      <div className="text-sm text-gray-500 truncate max-w-xs">
                        {pathology.description}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                      {pathology.categorie}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      pathology.gravite === 'faible' ? 'bg-green-100 text-green-800' :
                      pathology.gravite === 'modérée' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {pathology.gravite}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-900">
                      {pathology.symptomes.slice(0, 2).join(', ')}
                      {pathology.symptomes.length > 2 && (
                        <span className="text-gray-500"> +{pathology.symptomes.length - 2} autres</span>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      <button
                        onClick={() => openEditModal(pathology)}
                        className="text-orange-600 hover:text-orange-900 transition-colors"
                        title="Modifier cette pathologie"
                        aria-label="Modifier cette pathologie"
                      >
                        <PencilIcon className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(pathology.id)}
                        className="text-red-600 hover:text-red-900 transition-colors"
                        title="Supprimer cette pathologie"
                        aria-label="Supprimer cette pathologie"
                      >
                        <TrashIcon className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredPathologies.length === 0 && (
          <div className="text-center py-12">
            <ExclamationTriangleIcon className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">Aucune pathologie trouvée</h3>
            <p className="text-gray-500">
              {searchTerm ? 'Essayez de modifier votre recherche' : 'Commencez par ajouter une pathologie'}
            </p>
          </div>
        )}
      </div>

      {/* Modal d'ajout */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-gray-900">Ajouter une Pathologie</h3>
                <button
                  onClick={closeModals}
                  className="text-gray-400 hover:text-gray-600"
                  title="Fermer"
                  aria-label="Fermer la fenêtre"
                >
                  <XMarkIcon className="w-6 h-6" />
                </button>
              </div>

              <form onSubmit={handleAdd} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nom de la pathologie *
                  </label>
                  <input
                    type="text"
                    value={formData.nom}
                    onChange={(e) => handleInputChange('nom', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                    placeholder="Entrez le nom de la pathologie"
                    aria-label="Nom de la pathologie"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description *
                  </label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => handleInputChange('description', e.target.value)}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                    placeholder="Décrivez la pathologie"
                    aria-label="Description de la pathologie"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Symptômes *
                  </label>
                  {formData.symptomes.map((symptome, index) => (
                    <div key={index} className="flex items-center mb-2">
                      <input
                        type="text"
                        value={symptome}
                        onChange={(e) => handleSymptomChange(index, e.target.value)}
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                        placeholder={`Symptôme ${index + 1}`}
                        required
                      />
                      {formData.symptomes.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeSymptom(index)}
                          className="ml-2 text-red-600 hover:text-red-800"
                          title="Supprimer ce symptôme"
                          aria-label="Supprimer ce symptôme"
                        >
                          <XMarkIcon className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={addSymptom}
                    className="text-orange-600 hover:text-orange-800 text-sm font-medium"
                  >
                    + Ajouter un symptôme
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Gravité
                    </label>
                    <select
                      value={formData.gravite}
                      onChange={(e) => handleInputChange('gravite', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                      aria-label="Sélectionner la gravité"
                    >
                      <option value="faible">Faible</option>
                      <option value="modérée">Modérée</option>
                      <option value="élevée">Élevée</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Catégorie
                    </label>
                    <input
                      type="text"
                      value={formData.categorie}
                      onChange={(e) => handleInputChange('categorie', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                      placeholder="Ex: cardiovasculaire, respiratoire, etc."
                      aria-label="Catégorie de la pathologie"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Traitement
                  </label>
                  <textarea
                    value={formData.traitement}
                    onChange={(e) => handleInputChange('traitement', e.target.value)}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                    placeholder="Décrivez le traitement recommandé..."
                    aria-label="Traitement recommandé"
                  />
                </div>

                <div className="flex justify-end space-x-3 pt-4">
                  <button
                    type="button"
                    onClick={closeModals}
                    className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                  >
                    Annuler
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-gradient-to-r from-orange-500 to-blue-500 text-white rounded-lg hover:from-orange-600 hover:to-blue-600 transition-all duration-200"
                  >
                    Ajouter
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Modal d'édition */}
      {showEditModal && editingPathology && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-gray-900">Modifier la Pathologie</h3>
                <button
                  onClick={closeModals}
                  className="text-gray-400 hover:text-gray-600"
                  title="Fermer"
                  aria-label="Fermer la fenêtre"
                >
                  <XMarkIcon className="w-6 h-6" />
                </button>
              </div>

              <form onSubmit={handleEdit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nom de la pathologie *
                  </label>
                  <input
                    type="text"
                    value={formData.nom}
                    onChange={(e) => handleInputChange('nom', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                    placeholder="Entrez le nom de la pathologie"
                    aria-label="Nom de la pathologie"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description *
                  </label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => handleInputChange('description', e.target.value)}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                    placeholder="Décrivez la pathologie"
                    aria-label="Description de la pathologie"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Symptômes *
                  </label>
                  {formData.symptomes.map((symptome, index) => (
                    <div key={index} className="flex items-center mb-2">
                      <input
                        type="text"
                        value={symptome}
                        onChange={(e) => handleSymptomChange(index, e.target.value)}
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                        placeholder={`Symptôme ${index + 1}`}
                        required
                      />
                      {formData.symptomes.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeSymptom(index)}
                          className="ml-2 text-red-600 hover:text-red-800"
                          title="Supprimer ce symptôme"
                          aria-label="Supprimer ce symptôme"
                        >
                          <XMarkIcon className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={addSymptom}
                    className="text-orange-600 hover:text-orange-800 text-sm font-medium"
                  >
                    + Ajouter un symptôme
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Gravité
                    </label>
                    <select
                      value={formData.gravite}
                      onChange={(e) => handleInputChange('gravite', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                      aria-label="Sélectionner la gravité"
                    >
                      <option value="faible">Faible</option>
                      <option value="modérée">Modérée</option>
                      <option value="élevée">Élevée</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Catégorie
                    </label>
                    <input
                      type="text"
                      value={formData.categorie}
                      onChange={(e) => handleInputChange('categorie', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                      placeholder="Ex: cardiovasculaire, respiratoire, etc."
                      aria-label="Catégorie de la pathologie"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Traitement
                  </label>
                  <textarea
                    value={formData.traitement}
                    onChange={(e) => handleInputChange('traitement', e.target.value)}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                    placeholder="Décrivez le traitement recommandé..."
                    aria-label="Traitement recommandé"
                  />
                </div>

                <div className="flex justify-end space-x-3 pt-4">
                  <button
                    type="button"
                    onClick={closeModals}
                    className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                  >
                    Annuler
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-gradient-to-r from-orange-500 to-blue-500 text-white rounded-lg hover:from-orange-600 hover:to-blue-600 transition-all duration-200"
                  >
                    Modifier
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
