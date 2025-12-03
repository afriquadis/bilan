"use client";

import React from "react";

export default function SocialFeed() {
  const posts = [
    { id: 1, user: 'Amina', text: 'Mon enfant a bien récupéré grâce au sirop AFRIQUADIS.' },
    { id: 2, user: 'Kofi', text: 'Conseils pour mieux dormir ?' }
  ];

  return (
    <div className="p-4 rounded-2xl bg-white/60 backdrop-blur-md">
      <h2 className="text-xl font-semibold">Communauté</h2>
      <div className="mt-3 space-y-3">
        {posts.map(p => (
          <div key={p.id} className="p-3 rounded-lg bg-white/80">
            <strong>{p.user}</strong>
            <p className="text-sm text-gray-600">{p.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
