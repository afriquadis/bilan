"use client";

import React from "react";

export default function HealthTracker() {
  return (
    <div className="p-4 rounded-2xl bg-white/60 backdrop-blur-md">
      <h3 className="text-lg font-semibold">Suivi santé</h3>
      <div className="mt-3 grid grid-cols-2 gap-3">
        <div className="p-3 rounded-lg bg-white/80">Poids<br/><strong>72 kg</strong></div>
        <div className="p-3 rounded-lg bg-white/80">Tension<br/><strong>120/80</strong></div>
        <div className="p-3 rounded-lg bg-white/80">Pas<br/><strong>6 200</strong></div>
        <div className="p-3 rounded-lg bg-white/80">Sommeil<br/><strong>7h20</strong></div>
      </div>
    </div>
  );
}
