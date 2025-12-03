'use client';

import React from 'react';
import { motion } from 'framer-motion';

const ColorSwatch = ({ name, className }: { name: string; className: string }) => (
  <div className="flex items-center space-x-3">
    <div className={`w-8 h-8 rounded ${className}`} />
    <span className="text-sm text-gray-700 dark:text-gray-300">{name}</span>
  </div>
);

export default function StyleGuidePage() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <section className="section-padding">
        <div className="container-responsive">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-3">
              Guide de Style Responsive
            </h1>
            <p className="text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Palette douce, typographies lisibles et composants réutilisables pour une expérience
              moderne et accessible sur mobile, tablette et desktop.
            </p>
          </motion.div>

          {/* Palette de couleurs */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-10">
            <div className="card card-body">
              <h3 className="text-lg font-semibold mb-4">Couleurs principales</h3>
              <div className="space-y-3">
                <ColorSwatch name="Bleu 500" className="bg-blue-500" />
                <ColorSwatch name="Bleu 600" className="bg-blue-600" />
                <ColorSwatch name="Bleu 100" className="bg-blue-100" />
              </div>
            </div>
            <div className="card card-body">
              <h3 className="text-lg font-semibold mb-4">Couleurs secondaires</h3>
              <div className="space-y-3">
                <ColorSwatch name="Orange 500" className="bg-orange-500" />
                <ColorSwatch name="Orange 600" className="bg-orange-600" />
                <ColorSwatch name="Orange 100" className="bg-orange-100" />
              </div>
            </div>
            <div className="card card-body">
              <h3 className="text-lg font-semibold mb-4">États</h3>
              <div className="space-y-3">
                <ColorSwatch name="Succès" className="bg-green-500" />
                <ColorSwatch name="Attention" className="bg-yellow-500" />
                <ColorSwatch name="Erreur" className="bg-red-500" />
              </div>
            </div>
            <div className="card card-body">
              <h3 className="text-lg font-semibold mb-4">Gradients</h3>
              <div className="space-y-3">
                <div className="w-full h-10 rounded bg-gradient-to-r from-blue-500 to-blue-600" />
                <div className="w-full h-10 rounded bg-gradient-to-r from-orange-500 to-orange-600" />
                <div className="w-full h-10 rounded bg-gradient-to-r from-blue-500 to-orange-500" />
              </div>
            </div>
          </div>

          {/* Typographie */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
            <div className="card card-body">
              <h3 className="text-lg font-semibold mb-2">Titres</h3>
              <p className="text-3xl font-bold">Titre H1 – Impact clair</p>
              <p className="text-2xl font-semibold">Titre H2 – Section</p>
              <p className="text-xl font-semibold">Titre H3 – Sous-section</p>
            </div>
            <div className="card card-body">
              <h3 className="text-lg font-semibold mb-2">Paragraphes</h3>
              <p className="text-base text-gray-700 dark:text-gray-300">
                Texte standard pour une lecture confortable, contrasté sur clair et sombre.
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400">Texte secondaire</p>
            </div>
            <div className="card card-body">
              <h3 className="text-lg font-semibold mb-2">Liens et boutons</h3>
              <div className="space-x-2">
                <button className="btn btn-primary">Action principale</button>
                <button className="btn btn-outline">Action secondaire</button>
              </div>
            </div>
          </div>

          {/* Grilles responsives */}
          <div className="card card-body mb-10">
            <h3 className="text-lg font-semibold mb-4">Grille Responsive</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
              {Array.from({ length: 12 }).map((_, i) => (
                <div key={i} className="h-16 rounded bg-gray-100 dark:bg-gray-800" />)
              )}
            </div>
          </div>

          {/* Cartes réutilisables */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {['Diagnostic IA', 'Pharmacie', 'Communauté'].map((title, idx) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="card card-body"
              >
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 to-orange-500 mb-4" />
                <h4 className="text-xl font-semibold mb-1">{title}</h4>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  Exemple de carte réutilisable et responsive pour mettre en avant une fonctionnalité.
                </p>
                <div className="flex gap-2">
                  <button className="btn btn-primary">Découvrir</button>
                  <button className="btn btn-ghost">En savoir plus</button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}


