'use client';

import { useState, useEffect, createContext, useContext, ReactNode } from 'react';
import { useRouter } from 'next/navigation';

interface User {
  id: string;
  email: string;
  name: string;
  phone?: string;
  role: 'PATIENT' | 'ADMIN' | 'DOCTOR' | 'COUNSELOR';
  isActive: boolean;
  lastLogin: string;
  prefLang: string;
  prefNotif: boolean;
  prefTheme: string;
  createdAt: string;
  profileImage?: string;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  loading: boolean;
  isDemoMode: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  register: (email: string, password: string, name: string, phone?: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  updateUser: (userData: Partial<User>) => void;
  switchToDemoMode: () => void;
  switchToRealMode: () => void;
  toggleDemoMode: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [isDemoMode, setIsDemoMode] = useState(true);
  const router = useRouter();

  // Vérifier l'authentification et le mode au chargement
  useEffect(() => {
    checkAuthAndMode();
  }, []);

  const checkAuthAndMode = async () => {
    try {
      // Vérifier que nous sommes côté client
      if (typeof window === 'undefined') {
        setLoading(false);
        return;
      }

      // Vérifier le mode
      const savedMode = localStorage.getItem('afriquadis_mode') as 'demo' | 'real' | null;
      setIsDemoMode(savedMode !== 'real');

      // Si en mode démo, ne pas vérifier l'authentification
      if (savedMode === 'demo') {
        setLoading(false);
        return;
      }

      // Mode réel : vérifier l'authentification
      const storedToken = localStorage.getItem('auth-token');
      if (!storedToken) {
        setLoading(false);
        return;
      }

      setToken(storedToken);

      const response = await fetch('/api/auth/me', {
        headers: {
          'Authorization': `Bearer ${storedToken}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        setUser(data.user);
      } else {
        // Token invalide, nettoyer le stockage
        localStorage.removeItem('auth-token');
        localStorage.removeItem('user');
        setToken(null);
        setUser(null);
      }
    } catch (error) {
      console.error('Erreur lors de la vérification de l\'authentification:', error);
      if (typeof window !== 'undefined') {
        localStorage.removeItem('auth-token');
        localStorage.removeItem('user');
      }
      setToken(null);
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  const login = async (email: string, password: string) => {
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setUser(data.user);
        setToken(data.token);
        setIsDemoMode(false);
        localStorage.setItem('auth-token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        localStorage.setItem('afriquadis_mode', 'real');
        return { success: true };
      } else {
        return { success: false, error: data.error || 'Erreur de connexion' };
      }
    } catch (error) {
      console.error('Erreur lors de la connexion:', error);
      return { success: false, error: 'Erreur de connexion' };
    }
  };

  const register = async (email: string, password: string, name: string, phone?: string) => {
    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password, name, phone }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setUser(data.user);
        setToken(data.token);
        setIsDemoMode(false);
        localStorage.setItem('auth-token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        localStorage.setItem('afriquadis_mode', 'real');
        return { success: true };
      } else {
        return { success: false, error: data.error || 'Erreur d\'inscription' };
      }
    } catch (error) {
      console.error('Erreur lors de l\'inscription:', error);
      return { success: false, error: 'Erreur d\'inscription' };
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    setIsDemoMode(true);
    localStorage.removeItem('auth-token');
    localStorage.removeItem('user');
    localStorage.setItem('afriquadis_mode', 'demo');
    router.push('/');
  };

  const updateUser = (userData: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...userData };
      setUser(updatedUser);
      localStorage.setItem('user', JSON.stringify(updatedUser));
    }
  };

  const switchToDemoMode = () => {
    setUser(null);
    setToken(null);
    setIsDemoMode(true);
    localStorage.removeItem('auth-token');
    localStorage.removeItem('user');
    localStorage.setItem('afriquadis_mode', 'demo');
  };

  const switchToRealMode = () => {
    setIsDemoMode(false);
    localStorage.setItem('afriquadis_mode', 'real');
    // Rediriger vers la page de connexion si pas d'utilisateur
    if (!user) {
      router.push('/login');
    }
  };

  const toggleDemoMode = () => {
    if (isDemoMode) {
      switchToRealMode();
    } else {
      switchToDemoMode();
    }
  };

  const value = {
    user,
    token,
    loading,
    isDemoMode,
    login,
    register,
    logout,
    updateUser,
    switchToDemoMode,
    switchToRealMode,
    toggleDemoMode,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth doit être utilisé dans un AuthProvider');
  }
  return context;
}

// Hook pour protéger les routes (mode réel uniquement)
export function useRequireAuth() {
  const { user, loading, isDemoMode } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !isDemoMode && !user) {
      router.push('/login');
    }
  }, [user, loading, isDemoMode, router]);

  return { user, loading };
}

// Hook pour vérifier les permissions admin
export function useRequireAdmin() {
  const { user, loading, isDemoMode } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && (!isDemoMode && (!user || user.role !== 'ADMIN'))) {
      router.push('/');
    }
  }, [user, loading, isDemoMode, router]);

  return { user, loading };
}

// Hook pour vérifier si une fonctionnalité est accessible
export function useFeatureAccess() {
  const { user, isDemoMode } = useAuth();

  const canAccess = (feature: string) => {
    // En mode démo, toutes les fonctionnalités sont accessibles
    if (isDemoMode) return true;

    // En mode réel, vérifier l'authentification
    if (!user) return false;

    // Vérifications spécifiques par fonctionnalité
    switch (feature) {
      case 'diagnostic':
        return true; // Accessible à tous les utilisateurs authentifiés
      case 'admin':
        return user.role === 'ADMIN';
      case 'consultation':
        return user.role === 'PATIENT' || user.role === 'ADMIN';
      case 'products':
        return true; // Accessible à tous
      default:
        return true;
    }
  };

  const getAccessMessage = (feature: string) => {
    if (isDemoMode) return 'Mode démonstration - Fonctionnalité accessible';
    if (!user) return 'Connexion requise pour accéder à cette fonctionnalité';
    
    switch (feature) {
      case 'admin':
        return 'Accès administrateur requis';
      case 'consultation':
        return 'Compte patient requis pour les consultations';
      default:
        return 'Fonctionnalité accessible';
    }
  };

  return { canAccess, getAccessMessage, isDemoMode, user };
}