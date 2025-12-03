"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";

export default function SymptomSearch() {
  const [query, setQuery] = useState("");
  const suggestions = query ? [query + " fatigue", query + " douleur", query + " fièvre"] : [];

  return (
    <div className="p-4 rounded-2xl bg-white/50 backdrop-blur-md">
      <div className="relative">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Rechercher un symptôme (IA)"
          className="w-full px-4 py-3 rounded-lg border"
        />
      </div>

      <motion.ul initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-3 space-y-2">
        {suggestions.map((s) => (
          <motion.li key={s} whileHover={{ scale: 1.02 }} className="p-2 rounded-md bg-white/80">
            {s}
          </motion.li>
        ))}
      </motion.ul>
    </div>
  );
}
