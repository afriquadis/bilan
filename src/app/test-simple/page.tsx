'use client';

import React from 'react';

const TestSimple = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white p-8 rounded-lg shadow-lg">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">
          Test Simple - AFRIQUADIS
        </h1>
        <p className="text-gray-600">
          Si vous voyez cette page, l'application fonctionne correctement.
        </p>
        <div className="mt-4">
          <button 
            onClick={() => alert('Test réussi!')}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            Test JavaScript
          </button>
        </div>
      </div>
    </div>
  );
};

export default TestSimple;
