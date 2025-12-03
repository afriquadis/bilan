"use client";

import React from "react";

export default function SOSButton() {
  const triggerSOS = () => {
    alert('SOS envoyé — envoi de géolocalisation et notifications aux contacts d\'urgence (simulation).');
  };

  return (
    <button onClick={triggerSOS} className="fixed bottom-6 left-6 z-50 px-4 py-3 rounded-full bg-red-500 text-white shadow-lg">
      SOS
    </button>
  );
}
