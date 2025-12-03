"use client";

import React from "react";

export default function SignIn() {
  return (
    <div className="max-w-md mx-auto p-6 bg-white/60 backdrop-blur-md rounded-2xl shadow-lg">
      <h2 className="text-2xl font-semibold mb-4">Connexion</h2>
      <form className="space-y-4">
        <input className="w-full px-4 py-3 rounded-lg border" placeholder="Email" />
        <input className="w-full px-4 py-3 rounded-lg border" placeholder="Mot de passe" type="password" />
        <button className="w-full py-3 bg-gradient-to-r from-blue-500 to-orange-500 text-white rounded-lg">Se connecter</button>
      </form>
    </div>
  );
}
