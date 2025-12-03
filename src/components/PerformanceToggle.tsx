import React, { useState } from 'react';
import { ChartBarIcon } from '@heroicons/react/24/outline';
import PerformanceDashboard from './PerformanceDashboard';

export default function PerformanceToggle() {
  const [isDashboardOpen, setIsDashboardOpen] = useState(false);

  // Afficher seulement en développement ou si une variable d'environnement est définie
  if (process.env.NODE_ENV !== 'development' && !process.env.NEXT_PUBLIC_SHOW_PERFORMANCE) {
    return null;
  }

  return (
    <>
      <button
        onClick={() => setIsDashboardOpen(true)}
        className="fixed bottom-4 right-4 bg-blue-500 hover:bg-blue-600 text-white p-3 rounded-full shadow-lg transition-all duration-200 z-40 group"
        title="Dashboard des Performances"
      >
        <ChartBarIcon className="w-6 h-6 group-hover:scale-110 transition-transform duration-200" />
      </button>

      <PerformanceDashboard 
        isOpen={isDashboardOpen} 
        onClose={() => setIsDashboardOpen(false)} 
      />
    </>
  );
}
