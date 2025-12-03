import React from 'react';
import MainDashboard from '@/components/Dashboard/MainDashboard';
import SymptomSearch from '@/components/AI/SymptomSearch';
import HealthTracker from '@/components/Health/HealthTracker';
import MedicalAssistant from '@/components/Chat/MedicalAssistant';
import SOSButton from '@/components/SOS/SOSButton';

export default function AfriquadisPage() {
  return (
    <main className="container mx-auto p-6">
      <MainDashboard />
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 space-y-4">
          <SymptomSearch />
          <HealthTracker />
        </div>
        <div className="lg:col-span-2">
          <MedicalAssistant />
        </div>
      </div>
      <SOSButton />
    </main>
  );
}
