"use client";

import React from "react";

export default function Teleconsultation() {
  return (
    <div className="p-4 rounded-2xl bg-white/60 backdrop-blur-md">
      <h2 className="text-xl font-semibold">Téléconsultation</h2>
      <p className="text-sm text-gray-600">Planifiez ou lancez une consultation vidéo avec un expert AFRIQUADIS.</p>
      <div className="mt-4 flex gap-3">
        <button className="px-4 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-orange-400 text-white">Lancer consultation</button>
        <button className="px-4 py-2 rounded-lg bg-white/70">Planifier</button>
      </div>
    </div>
  );
}
