"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import AppShell from '@/components/AppShell';
import DashboardGrid from '@/components/DashboardGrid';


export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [currentMessage, setCurrentMessage] = useState(0);

  useEffect(() => {
    checkAuth();
  }, []);

  // Carousel automatique des messages
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentMessage((prev) => (prev + 1) % 5);
    }, 4000);

    return () => clearInterval(interval);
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
  // compact banner messages

  const messages = [
    "Bienvenue sur AFRIQUADIS ! 🎉",
    "Votre santé, notre priorité 💚",
    "Diagnostic IA en 5 minutes ⚡",
    "Produits naturels certifiés 🌿",
    "Support 24/7 disponible 🕐"
  ];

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
    <AppShell>
      <div className="flex items-center justify-between mb-4">
              <div>
          <h2 className="text-lg font-semibold">Bonjour {user?.name ? user.name.split(' ')[0] : ''}</h2>
          <p className="text-xs text-neutral-600 dark:text-neutral-400">{messages[currentMessage]}</p>
        </div>
        <img src="/logo/afriquadis-logo.jpeg" alt="AFRIQUADIS" className="h-8 w-auto rounded" />
      </div>
      <DashboardGrid />
    </AppShell>
  );
}
