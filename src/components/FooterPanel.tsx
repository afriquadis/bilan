'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Info, X } from 'lucide-react';

const FooterPanel: React.FC = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Floating button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setOpen(true)}
        aria-label="Informations AFRIQUADIS"
        className="fixed z-[60] bottom-24 right-4 md:bottom-6 md:right-6 w-12 h-12 rounded-full bg-gradient-to-r from-orange-500 to-blue-600 text-white shadow-lg hover:shadow-xl ring-4 ring-white/40 dark:ring-black/30 flex items-center justify-center"
      >
        <Info className="w-6 h-6" />
      </motion.button>

      {/* Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-black/40 flex items-end md:items-center justify-center p-0 md:p-6"
            onClick={() => setOpen(false)}
          >
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 40, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 28 }}
              className="w-full md:max-w-4xl bg-white dark:bg-neutral-900 rounded-t-2xl md:rounded-2xl shadow-2xl border border-neutral-200 dark:border-neutral-800"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between px-5 py-4 border-b border-neutral-200 dark:border-neutral-800">
                <h3 className="text-base font-semibold">AFRIQUADIS — Infos & Contact</h3>
                <button onClick={() => setOpen(false)} aria-label="Fermer" className="p-2 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="px-5 py-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <h4 className="text-sm font-semibold mb-2">AFRIQUADIS</h4>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400">
                    Votre partenaire de confiance pour une santé connectée et intelligente.
                  </p>
                </div>
                <div>
                  <h4 className="text-sm font-semibold mb-2">Services</h4>
                  <ul className="text-sm space-y-1 text-neutral-700 dark:text-neutral-300">
                    <li>Diagnostic IA</li>
                    <li>Docteur AFRIQUADIS</li>
                    <li>Pharmacie</li>
                    <li>Tableau de bord</li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-sm font-semibold mb-2">Support</h4>
                  <ul className="text-sm space-y-1 text-neutral-700 dark:text-neutral-300">
                    <li>Centre d'aide</li>
                    <li>FAQ</li>
                    <li>Contact</li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-sm font-semibold mb-2">Contact</h4>
                  <ul className="text-sm space-y-1 text-neutral-700 dark:text-neutral-300">
                    <li>contact@afriquadis.com</li>
                    <li>+33 1 23 45 67 89</li>
                    <li>Paris, France</li>
                  </ul>
                </div>
              </div>
              <div className="px-5 py-4 border-t border-neutral-200 dark:border-neutral-800 text-xs text-neutral-500">
                © {new Date().getFullYear()} AFRIQUADIS. Tous droits réservés.
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default FooterPanel;


