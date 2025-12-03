'use client';

import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { 
  HeartIcon, 
  ShoppingCartIcon, 
  StarIcon,
  EyeIcon
} from '@heroicons/react/24/outline';
import Pagination from '@/components/Pagination';

const CataloguePage: React.FC = () => {
  const products = [
    {
      id: 1,
      name: 'Kit Diagnostic Complet',
      description: 'Kit complet pour diagnostic à domicile incluant tous les tests essentiels',
      price: 89.99,
      originalPrice: 129.99,
      image: '/images/ai-diagnostic.svg',
      rating: 4.8,
      reviews: 156,
      category: 'Diagnostic',
      isNew: true,
      discount: 30
    },
    {
      id: 2,
      name: 'Testeur de Glycémie',
      description: 'Appareil de mesure de la glycémie avec bandelettes incluses',
      price: 45.50,
      image: '/images/secure.svg',
      rating: 4.6,
      reviews: 89,
      category: 'Monitoring'
    },
    {
      id: 3,
      name: 'Tensiomètre Digital',
      description: 'Tensiomètre automatique avec écran LCD et mémoire pour 2 utilisateurs',
      price: 67.99,
      image: '/images/fast.svg',
      rating: 4.7,
      reviews: 203,
      category: 'Monitoring'
    },
    {
      id: 4,
      name: 'Thermomètre Infrarouge',
      description: 'Thermomètre sans contact pour toute la famille',
      price: 32.99,
      image: '/images/stats.svg',
      rating: 4.5,
      reviews: 78,
      category: 'Monitoring'
    }
  ];

  const categories = ['Tous', 'Diagnostic', 'Monitoring', 'Bien-être', 'Nutrition'];

  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(8);

  const totalItems = products.length;
  const paginatedProducts = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return products.slice(start, start + pageSize);
  }, [products, currentPage, pageSize]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-orange-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* En-tête */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="w-20 h-20 mx-auto bg-gradient-to-br from-orange-500 to-blue-600 rounded-full flex items-center justify-center mb-6">
            <ShoppingCartIcon className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Catalogue Produits Santé
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Découvrez notre sélection de produits de santé de qualité pour votre bien-être quotidien
          </p>
        </motion.div>

        {/* Filtres */}
        <div className="mb-8">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category, index) => (
              <motion.button
                key={category}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="px-6 py-3 rounded-full border-2 border-gray-200 text-gray-700 hover:border-orange-300 hover:text-orange-600 transition-all duration-200"
              >
                {category}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Grille de produits */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {paginatedProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 group cursor-pointer"
            >
              {/* Image */}
              <div className="relative overflow-hidden rounded-t-2xl">
                <div className="w-full h-48 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                  <HeartIcon className="w-16 h-16 text-gray-400" />
                </div>
                
                {/* Badges */}
                <div className="absolute top-3 left-3 flex flex-col gap-2">
                  {product.isNew && (
                    <span className="px-2 py-1 bg-blue-500 text-white text-xs font-semibold rounded-full">
                      Nouveau
                    </span>
                  )}
                  {product.discount && (
                    <span className="px-2 py-1 bg-red-500 text-white text-xs font-semibold rounded-full">
                      -{product.discount}%
                    </span>
                  )}
                </div>

                {/* Catégorie */}
                <div className="absolute top-3 right-3">
                  <span className="px-2 py-1 bg-gray-800/80 text-white text-xs font-medium rounded-full backdrop-blur-sm">
                    {product.category}
                  </span>
                </div>

                {/* Actions rapides */}
                <div className="absolute inset-0 bg-black/20 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <button aria-label="Voir le produit" className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-gray-50 transition-colors duration-200">
                    <EyeIcon className="w-5 h-5 text-gray-700" />
                  </button>
                  
                  <button aria-label="Ajouter au panier" className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center shadow-lg hover:bg-orange-600 transition-colors duration-200">
                    <ShoppingCartIcon className="w-5 h-5 text-white" />
                  </button>
                </div>
              </div>

              {/* Contenu */}
              <div className="p-4">
                {/* Note */}
                <div className="flex items-center gap-2 mb-2">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <StarIcon
                        key={i}
                        className={`w-4 h-4 ${
                          i < Math.floor(product.rating)
                            ? 'text-yellow-400 fill-current'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-gray-500">
                    ({product.reviews} avis)
                  </span>
                </div>

                {/* Nom */}
                <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 group-hover:text-orange-600 transition-colors duration-200">
                  {product.name}
                </h3>

                {/* Description */}
                <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                  {product.description}
                </p>

                {/* Prix */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-xl font-bold text-gray-900">
                      {product.price.toFixed(2)} €
                    </span>
                    {product.originalPrice && (
                      <span className="text-sm text-gray-500 line-through">
                        {product.originalPrice.toFixed(2)} €
                      </span>
                    )}
                  </div>

                  {/* Bouton ajouter */}
                  <button className="px-4 py-2 bg-orange-500 text-white rounded-lg font-medium hover:bg-orange-600 transition-colors duration-200 flex items-center gap-2">
                    <ShoppingCartIcon className="w-4 h-4" />
                    Ajouter
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 flex items-center justify-between">
          <p className="text-sm text-gray-600">{totalItems} article{totalItems > 1 ? 's' : ''}</p>
          <div className="flex items-center gap-4">
            <Pagination
              totalItems={totalItems}
              currentPage={currentPage}
              pageSize={pageSize}
              onPageChange={setCurrentPage}
            />
            <select
              value={pageSize}
              onChange={(e) => setPageSize(Number(e.target.value))}
              className="px-3 py-2 border border-gray-300 rounded-lg text-sm"
              aria-label="Taille de page"
            >
              <option value={8}>8 / page</option>
              <option value={12}>12 / page</option>
              <option value={16}>16 / page</option>
            </select>
          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-orange-500 to-blue-600 rounded-2xl p-8 text-white">
            <h2 className="text-2xl font-bold mb-4">
              Besoin d'aide pour choisir ?
            </h2>
            <p className="text-orange-100 mb-6">
              Nos experts sont là pour vous conseiller sur les meilleurs produits pour votre santé
            </p>
            <button className="bg-white text-orange-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors duration-200">
              Contacter un expert
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default CataloguePage;
