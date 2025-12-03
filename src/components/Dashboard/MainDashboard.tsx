"use client";

import React from "react";

export default function MainDashboard() {
  return (
    <div className="space-y-6">
      <header className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Tableau de bord</h1>
        <div className="flex items-center gap-3">
          <button className="px-4 py-2 rounded-lg bg-white/60 backdrop-blur-md">Nouveau bilan</button>
          <button className="px-4 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-orange-400 text-white">Lancer l'analyse</button>
        </div>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 rounded-2xl bg-white/60 backdrop-blur-md">Actions rapides</div>
        <div className="p-4 rounded-2xl bg-white/60 backdrop-blur-md">Suivi santé</div>
        <div className="p-4 rounded-2xl bg-white/60 backdrop-blur-md">Consultations</div>
      </section>
    </div>
  );
}
