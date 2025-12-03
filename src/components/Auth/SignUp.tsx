"use client";

import React from "react";

export default function SignUp() {
  return (
    <div className="max-w-md mx-auto p-6 bg-white/60 backdrop-blur-md rounded-2xl shadow-lg">
      <h2 className="text-2xl font-semibold mb-4">Créer un compte</h2>
      <form className="space-y-4">
        <input className="w-full px-4 py-3 rounded-lg border" placeholder="Nom complet" />
        <input className="w-full px-4 py-3 rounded-lg border" placeholder="Email" />
        <input className="w-full px-4 py-3 rounded-lg border" placeholder="Mot de passe" type="password" />
        <button className="w-full py-3 bg-gradient-to-r from-turquoise-400 to-orange-500 text-white rounded-lg">Créer</button>
      </form>
    </div>
  );
}
