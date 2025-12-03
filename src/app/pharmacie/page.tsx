'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search,
  Filter,
  Heart,
  ShoppingCart,
  Star,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Sparkles,
  FlaskConical,
  FileText,
  Phone,
  Flame,
  ShieldCheck,
  DollarSign,
  Truck,
  Clock3,
  Eye,
  MessageCircle,
  Share2,
  Bookmark,
  X,
  Plus,
  Minus,
  Info
} from 'lucide-react';
import Pagination from '@/components/Pagination';
import db from '@/data/db.json';
import AppShell from '@/components/AppShell';

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl?: string;
  category: string;
  stock: number;
  isActive: boolean;
  createdAt: string;
  benefits?: string[];
  benefitCategories?: string[];
  mainBenefit?: string;
}

interface CartItem {
  product: Product;
  quantity: number;
}

export default function PharmaciePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedBenefit, setSelectedBenefit] = useState('all');
  const [showFilters, setShowFilters] = useState(false);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [showCart, setShowCart] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [showProductModal, setShowProductModal] = useState(false);
  const [sortBy, setSortBy] = useState<'name' | 'price' | 'category'>('name');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showBenefits, setShowBenefits] = useState(false);

  const categories = [
    'all',
    'Produits',
    'Thés', 
    'Miels',
    'Pommades',
    'Compléments alimentaires',
    'Soins personnels',
    'Équipements médicaux'
  ];

  const benefitCategories = [
    'all',
    'Anti-inflammatoire',
    'Antioxydant',
    'Digestif',
    'Cardiovasculaire',
    'Immunitaire',
    'Relaxant',
    'Énergisant',
    'Musculaire',
    'Respiratoire'
  ];

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/products');
      const data = await response.json();
      const apiProducts: any[] = data?.products || [];
      if (apiProducts.length > 0) {
        setProducts(apiProducts as any);
      } else {
        // Fallback: charger les produits AFRIQUADIS depuis la base locale si l'API ne renvoie rien
        const localProducts = (db as any)?.products || [];
        const normalized = localProducts.map((p: any, idx: number) => ({
          id: p.id || `local_${idx}`,
          name: p.name || 'Produit AFRIQUADIS',
          description: p.description || 'Produit de santé AFRIQUADIS',
          price: Number((p.price || '0').toString().replace(/[^0-9]/g, '')) || 0,
          imageUrl: p.imageUrl,
          category: p.category || 'Produits',
          stock: p.stock ?? 100,
          isActive: p.isActive ?? true,
          createdAt: new Date().toISOString(),
          benefits: p.benefits || [],
          benefitCategories: p.benefitCategories || [],
          mainBenefit: p.mainBenefit || undefined,
        }));
        setProducts(normalized);
      }
    } catch (error) {
      console.error('Erreur lors du chargement des produits:', error);
      // Fallback en cas d'erreur API
      const localProducts = (db as any)?.products || [];
      const normalized = localProducts.map((p: any, idx: number) => ({
        id: p.id || `local_${idx}`,
        name: p.name || 'Produit AFRIQUADIS',
        description: p.description || 'Produit de santé AFRIQUADIS',
        price: Number((p.price || '0').toString().replace(/[^0-9]/g, '')) || 0,
        imageUrl: p.imageUrl,
        category: p.category || 'Produits',
        stock: p.stock ?? 100,
        isActive: p.isActive ?? true,
        createdAt: new Date().toISOString(),
        benefits: p.benefits || [],
        benefitCategories: p.benefitCategories || [],
        mainBenefit: p.mainBenefit || undefined,
      }));
      setProducts(normalized);
    } finally {
      setLoading(false);
    }
  };

  const filteredProducts = (products || []).filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesBenefit = selectedBenefit === 'all' || 
                          product.benefitCategories?.includes(selectedBenefit);
    
    return matchesSearch && matchesCategory && matchesBenefit && product.isActive;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'price':
        return a.price - b.price;
      case 'category':
        return a.category.localeCompare(b.category);
      default:
        return a.name.localeCompare(b.name);
    }
  });

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(16);

  // Reset to page 1 when filters/search change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, selectedCategory, selectedBenefit, sortBy]);

  const startIndex = (currentPage - 1) * pageSize;
  const paginatedProducts = sortedProducts.slice(startIndex, startIndex + pageSize);

  const toggleFavorite = (productId: string) => {
    setFavorites(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existingItem = prev.find(item => item.product.id === product.id);
      if (existingItem) {
        return prev.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.product.id !== productId));
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart(prev => 
      prev.map(item =>
        item.product.id === productId
          ? { ...item, quantity }
          : item
      )
    );
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + (item.product.price * item.quantity), 0);
  };

  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  const openProductModal = (product: Product) => {
    setSelectedProduct(product);
    setShowProductModal(true);
  };

  const ProductCard = ({ product, index }: { product: Product; index: number }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -5, scale: 1.02 }}
      className="md3-card hover:shadow-md transition-all duration-300 overflow-hidden group"
    >
      <div className="relative">
        <div className="h-48 bg-gradient-to-br from-orange-100 to-blue-100 flex items-center justify-center">
          <FlaskConical className="w-16 h-16 text-orange-500" />
        </div>
        
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => toggleFavorite(product.id)}
          className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-md hover:shadow-lg transition-all duration-200"
          aria-label={favorites.includes(product.id) ? 'Retirer des favoris' : 'Ajouter aux favoris'}
        >
          {favorites.includes(product.id) ? (
            <Heart className="w-5 h-5 text-red-500" />
          ) : (
            <Heart className="w-5 h-5 text-gray-400 hover:text-red-500" />
          )}
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => openProductModal(product)}
          className="absolute top-3 left-3 p-2 bg-white rounded-full shadow-md hover:shadow-lg transition-all duration-200"
          aria-label="Voir les détails du produit"
        >
          <Eye className="w-5 h-5 text-gray-400 hover:text-blue-500" />
        </motion.button>

        {product.stock < 10 && (
          <div className="absolute top-3 left-1/2 transform -translate-x-1/2 px-2 py-1 bg-red-500 text-white text-xs rounded-full">
            Stock limité
          </div>
        )}
      </div>

      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-lg font-semibold text-gray-900 group-hover:text-orange-600 transition-colors">
            {product.name}
          </h3>
          <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
            {product.category}
          </span>
        </div>

        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {product.description}
        </p>

        {product.mainBenefit && (
          <div className="mb-4">
            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-orange-100 text-orange-800">
              <Sparkles className="w-3 h-3 mr-1" />
              {product.mainBenefit}
            </span>
          </div>
        )}

        {showBenefits && product.benefits && product.benefits.length > 0 && (
          <div className="mb-4">
            <div className="flex flex-wrap gap-1">
              {product.benefits.slice(0, 3).map((benefit, idx) => (
                <span key={idx} className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                  {benefit}
                </span>
              ))}
              {product.benefits.length > 3 && (
                <span className="text-xs text-gray-500">
                  +{product.benefits.length - 3} autres
                </span>
              )}
            </div>
          </div>
        )}

        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <DollarSign className="w-4 h-4 text-green-600" />
            <span className="text-xl font-bold text-gray-900">
              {product.price.toLocaleString()} FCFA
            </span>
          </div>
          <div className="flex items-center space-x-1">
            <Star className="w-4 h-4 text-yellow-400" />
            <span className="text-sm text-gray-600">4.8</span>
          </div>
        </div>

        <div className="flex space-x-2">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => addToCart(product)}
            className="flex-1 bg-gradient-to-r from-orange-500 to-orange-600 text-white py-2 px-4 rounded-lg font-semibold hover:from-orange-600 hover:to-orange-700 transition-all duration-200 flex items-center justify-center space-x-2"
            aria-label="Ajouter au panier"
          >
            <ShoppingCart className="w-4 h-4" />
            <span>Ajouter</span>
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => openProductModal(product)}
            className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:border-orange-300 hover:text-orange-600 transition-colors"
          >
            <Info className="w-4 h-4" />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );

  const CartModal = () => (
    <AnimatePresence>
      {showCart && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
          onClick={() => setShowCart(false)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-white rounded-xl max-w-md w-full max-h-[80vh] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6 border-b">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold">Panier ({getTotalItems()})</h3>
                <button
                  onClick={() => setShowCart(false)}
                  className="p-2 hover:bg-gray-100 rounded-full"
                  aria-label="Fermer le panier"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="p-6 max-h-96 overflow-y-auto">
              {cart.length === 0 ? (
                <div className="text-center py-8">
                  <ShoppingCart className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500">Votre panier est vide</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {cart.map((item) => (
                    <div key={item.product.id} className="flex items-center space-x-4 p-3 bg-gray-50 rounded-lg">
                      <div className="w-12 h-12 bg-gradient-to-br from-orange-100 to-blue-100 rounded-lg flex items-center justify-center">
                        <FlaskConical className="w-6 h-6 text-orange-500" />
                      </div>
                      
                      <div className="flex-1">
                        <h4 className="font-medium text-sm">{item.product.name}</h4>
                        <p className="text-xs text-gray-500">{item.product.price.toLocaleString()} FCFA</p>
                      </div>

                      <div className="flex items-center space-x-2">
                <button
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                  className="p-1 hover:bg-gray-200 rounded"
                  aria-label="Diminuer la quantité"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="w-8 text-center">{item.quantity}</span>
                <button
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                  className="p-1 hover:bg-gray-200 rounded"
                  aria-label="Augmenter la quantité"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-6 border-t bg-gray-50">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-lg font-semibold">Total:</span>
                  <span className="text-xl font-bold text-orange-600">
                    {getTotalPrice().toLocaleString()} FCFA
                  </span>
                </div>
                
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white py-3 rounded-lg font-semibold hover:from-orange-600 hover:to-orange-700 transition-all duration-200"
                >
                  Commander maintenant
                </motion.button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  const ProductModal = () => (
    <AnimatePresence>
      {showProductModal && selectedProduct && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
          onClick={() => setShowProductModal(false)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6 border-b">
              <div className="flex items-center justify-between">
                <h3 className="text-2xl font-semibold">{selectedProduct.name}</h3>
                <button
                  onClick={() => setShowProductModal(false)}
                  className="p-2 hover:bg-gray-100 rounded-full"
                  aria-label="Fermer la fiche produit"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
            </div>

            <div className="p-6 max-h-96 overflow-y-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <div className="h-64 bg-gradient-to-br from-orange-100 to-blue-100 rounded-lg flex items-center justify-center mb-4">
                    <FlaskConical className="w-24 h-24 text-orange-500" />
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-500">Catégorie</span>
                      <span className="text-sm font-medium">{selectedProduct.category}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-500">Stock</span>
                      <span className="text-sm font-medium">{selectedProduct.stock} disponibles</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-500">Prix</span>
                      <span className="text-lg font-bold text-orange-600">
                        {selectedProduct.price.toLocaleString()} FCFA
                      </span>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold mb-3">Description</h4>
                  <p className="text-gray-600 mb-4">{selectedProduct.description}</p>

                  {selectedProduct.benefits && selectedProduct.benefits.length > 0 && (
                    <div>
                      <h4 className="font-semibold mb-3">Bienfaits</h4>
                      <div className="space-y-2">
                        {selectedProduct.benefits.map((benefit, index) => (
                          <div key={index} className="flex items-center space-x-2">
                            <CheckCircle2 className="w-4 h-4 text-green-500" />
                            <span className="text-sm text-gray-600">{benefit}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="p-6 border-t bg-gray-50">
              <div className="flex space-x-3">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    addToCart(selectedProduct);
                    setShowProductModal(false);
                  }}
                  className="flex-1 bg-gradient-to-r from-orange-500 to-orange-600 text-white py-3 rounded-lg font-semibold hover:from-orange-600 hover:to-orange-700 transition-all duration-200 flex items-center justify-center space-x-2"
                >
                  <ShoppingCart className="w-5 h-5" />
                  <span>Ajouter au panier</span>
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:border-orange-300 hover:text-orange-600 transition-colors flex items-center space-x-2"
                >
                  <Phone className="w-5 h-5" />
                  <span>Expert</span>
                </motion.button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-orange-50 flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-12 h-12 border-4 border-orange-200 border-t-orange-600 rounded-full"
        />
      </div>
    );
  }

  return (
    <AppShell>
      {/* En-tête */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between mb-6">
              <div>
              <h1 className="text-3xl font-bold text-gray-900">Pharmacie AFRIQUADIS</h1>
              <p className="text-gray-600">Découvrez nos produits naturels et leurs bienfaits</p>
            </div>
            
            <div className="flex items-center space-x-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowCart(true)}
                className="relative p-3 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-lg hover:from-orange-600 hover:to-orange-700 transition-all duration-200"
                aria-label="Ouvrir le panier"
              >
                <ShoppingCart className="w-6 h-6" />
                {getTotalItems() > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center">
                    {getTotalItems()}
                  </span>
                )}
              </motion.button>
              
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded ${viewMode === 'grid' ? 'bg-orange-100 text-orange-600' : 'text-gray-400'}`}
                  aria-label="Affichage en grille"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM11 13a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                  </svg>
                </button>
              <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded ${viewMode === 'list' ? 'bg-orange-100 text-orange-600' : 'text-gray-400'}`}
                  aria-label="Affichage en liste"
              >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                  </svg>
              </button>
            </div>
          </div>
        </div>

          {/* Barre de recherche et filtres */}
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Rechercher un produit..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
              </div>

            <div className="flex items-center space-x-4">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                aria-label="Filtrer par catégorie"
              >
                {categories.map(category => (
                  <option key={category} value={category}>
                    {category === 'all' ? 'Toutes les catégories' : category}
                  </option>
                ))}
              </select>
              
              <select
                value={selectedBenefit}
                onChange={(e) => setSelectedBenefit(e.target.value)}
                className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                aria-label="Filtrer par bienfait"
              >
                {benefitCategories.map(benefit => (
                  <option key={benefit} value={benefit}>
                    {benefit === 'all' ? 'Tous les bienfaits' : benefit}
                  </option>
                ))}
              </select>
              
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                aria-label="Trier les produits"
              >
                <option value="name">Trier par nom</option>
                <option value="price">Trier par prix</option>
                <option value="category">Trier par catégorie</option>
              </select>
            </div>
          </div>

          <div className="flex items-center justify-between mt-4">
            <div className="flex items-center space-x-4">
                  <button
                onClick={() => setShowBenefits(!showBenefits)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  showBenefits 
                    ? 'bg-orange-100 text-orange-600' 
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                <FlaskConical className="w-4 h-4 inline mr-2" />
                Afficher les bienfaits
                  </button>
        </div>

            <p className="text-sm text-gray-600">
              {sortedProducts.length} produit{sortedProducts.length > 1 ? 's' : ''} trouvé{sortedProducts.length > 1 ? 's' : ''}
            </p>
          </div>
                    </div>
                  </div>

      {/* Contenu principal */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {sortedProducts.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-16"
          >
            <AlertTriangle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Aucun produit trouvé</h3>
            <p className="text-gray-600">Essayez de modifier vos critères de recherche</p>
          </motion.div>
        ) : (
          <div className={`grid gap-6 ${
            viewMode === 'grid' 
              ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' 
              : 'grid-cols-1'
          }`}>
            {paginatedProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
                    </div>
                  )}
                </div>

        {/* Pagination controls */}
        <div className="mt-6 flex items-center justify-between">
          <p className="text-sm text-gray-600">
            {sortedProducts.length} résultat{sortedProducts.length > 1 ? 's' : ''}
          </p>
          <div className="flex items-center gap-4">
            <Pagination
              totalItems={sortedProducts.length}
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
              <option value={24}>24 / page</option>
            </select>
          </div>
        </div>

      {/* Modales */}
      <CartModal />
      <ProductModal />
    </AppShell>
  );
}
