'use client';

import React from 'react';

export default function TestResponsive() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-orange-50 p-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">
          Test de Compatibilité Multi-Appareils
        </h1>
        
        {/* Test de la barre de recherche */}
        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-4">Barre de recherche</h2>
          <div className="homepage-search">
            <input
              type="text"
              placeholder="Test de la barre de recherche responsive..."
              className="w-full"
            />
            <button>Rechercher</button>
          </div>
        </section>

        {/* Test des statistiques */}
        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-4">Statistiques</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mobile-stats">
            <div className="bg-white p-4 rounded-xl shadow-sm">
              <div className="text-2xl font-bold text-blue-600">1,247</div>
              <div className="text-sm text-gray-600">Diagnostics</div>
            </div>
            <div className="bg-white p-4 rounded-xl shadow-sm">
              <div className="text-2xl font-bold text-blue-600">89</div>
              <div className="text-sm text-gray-600">Consultations</div>
            </div>
            <div className="bg-white p-4 rounded-xl shadow-sm">
              <div className="text-2xl font-bold text-blue-600">2,156</div>
              <div className="text-sm text-gray-600">Utilisateurs</div>
            </div>
            <div className="bg-white p-4 rounded-xl shadow-sm">
              <div className="text-2xl font-bold text-blue-600">98.5%</div>
              <div className="text-sm text-gray-600">Satisfaction</div>
            </div>
          </div>
        </section>

        {/* Test des catégories */}
        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-4">Catégories</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mobile-categories">
            {['🤒', '🍃', '🧠', '❤️', '🫁', '🌿'].map((icon, index) => (
              <div key={index} className="bg-white p-4 rounded-xl shadow-sm text-center">
                <div className="text-3xl mb-2">{icon}</div>
                <div className="text-sm font-semibold">Catégorie {index + 1}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Test des actions rapides */}
        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-4">Actions rapides</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mobile-actions">
            <div className="bg-blue-600 text-white p-6 rounded-xl text-center">
              <div className="text-2xl mb-2">🔬</div>
              <div className="font-semibold">Diagnostic</div>
            </div>
            <div className="bg-green-600 text-white p-6 rounded-xl text-center">
              <div className="text-2xl mb-2">👥</div>
              <div className="font-semibold">Consultation</div>
            </div>
            <div className="bg-orange-600 text-white p-6 rounded-xl text-center">
              <div className="text-2xl mb-2">💊</div>
              <div className="font-semibold">Pharmacie</div>
            </div>
            <div className="bg-purple-600 text-white p-6 rounded-xl text-center">
              <div className="text-2xl mb-2">📊</div>
              <div className="font-semibold">Dashboard</div>
            </div>
          </div>
        </section>

        {/* Informations sur l'appareil */}
        <section className="bg-white rounded-xl p-6 shadow-sm">
          <h2 className="text-xl font-semibold mb-4">Informations sur l'appareil</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <strong>Largeur d'écran:</strong> <span id="screen-width">-</span>px
            </div>
            <div>
              <strong>Hauteur d'écran:</strong> <span id="screen-height">-</span>px
            </div>
            <div>
              <strong>Type d'appareil:</strong> <span id="device-type">-</span>
            </div>
            <div>
              <strong>Orientation:</strong> <span id="orientation">-</span>
            </div>
          </div>
        </section>
      </div>

      <script dangerouslySetInnerHTML={{
        __html: `
          function updateDeviceInfo() {
            const width = window.innerWidth;
            const height = window.innerHeight;
            const orientation = width > height ? 'Paysage' : 'Portrait';
            
            let deviceType = 'Desktop';
            if (width < 640) deviceType = 'Mobile';
            else if (width < 1024) deviceType = 'Tablette';
            
            document.getElementById('screen-width').textContent = width;
            document.getElementById('screen-height').textContent = height;
            document.getElementById('device-type').textContent = deviceType;
            document.getElementById('orientation').textContent = orientation;
          }
          
          updateDeviceInfo();
          window.addEventListener('resize', updateDeviceInfo);
        `
      }} />
    </div>
  );
}