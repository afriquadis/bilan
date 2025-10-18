'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { 
  UserGroupIcon,
  ChartBarIcon,
  CogIcon,
  DocumentTextIcon,
  ShoppingCartIcon,
  BellIcon,
  ArrowRightOnRectangleIcon,
  EyeIcon,
  PencilIcon,
  TrashIcon,
  PlusIcon,
  ExclamationTriangleIcon,
  CubeIcon
} from '@heroicons/react/24/outline';

import PathologyManagement from '@/components/PathologyManagement';
import ProductManagement from '@/components/ProductManagement';

interface User {
  id: string;
  name: string | null;
  email: string;
  phone: string | null;
  createdAt: string;
  lastLogin: string;
}

interface Stats {
  totalUsers: number;
  newUsersToday: number;
  totalDiagnostics: number;
  totalOrders: number;
}

export default function AdminPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [stats, setStats] = useState<Stats>({
    totalUsers: 0,
    newUsersToday: 0,
    totalDiagnostics: 0,
    totalOrders: 0
  });
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('dashboard');

  useEffect(() => {
    checkAuth();
    loadStats();
    loadUsers();
  }, []);

  const checkAuth = async () => {
    try {
      const response = await fetch('/api/auth/me');
      const data = await response.json();
      
      if (!response.ok || !data.user || !data.user.isAdmin) {
        setLoading(false);
        router.push('/');
        return;
      }
      
      setUser(data.user);
    } catch (error) {
      console.error('Erreur de vérification auth:', error);
      setLoading(false);
      router.push('/');
    }
  };

  const loadStats = async () => {
    try {
      const response = await fetch('/api/admin/stats');
      const data = await response.json();
      
      if (response.ok) {
        setStats(data.stats);
      }
    } catch (error) {
      console.error('Erreur lors du chargement des stats:', error);
    }
  };

  const loadUsers = async () => {
    try {
      const response = await fetch('/api/admin/users');
      const data = await response.json();
      
      if (response.ok) {
        setUsers(data.users);
      }
    } catch (error) {
      console.error('Erreur lors du chargement des utilisateurs:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      router.push('/');
    } catch (error) {
      console.error('Erreur lors de la déconnexion:', error);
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
                <h1 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-blue-600">
                  AFRIQUADIS
                </h1>
                <p className="text-sm text-gray-600">Panneau d'administration</p>
              </div>
            </div>
            
            {/* Utilisateur et déconnexion */}
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">Connecté en tant que {user.name}</span>
              <button
                onClick={handleLogout}
                className="flex items-center space-x-2 text-red-600 hover:text-red-700 transition-colors"
              >
                <ArrowRightOnRectangleIcon className="w-5 h-5" />
                <span>Déconnexion</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Navigation */}
        <div className="mb-8">
          <nav className="flex space-x-8">
            {[
              { id: 'dashboard', name: 'Tableau de bord', icon: ChartBarIcon },
              { id: 'users', name: 'Utilisateurs', icon: UserGroupIcon },
              { id: 'pathologies', name: 'Pathologies', icon: ExclamationTriangleIcon },
              { id: 'products', name: 'Produits', icon: CubeIcon },
              { id: 'diagnostics', name: 'Diagnostics', icon: DocumentTextIcon },
              { id: 'orders', name: 'Commandes', icon: ShoppingCartIcon },
              { id: 'settings', name: 'Paramètres', icon: CogIcon }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-xl transition-all duration-200 ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-orange-500 to-blue-500 text-white shadow-lg'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-white/50'
                }`}
              >
                <tab.icon className="w-5 h-5" />
                <span>{tab.name}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* Contenu */}
        {activeTab === 'dashboard' && (
          <div className="space-y-8">
            <h2 className="text-3xl font-bold text-gray-900">Tableau de bord</h2>
            
            {/* Statistiques */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white/80 backdrop-blur-xl rounded-2xl p-6 shadow-lg border border-white/60">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Utilisateurs totaux</p>
                    <p className="text-3xl font-bold text-gray-900">{stats.totalUsers}</p>
                  </div>
                  <UserGroupIcon className="w-12 h-12 text-orange-500" />
                </div>
              </div>
              
              <div className="bg-white/80 backdrop-blur-xl rounded-2xl p-6 shadow-lg border border-white/60">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Nouveaux aujourd'hui</p>
                    <p className="text-3xl font-bold text-gray-900">{stats.newUsersToday}</p>
                  </div>
                  <BellIcon className="w-12 h-12 text-blue-500" />
                </div>
              </div>
              
              <div className="bg-white/80 backdrop-blur-xl rounded-2xl p-6 shadow-lg border border-white/60">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Diagnostics</p>
                    <p className="text-3xl font-bold text-gray-900">{stats.totalDiagnostics}</p>
                  </div>
                  <DocumentTextIcon className="w-12 h-12 text-orange-500" />
                </div>
            </div>
              
              <div className="bg-white/80 backdrop-blur-xl rounded-2xl p-6 shadow-lg border border-white/60">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Commandes</p>
                    <p className="text-3xl font-bold text-gray-900">{stats.totalOrders}</p>
                  </div>
                  <ShoppingCartIcon className="w-12 h-12 text-blue-500" />
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'users' && (
          <div className="space-y-8">
            <div className="flex justify-between items-center">
              <h2 className="text-3xl font-bold text-gray-900">Gestion des utilisateurs</h2>
              <button className="flex items-center space-x-2 bg-gradient-to-r from-orange-500 to-blue-500 text-white px-4 py-2 rounded-xl hover:shadow-lg transition-all duration-200">
                <PlusIcon className="w-5 h-5" />
                <span>Nouvel utilisateur</span>
              </button>
            </div>
            
            {/* Liste des utilisateurs */}
            <div className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-lg border border-white/60 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Utilisateur</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Téléphone</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Inscription</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Dernière connexion</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {users.map((user) => (
                      <tr key={user.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-gray-900">{user.name || 'N/A'}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">{user.email}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">{user.phone || 'N/A'}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">{new Date(user.createdAt).toLocaleDateString('fr-FR')}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">{new Date(user.lastLogin).toLocaleDateString('fr-FR')}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <div className="flex space-x-2">
                            <button aria-label="Voir l'utilisateur" title="Voir l'utilisateur" className="text-orange-600 hover:text-orange-900">
                              <EyeIcon className="w-4 h-4" />
                            </button>
                            <button aria-label="Modifier l'utilisateur" title="Modifier l'utilisateur" className="text-blue-600 hover:text-blue-900">
                              <PencilIcon className="w-4 h-4" />
                            </button>
                            <button aria-label="Supprimer l'utilisateur" title="Supprimer l'utilisateur" className="text-red-600 hover:text-red-900">
                              <TrashIcon className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'pathologies' && (
          <div className="space-y-8">
            <PathologyManagement />
          </div>
        )}

        {activeTab === 'products' && (
          <div className="space-y-8">
            <ProductManagement />
          </div>
        )}

        {activeTab === 'diagnostics' && (
          <div className="space-y-8">
            <h2 className="text-3xl font-bold text-gray-900">Gestion des diagnostics</h2>
            <div className="bg-white/80 backdrop-blur-xl rounded-2xl p-8 shadow-lg border border-white/60 text-center">
              <DocumentTextIcon className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">Section des diagnostics en cours de développement</p>
            </div>
          </div>
        )}

        {activeTab === 'orders' && (
          <div className="space-y-8">
            <h2 className="text-3xl font-bold text-gray-900">Gestion des commandes</h2>
            <div className="bg-white/80 backdrop-blur-xl rounded-2xl p-8 shadow-lg border border-white/60 text-center">
              <ShoppingCartIcon className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">Section des commandes en cours de développement</p>
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="space-y-8">
            <h2 className="text-3xl font-bold text-gray-900">Paramètres système</h2>
            <div className="bg-white/80 backdrop-blur-xl rounded-2xl p-8 shadow-lg border border-white/60 text-center">
              <CogIcon className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">Section des paramètres en cours de développement</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}