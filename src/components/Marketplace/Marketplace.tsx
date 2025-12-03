"use client";

import React from "react";

export default function Marketplace() {
  return (
    <div className="p-4 rounded-2xl bg-white/60 backdrop-blur-md">
      <h2 className="text-xl font-semibold">Marketplace Pharmacie</h2>
      <p className="text-sm text-gray-600">Explorez les produits AFRIQUADIS et commandez en ligne.</p>
      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {[1,2,3].map((i)=> (
          <div key={i} className="p-3 rounded-lg bg-white/80">
            <div className="h-24 bg-gray-100 rounded mb-2" />
            <h4 className="font-medium">Produit AFRIQUADIS {i}</h4>
            <p className="text-sm text-gray-500">Bienfait principal</p>
            <div className="mt-2 flex justify-between items-center">
              <span className="font-bold">12 000 FCFA</span>
              <button className="px-3 py-1 rounded bg-orange-500 text-white">Ajouter</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
