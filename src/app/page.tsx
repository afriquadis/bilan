'use client';

import React from 'react';
import AppShell from '@/components/AppShell';
import DashboardGrid from '@/components/DashboardGrid';

export default function HomePage() {
  return (
    <AppShell>
      <div className="max-w-3xl mx-auto mb-4 text-center">
        <h1 className="text-xl font-semibold">Bienvenue sur AFRIQUADIS</h1>
        <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-1">
          Votre santé, notre priorité — accédez rapidement à toutes les fonctionnalités.
        </p>
        </div>
      <DashboardGrid />
    </AppShell>
  );
}
