'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  QuestionMarkCircleIcon,
  MagnifyingGlassIcon,
  PhoneIcon,
  EnvelopeIcon,
  ChatBubbleLeftRightIcon,
  BookOpenIcon,
  VideoCameraIcon,
  DocumentTextIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon,
  XCircleIcon,
  InformationCircleIcon
} from '@heroicons/react/24/outline';

export default function HelpPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [expandedFAQ, setExpandedFAQ] = useState<number | null>(null);

  const categories = [
    { id: 'all', name: 'Tous', icon: BookOpenIcon },
    { id: 'diagnostic', name: 'Diagnostic', icon: QuestionMarkCircleIcon },
    { id: 'account', name: 'Compte', icon: InformationCircleIcon },
    { id: 'products', name: 'Produits', icon: DocumentTextIcon },
    { id: 'technical', name: 'Technique', icon: ExclamationTriangleIcon },
    { id: 'billing', name: 'Facturation', icon: CheckCircleIcon }
  ];

  const faqs = [
    {
      id: 1,
      category: 'diagnostic',
      question: 'Comment fonctionne le diagnostic IA ?',
      answer: 'Notre système d\'intelligence artificielle analyse vos symptômes en temps réel en utilisant une base de données médicale étendue. Il pondère chaque symptôme selon sa gravité et sa fréquence, puis génère un diagnostic avec un score de confiance.',
      tags: ['IA', 'symptômes', 'diagnostic']
    },
    {
      id: 2,
      category: 'diagnostic',
      question: 'Le diagnostic est-il fiable à 100% ?',
      answer: 'Aucun diagnostic automatique n\'est fiable à 100%. Notre système atteint une précision de plus de 90%, mais il est conçu comme un outil d\'aide au diagnostic. Consultez toujours un professionnel de santé pour un diagnostic définitif.',
      tags: ['fiabilité', 'précision', 'médecin']
    },
    {
      id: 3,
      category: 'account',
      question: 'Comment créer un compte ?',
      answer: 'Cliquez sur "S\'inscrire" en haut de la page, remplissez le formulaire avec vos informations personnelles, acceptez les conditions d\'utilisation et cliquez sur "Créer mon compte". Vous recevrez un email de confirmation.',
      tags: ['inscription', 'compte', 'email']
    },
    {
      id: 4,
      category: 'account',
      question: 'J\'ai oublié mon mot de passe',
      answer: 'Sur la page de connexion, cliquez sur "Mot de passe oublié", saisissez votre adresse email et suivez les instructions reçues par email pour réinitialiser votre mot de passe.',
      tags: ['mot de passe', 'réinitialisation', 'email']
    },
    {
      id: 5,
      category: 'products',
      question: 'Comment commander des produits ?',
      answer: 'Après votre diagnostic, vous pouvez ajouter les produits recommandés à votre panier. Rendez-vous dans la section "Catalogue" pour voir tous nos produits, ou utilisez le panier pour finaliser votre commande.',
      tags: ['commande', 'panier', 'produits']
    },
    {
      id: 6,
      category: 'products',
      question: 'Quels sont les délais de livraison ?',
      answer: 'Les délais de livraison varient selon votre localisation : 2-3 jours pour Lomé, 3-5 jours pour le reste du Togo, et 5-7 jours pour les pays voisins. Vous recevrez un numéro de suivi par SMS.',
      tags: ['livraison', 'délais', 'suivi']
    },
    {
      id: 7,
      category: 'technical',
      question: 'L\'application ne fonctionne pas sur mon téléphone',
      answer: 'Vérifiez que votre navigateur est à jour, effacez le cache et les cookies, puis rechargez la page. Si le problème persiste, contactez notre support technique avec les détails de votre appareil.',
      tags: ['technique', 'mobile', 'navigateur']
    },
    {
      id: 8,
      category: 'technical',
      question: 'Comment télécharger mes résultats ?',
      answer: 'Après votre diagnostic, cliquez sur "Télécharger PDF" dans la section résultats. Le fichier sera généré automatiquement et téléchargé sur votre appareil. Vous pouvez également accéder à vos bilans dans votre espace personnel.',
      tags: ['PDF', 'téléchargement', 'résultats']
    },
    {
      id: 9,
      category: 'billing',
      question: 'Quels modes de paiement acceptez-vous ?',
      answer: 'Nous acceptons les paiements par Mobile Money (Moov, MTN), virement bancaire, et paiement à la livraison pour certaines zones. Les paiements sont sécurisés et cryptés.',
      tags: ['paiement', 'mobile money', 'sécurité']
    },
    {
      id: 10,
      category: 'billing',
      question: 'Puis-je annuler ma commande ?',
      answer: 'Vous pouvez annuler votre commande dans les 2 heures suivant la validation. Pour les commandes déjà en préparation, contactez notre service client. Les remboursements sont traités sous 3-5 jours ouvrés.',
      tags: ['annulation', 'remboursement', 'commande']
    }
  ];

  const filteredFAQs = faqs.filter(faq => {
    const matchesSearch = faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         faq.answer.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         faq.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || faq.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const toggleFAQ = (id: number) => {
    setExpandedFAQ(expandedFAQ === id ? null : id);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-orange-50 py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* En-tête */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="w-20 h-20 mx-auto bg-gradient-to-br from-orange-500 to-blue-600 rounded-full flex items-center justify-center mb-6">
            <QuestionMarkCircleIcon className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Centre d'Aide AFRIQUADIS
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Trouvez rapidement les réponses à vos questions et obtenez l'aide dont vous avez besoin
          </p>
        </motion.div>

        {/* Barre de recherche */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-8"
        >
          <div className="relative max-w-2xl mx-auto">
            <MagnifyingGlassIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Rechercher dans l'aide..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent text-lg"
            />
          </div>
        </motion.div>

        {/* Catégories */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-8"
        >
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category, index) => (
              <motion.button
                key={category.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-full border-2 transition-all duration-200 ${
                  selectedCategory === category.id
                    ? 'border-orange-500 bg-orange-500 text-white'
                    : 'border-gray-200 text-gray-700 hover:border-orange-300 hover:text-orange-600'
                }`}
              >
                <category.icon className="w-5 h-5" />
                {category.name}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* FAQ */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="space-y-4 mb-12"
        >
          {filteredFAQs.length > 0 ? (
            filteredFAQs.map((faq, index) => (
              <motion.div
                key={faq.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden"
              >
                <button
                  onClick={() => toggleFAQ(faq.id)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors duration-200"
                >
                  <h3 className="text-lg font-semibold text-gray-900 pr-4">
                    {faq.question}
                  </h3>
                  <div className="flex items-center gap-2">
                    <div className="flex gap-1">
                      {faq.tags.map((tag, tagIndex) => (
                        <span
                          key={tagIndex}
                          className="px-2 py-1 bg-orange-100 text-orange-600 text-xs rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    {expandedFAQ === faq.id ? (
                      <XCircleIcon className="w-5 h-5 text-gray-500" />
                    ) : (
                      <CheckCircleIcon className="w-5 h-5 text-gray-500" />
                    )}
                  </div>
                </button>
                
                {expandedFAQ === faq.id && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="px-6 pb-4"
                  >
                    <p className="text-gray-700 leading-relaxed">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </motion.div>
            ))
          ) : (
            <div className="text-center py-12">
              <QuestionMarkCircleIcon className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">
                Aucun résultat trouvé
              </h3>
              <p className="text-gray-500">
                Essayez avec d'autres mots-clés ou contactez notre support
              </p>
            </div>
          )}
        </motion.div>

        {/* Contact Support */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-gradient-to-r from-orange-500 to-blue-600 rounded-2xl p-8 text-white"
        >
          <h2 className="text-2xl font-bold mb-4 text-center">
            Besoin d'aide supplémentaire ?
          </h2>
          <p className="text-orange-100 text-center mb-8 max-w-2xl mx-auto">
            Notre équipe d'experts est disponible 24h/24 pour vous accompagner
          </p>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <PhoneIcon className="w-8 h-8" />
              </div>
              <h3 className="font-semibold mb-2">Téléphone</h3>
              <p className="text-orange-100 text-sm">+228 92543376</p>
              <p className="text-orange-200 text-xs">Lun-Ven 8h-18h</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <EnvelopeIcon className="w-8 h-8" />
              </div>
              <h3 className="font-semibold mb-2">Email</h3>
              <p className="text-orange-100 text-sm">support@afriquadis.com</p>
              <p className="text-orange-200 text-xs">Réponse sous 2h</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <ChatBubbleLeftRightIcon className="w-8 h-8" />
              </div>
              <h3 className="font-semibold mb-2">Chat Live</h3>
              <p className="text-orange-100 text-sm">Disponible 24h/24</p>
              <p className="text-orange-200 text-xs">Réponse instantanée</p>
            </div>
          </div>
        </motion.div>

        {/* Ressources supplémentaires */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-12 grid md:grid-cols-2 gap-6"
        >
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <VideoCameraIcon className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900">Tutoriels Vidéo</h3>
            </div>
            <p className="text-gray-600 mb-4">
              Découvrez nos guides vidéo pour utiliser efficacement toutes les fonctionnalités d'AFRIQUADIS.
            </p>
            <button className="text-blue-600 font-medium hover:text-blue-700 transition-colors">
              Voir les tutoriels →
            </button>
          </div>
          
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <DocumentTextIcon className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900">Documentation</h3>
            </div>
            <p className="text-gray-600 mb-4">
              Consultez notre documentation complète pour développeurs et utilisateurs avancés.
            </p>
            <button className="text-green-600 font-medium hover:text-green-700 transition-colors">
              Lire la documentation →
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
