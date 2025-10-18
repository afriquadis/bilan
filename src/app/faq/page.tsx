'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  QuestionMarkCircleIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  MagnifyingGlassIcon,
  TagIcon,
  ClockIcon,
  UserIcon,
  ShieldCheckIcon,
  HeartIcon,
  ShoppingCartIcon,
  CogIcon
} from '@heroicons/react/24/outline';

export default function FAQPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedFAQ, setExpandedFAQ] = useState<number | null>(null);
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'Toutes les questions', count: 25 },
    { id: 'general', name: 'Général', count: 8 },
    { id: 'diagnostic', name: 'Diagnostic IA', count: 6 },
    { id: 'account', name: 'Compte & Profil', count: 4 },
    { id: 'products', name: 'Produits & Commandes', count: 4 },
    { id: 'technical', name: 'Support Technique', count: 3 }
  ];

  const faqs = [
    // Général
    {
      id: 1,
      category: 'general',
      question: 'Qu\'est-ce qu\'AFRIQUADIS Bilan Express ?',
      answer: 'AFRIQUADIS Bilan Express est une plateforme de diagnostic médical intelligent qui utilise l\'intelligence artificielle pour analyser vos symptômes et fournir des recommandations personnalisées. Notre système combine une base de données médicale étendue avec des algorithmes d\'IA avancés pour offrir des diagnostics précis et fiables.',
      tags: ['plateforme', 'IA', 'diagnostic'],
      lastUpdated: '2024-01-15'
    },
    {
      id: 2,
      category: 'general',
      question: 'Comment AFRIQUADIS protège-t-il mes données personnelles ?',
      answer: 'Nous prenons la protection de vos données très au sérieux. Toutes vos informations sont cryptées avec des protocoles de sécurité de niveau bancaire. Nous respectons le RGPD et ne partageons jamais vos données personnelles avec des tiers sans votre consentement explicite. Vos diagnostics sont stockés de manière sécurisée et vous pouvez les supprimer à tout moment.',
      tags: ['sécurité', 'données', 'RGPD'],
      lastUpdated: '2024-01-10'
    },
    {
      id: 3,
      category: 'general',
      question: 'L\'application est-elle gratuite ?',
      answer: 'AFRIQUADIS propose un modèle freemium. Le diagnostic de base est gratuit et vous donne accès aux fonctionnalités essentielles. Pour des analyses plus approfondies, des consultations virtuelles et des recommandations personnalisées, nous proposons des abonnements premium à partir de 9,99€/mois.',
      tags: ['prix', 'gratuit', 'premium'],
      lastUpdated: '2024-01-12'
    },
    {
      id: 4,
      category: 'general',
      question: 'Dans quels pays AFRIQUADIS est-il disponible ?',
      answer: 'AFRIQUADIS est actuellement disponible au Togo, au Bénin, au Ghana, et au Burkina Faso. Nous prévoyons d\'étendre nos services à d\'autres pays d\'Afrique de l\'Ouest dans les prochains mois. Suivez nos actualités pour être informé des nouvelles disponibilités.',
      tags: ['disponibilité', 'pays', 'Afrique'],
      lastUpdated: '2024-01-08'
    },
    {
      id: 5,
      category: 'general',
      question: 'Puis-je utiliser AFRIQUADIS sans connexion internet ?',
      answer: 'Pour le moment, AFRIQUADIS nécessite une connexion internet pour fonctionner, car nos algorithmes d\'IA sont hébergés sur des serveurs sécurisés. Cependant, nous travaillons sur une version offline qui permettra d\'effectuer des diagnostics de base sans connexion. Cette fonctionnalité sera disponible dans une prochaine mise à jour.',
      tags: ['offline', 'connexion', 'internet'],
      lastUpdated: '2024-01-05'
    },
    {
      id: 6,
      category: 'general',
      question: 'Comment puis-je contacter le support client ?',
      answer: 'Notre équipe de support est disponible 24h/24 via plusieurs canaux : téléphone (+228 92543376), email (support@afriquadis.com), chat en direct sur l\'application, et WhatsApp. Nous nous engageons à répondre à toutes vos questions dans les plus brefs délais.',
      tags: ['support', 'contact', 'aide'],
      lastUpdated: '2024-01-14'
    },
    {
      id: 7,
      category: 'general',
      question: 'AFRIQUADIS remplace-t-il une consultation médicale ?',
      answer: 'Non, AFRIQUADIS est un outil d\'aide au diagnostic qui ne remplace pas une consultation médicale professionnelle. Il est conçu pour vous orienter et vous donner des informations utiles, mais en cas de symptômes graves ou persistants, consultez toujours un professionnel de santé qualifié.',
      tags: ['médecin', 'consultation', 'remplacement'],
      lastUpdated: '2024-01-11'
    },
    {
      id: 8,
      category: 'general',
      question: 'Quels sont les avantages d\'avoir un compte AFRIQUADIS ?',
      answer: 'Avec un compte AFRIQUADIS, vous pouvez sauvegarder vos diagnostics, accéder à votre historique médical, recevoir des recommandations personnalisées, commander des produits de santé, et bénéficier de consultations virtuelles avec nos experts. Votre compte vous permet également de synchroniser vos données entre différents appareils.',
      tags: ['compte', 'avantages', 'historique'],
      lastUpdated: '2024-01-13'
    },

    // Diagnostic IA
    {
      id: 9,
      category: 'diagnostic',
      question: 'Comment fonctionne le diagnostic par IA ?',
      answer: 'Notre système d\'IA analyse vos symptômes en utilisant des algorithmes de machine learning entraînés sur des millions de cas médicaux. Il pondère chaque symptôme selon sa gravité, sa fréquence et sa corrélation avec d\'autres symptômes, puis génère un diagnostic avec un score de confiance et des recommandations personnalisées.',
      tags: ['IA', 'algorithme', 'machine learning'],
      lastUpdated: '2024-01-15'
    },
    {
      id: 10,
      category: 'diagnostic',
      question: 'Quelle est la précision du diagnostic IA ?',
      answer: 'Notre système d\'IA atteint une précision de plus de 92% dans l\'identification des pathologies courantes. Cette précision est constamment améliorée grâce à l\'apprentissage continu et aux retours des professionnels de santé. Cependant, aucun système automatique n\'est infaillible à 100%.',
      tags: ['précision', '92%', 'fiabilité'],
      lastUpdated: '2024-01-12'
    },
    {
      id: 11,
      category: 'diagnostic',
      question: 'Combien de temps prend un diagnostic ?',
      answer: 'Un diagnostic complet prend généralement entre 2 et 5 minutes, selon la complexité de vos symptômes. Le questionnaire initial prend 1-2 minutes, l\'analyse IA se fait en temps réel, et la génération du rapport final prend environ 30 secondes. Vous recevez vos résultats instantanément.',
      tags: ['temps', 'durée', 'rapidité'],
      lastUpdated: '2024-01-10'
    },
    {
      id: 12,
      category: 'diagnostic',
      question: 'Puis-je refaire un diagnostic si mes symptômes changent ?',
      answer: 'Absolument ! Vous pouvez effectuer autant de diagnostics que nécessaire. Nous recommandons de refaire un diagnostic si vos symptômes évoluent, s\'aggravent, ou si de nouveaux symptômes apparaissent. Votre historique de diagnostics est sauvegardé dans votre compte pour référence future.',
      tags: ['refaire', 'évolution', 'historique'],
      lastUpdated: '2024-01-08'
    },
    {
      id: 13,
      category: 'diagnostic',
      question: 'Le diagnostic prend-il en compte mes antécédents médicaux ?',
      answer: 'Oui, si vous avez un compte et que vous avez renseigné vos antécédents médicaux, notre IA les prend en compte dans l\'analyse. Cela améliore significativement la précision du diagnostic. Vous pouvez mettre à jour vos antécédents à tout moment dans votre profil.',
      tags: ['antécédents', 'profil', 'historique médical'],
      lastUpdated: '2024-01-14'
    },
    {
      id: 14,
      category: 'diagnostic',
      question: 'Que contient le rapport de diagnostic ?',
      answer: 'Le rapport de diagnostic comprend : une liste des pathologies possibles avec scores de confiance, une analyse détaillée de vos symptômes, des recommandations de soins, des conseils de prévention, une liste de produits recommandés, et des indications sur quand consulter un médecin.',
      tags: ['rapport', 'contenu', 'recommandations'],
      lastUpdated: '2024-01-11'
    },

    // Compte & Profil
    {
      id: 15,
      category: 'account',
      question: 'Comment créer un compte AFRIQUADIS ?',
      answer: 'Cliquez sur "S\'inscrire" en haut de la page, remplissez le formulaire avec vos informations (nom, email, téléphone), créez un mot de passe sécurisé, acceptez les conditions d\'utilisation, et cliquez sur "Créer mon compte". Vous recevrez un email de confirmation à valider.',
      tags: ['inscription', 'création', 'compte'],
      lastUpdated: '2024-01-13'
    },
    {
      id: 16,
      category: 'account',
      question: 'Comment réinitialiser mon mot de passe ?',
      answer: 'Sur la page de connexion, cliquez sur "Mot de passe oublié", saisissez votre adresse email, et cliquez sur "Envoyer le lien". Vous recevrez un email avec un lien sécurisé pour créer un nouveau mot de passe. Le lien est valide pendant 24 heures.',
      tags: ['mot de passe', 'réinitialisation', 'email'],
      lastUpdated: '2024-01-09'
    },
    {
      id: 17,
      category: 'account',
      question: 'Comment modifier mes informations personnelles ?',
      answer: 'Connectez-vous à votre compte, allez dans "Mon Profil", cliquez sur "Modifier", mettez à jour les informations souhaitées, et cliquez sur "Sauvegarder". Certaines modifications peuvent nécessiter une vérification par email ou SMS.',
      tags: ['profil', 'modification', 'informations'],
      lastUpdated: '2024-01-12'
    },
    {
      id: 18,
      category: 'account',
      question: 'Comment supprimer mon compte ?',
      answer: 'Dans votre profil, allez dans "Paramètres du compte", cliquez sur "Supprimer mon compte", confirmez votre choix en tapant "SUPPRIMER", et validez. Attention : cette action est irréversible et supprimera toutes vos données, diagnostics et commandes.',
      tags: ['suppression', 'compte', 'irréversible'],
      lastUpdated: '2024-01-07'
    },

    // Produits & Commandes
    {
      id: 19,
      category: 'products',
      question: 'Comment commander des produits recommandés ?',
      answer: 'Après votre diagnostic, vous verrez une liste de produits recommandés. Cliquez sur "Ajouter au panier" pour les produits qui vous intéressent, puis allez dans votre panier pour finaliser la commande. Vous pouvez également parcourir notre catalogue complet.',
      tags: ['commande', 'produits', 'panier'],
      lastUpdated: '2024-01-15'
    },
    {
      id: 20,
      category: 'products',
      question: 'Quels sont les modes de paiement acceptés ?',
      answer: 'Nous acceptons les paiements par Mobile Money (Moov Money, MTN Mobile Money), virement bancaire, et paiement à la livraison pour certaines zones. Tous les paiements sont sécurisés et cryptés. Nous travaillons sur l\'intégration de cartes bancaires.',
      tags: ['paiement', 'mobile money', 'sécurité'],
      lastUpdated: '2024-01-10'
    },
    {
      id: 21,
      category: 'products',
      question: 'Quels sont les délais de livraison ?',
      answer: 'Les délais varient selon votre localisation : 2-3 jours pour Lomé, 3-5 jours pour le reste du Togo, 5-7 jours pour les pays voisins. Vous recevrez un SMS avec le numéro de suivi dès l\'expédition. Les livraisons se font du lundi au vendredi.',
      tags: ['livraison', 'délais', 'suivi'],
      lastUpdated: '2024-01-08'
    },
    {
      id: 22,
      category: 'products',
      question: 'Puis-je retourner un produit ?',
      answer: 'Oui, vous avez 14 jours pour retourner un produit non ouvert et en parfait état. Contactez notre service client pour obtenir un numéro de retour, puis renvoyez le produit à nos frais. Le remboursement sera effectué sous 3-5 jours ouvrés.',
      tags: ['retour', 'remboursement', '14 jours'],
      lastUpdated: '2024-01-11'
    },

    // Support Technique
    {
      id: 23,
      category: 'technical',
      question: 'L\'application ne se charge pas correctement',
      answer: 'Vérifiez votre connexion internet, effacez le cache de votre navigateur, désactivez temporairement les bloqueurs de publicité, et rechargez la page. Si le problème persiste, essayez avec un autre navigateur ou contactez notre support technique.',
      tags: ['chargement', 'cache', 'navigateur'],
      lastUpdated: '2024-01-13'
    },
    {
      id: 24,
      category: 'technical',
      question: 'Comment télécharger mes résultats en PDF ?',
      answer: 'Après votre diagnostic, cliquez sur "Télécharger PDF" dans la section résultats. Le fichier sera généré automatiquement et téléchargé sur votre appareil. Vous pouvez également accéder à tous vos bilans dans votre espace personnel et les télécharger à tout moment.',
      tags: ['PDF', 'téléchargement', 'résultats'],
      lastUpdated: '2024-01-09'
    },
    {
      id: 25,
      category: 'technical',
      question: 'L\'application est-elle compatible avec tous les appareils ?',
      answer: 'AFRIQUADIS est compatible avec tous les navigateurs modernes (Chrome, Firefox, Safari, Edge) sur ordinateur, tablette et smartphone. Pour une expérience optimale, nous recommandons d\'utiliser la dernière version de votre navigateur et d\'avoir au moins 2GB de RAM disponible.',
      tags: ['compatibilité', 'navigateurs', 'appareils'],
      lastUpdated: '2024-01-12'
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
            Questions Fréquentes
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Trouvez rapidement les réponses aux questions les plus courantes sur AFRIQUADIS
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
              placeholder="Rechercher dans les FAQ..."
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
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((category, index) => (
              <motion.button
                key={category.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                onClick={() => setSelectedCategory(category.id)}
                className={`p-4 rounded-xl border-2 transition-all duration-200 text-center ${
                  selectedCategory === category.id
                    ? 'border-orange-500 bg-orange-500 text-white'
                    : 'border-gray-200 bg-white text-gray-700 hover:border-orange-300 hover:bg-orange-50'
                }`}
              >
                <div className="font-semibold text-sm mb-1">{category.name}</div>
                <div className="text-xs opacity-75">{category.count} questions</div>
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
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden"
              >
                <button
                  onClick={() => toggleFAQ(faq.id)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors duration-200"
                >
                  <div className="flex-1 pr-4">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      {faq.question}
                    </h3>
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <div className="flex items-center gap-1">
                        <TagIcon className="w-4 h-4" />
                        {faq.tags.map((tag, tagIndex) => (
                          <span key={tagIndex} className="bg-orange-100 text-orange-600 px-2 py-1 rounded-full text-xs">
                            {tag}
                          </span>
                        ))}
                      </div>
                      <div className="flex items-center gap-1">
                        <ClockIcon className="w-4 h-4" />
                        Mis à jour le {new Date(faq.lastUpdated).toLocaleDateString('fr-FR')}
                      </div>
                    </div>
                  </div>
                  <div className="flex-shrink-0">
                    {expandedFAQ === faq.id ? (
                      <ChevronUpIcon className="w-6 h-6 text-gray-500" />
                    ) : (
                      <ChevronDownIcon className="w-6 h-6 text-gray-500" />
                    )}
                  </div>
                </button>
                
                {expandedFAQ === faq.id && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="px-6 pb-4 border-t border-gray-100"
                  >
                    <div className="pt-4">
                      <p className="text-gray-700 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            ))
          ) : (
            <div className="text-center py-12">
              <QuestionMarkCircleIcon className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">
                Aucune question trouvée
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
            Vous ne trouvez pas votre réponse ?
          </h2>
          <p className="text-orange-100 text-center mb-8 max-w-2xl mx-auto">
            Notre équipe d'experts est là pour vous aider 24h/24
          </p>
          
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <div className="bg-white/10 rounded-xl p-6 text-center">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <UserIcon className="w-8 h-8" />
              </div>
              <h3 className="font-semibold mb-2">Support Client</h3>
              <p className="text-orange-100 text-sm mb-4">
                Contactez notre équipe pour toute question ou problème
              </p>
              <button className="bg-white text-orange-600 px-6 py-2 rounded-lg font-medium hover:bg-gray-50 transition-colors">
                Contacter le support
              </button>
            </div>
            
            <div className="bg-white/10 rounded-xl p-6 text-center">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <ShieldCheckIcon className="w-8 h-8" />
              </div>
              <h3 className="font-semibold mb-2">Sécurité & Confidentialité</h3>
              <p className="text-orange-100 text-sm mb-4">
                Vos données sont protégées avec les meilleures technologies
              </p>
              <button className="bg-white text-orange-600 px-6 py-2 rounded-lg font-medium hover:bg-gray-50 transition-colors">
                En savoir plus
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
