'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  HeartIcon, 
  ChatBubbleLeftIcon, 
  ShareIcon,
  PhotoIcon,
  XMarkIcon,
  PlusIcon,
  UserIcon,
  FireIcon,
  BeakerIcon,
  HeartIcon as HeartSolidIcon,
  PhoneIcon,
  LightBulbIcon,
  ChartBarIcon,
  DocumentIcon,
  PlayIcon,
  DocumentArrowDownIcon
} from '@heroicons/react/24/outline';
import { Stethoscope, Pill, Home } from 'lucide-react';
import Link from 'next/link';
import AppShell from '@/components/AppShell';

interface Post {
  id: string;
  content: string;
  imageUrl?: string;
  pdfUrl?: string;
  videoUrl?: string;
  mediaType?: 'image' | 'pdf' | 'video';
  createdAt: string;
  author: string;
  category: 'sante' | 'produit' | 'conseil' | 'temoignage' | 'actualite';
  likes: number;
  comments: number;
  isLiked?: boolean;
}

export default function SocialPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [newPostContent, setNewPostContent] = useState('');
  const [newPostCategory, setNewPostCategory] = useState<'sante' | 'produit' | 'conseil' | 'temoignage' | 'actualite'>('sante');
  const [showCreatePost, setShowCreatePost] = useState(false);
  const [posting, setPosting] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [filePreview, setFilePreview] = useState<string>('');
  const [mediaType, setMediaType] = useState<'image' | 'pdf' | 'video' | null>(null);

  // Posts pré-remplis avec du contenu AFRIQUADIS
  const initialPosts: Post[] = [
    {
      id: '1',
      content: '🏥 **Diagnostic médical intelligent et personnalisé basé sur l\'IA**\n\nAnalysez vos symptômes avec l\'intelligence artificielle et recevez des recommandations personnalisées de produits AFRIQUADIS. Notre système analyse 27 pathologies différentes pour vous offrir un diagnostic précis et des conseils adaptés.\n\n✨ **Fonctionnalités :**\n• Analyse de symptômes par catégories\n• Détection de multiples pathologies\n• Recommandations de produits personnalisées\n• Conseils médicaux adaptés\n• Prix totaux des traitements\n• Export PDF professionnel\n• Commande WhatsApp intégrée\n\n🎯 **Comment ça marche :**\n1. Renseignez vos informations personnelles\n2. Sélectionnez vos symptômes par catégorie\n3. Recevez votre diagnostic personnalisé\n4. Commandez vos produits recommandés\n\n💊 **Produits AFRIQUADIS disponibles :**\n• Médicaments naturels (NEPHROMEDUS, CARDIOMAIDE, etc.)\n• Thés thérapeutiques (THE KADEAUT, THE JUVENYQUA, etc.)\n• Miels naturels (MIEL DE PALAIS, MIEL DE MERE, etc.)\n• Pommades (MERE DES POMMADES, BAUME DE THEIRE)\n\n📱 **Contactez-nous :** +228 92543376\n\n#AFRIQUADIS #DiagnosticIA #SantéNaturelle #MédecineTraditionnelle',
      category: 'actualite',
      author: 'Dr. AFRIQUADIS',
      createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
      likes: 45,
      comments: 12,
      isLiked: false
    },
    {
      id: '2',
      content: '🌿 **Les bienfaits du MIEL DE PALAIS pour la santé**\n\nLe MIEL DE PALAIS AFRIQUADIS est un produit naturel exceptionnel riche en propriétés thérapeutiques :\n\n✅ **Bienfaits principaux :**\n• Renforce le système immunitaire\n• Apaise les maux de gorge et la toux\n• Améliore la digestion\n• Source d\'énergie naturelle\n• Propriétés antibactériennes\n• Riche en antioxydants\n\n💡 **Conseils d\'utilisation :**\n• 1 cuillère à soupe le matin à jeun\n• Peut être mélangé avec du citron pour la toux\n• Excellent avec du thé chaud\n• Conservation au frais et à l\'abri de la lumière\n\n💰 **Prix :** 7,500 FCFA\n\n📞 **Commande :** +228 92543376\n\n#MIELDEPALAIS #SantéNaturelle #AFRIQUADIS #BienfaitsNaturels',
      category: 'produit',
      author: 'Expert AFRIQUADIS',
      createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
      likes: 32,
      comments: 8,
      isLiked: true
    },
    {
      id: '3',
      content: '💚 **Témoignage patient - Hypertension contrôlée**\n\n"Bonjour à tous ! Je voulais partager mon expérience avec les produits AFRIQUADIS pour l\'hypertension.\n\nAprès 3 mois d\'utilisation du kit hypertension (CARDIOMAIDE + REA + PALUDOXYNE), ma tension artérielle est passée de 16/10 à 12/8 !\n\n🎯 **Résultats observés :**\n• Tension artérielle stabilisée\n• Moins de maux de tête\n• Meilleur sommeil\n• Plus d\'énergie\n• Bien-être général amélioré\n\n👨‍⚕️ **Suivi médical :** Mon médecin est impressionné par les résultats et m\'encourage à continuer.\n\n🙏 Merci AFRIQUADIS pour ces produits naturels efficaces !\n\n#Témoignage #Hypertension #CARDIOMAIDE #AFRIQUADIS #SantéNaturelle"',
      category: 'temoignage',
      author: 'Marie K.',
      createdAt: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
      likes: 28,
      comments: 15,
      isLiked: false
    },
    {
      id: '4',
      content: '🧠 **Conseil santé : Prévention du diabète**\n\nLe diabète est une maladie chronique qui peut être prévenue et contrôlée avec de bonnes habitudes :\n\n🥗 **Alimentation :**\n• Réduire les sucres raffinés\n• Privilégier les fibres (légumes, fruits)\n• Éviter les boissons sucrées\n• Manger à heures régulières\n\n🏃‍♂️ **Activité physique :**\n• 30 minutes de marche quotidienne\n• Exercices de résistance 2x/semaine\n• Éviter la sédentarité\n\n🌿 **Produits AFRIQUADIS recommandés :**\n• DIABETHYZOLE : Contrôle naturel de la glycémie\n• POLYVITAMINOLE : Vitamines essentielles\n• MIEL DE PALAIS : Alternative naturelle au sucre\n\n📊 **Surveillance :**\n• Contrôle régulier de la glycémie\n• Consultation médicale annuelle\n• Attention aux symptômes (soif, fatigue, perte de poids)\n\n💡 **Astuce :** Le diagnostic IA AFRIQUADIS peut détecter les risques de diabète dès les premiers symptômes !\n\n#PréventionDiabète #ConseilSanté #AFRIQUADIS #DIABETHYZOLE',
      category: 'conseil',
      author: 'Dr. Santé AFRIQUADIS',
      createdAt: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
      likes: 41,
      comments: 9,
      isLiked: true
    },
    {
      id: '5',
      content: '🔥 **Nouveau : THE CANCERYZOLE - Thé anti-cancer naturel**\n\nNous sommes fiers de vous présenter notre nouveau produit phare :\n\n🛡️ **THE CANCERYZOLE** - 18,000 FCFA\n\n🌟 **Propriétés exceptionnelles :**\n• Propriétés anti-oxydantes puissantes\n• Renforcement du système immunitaire\n• Protection cellulaire naturelle\n• Aide à la récupération\n• Bienfaits préventifs\n\n🧪 **Composition naturelle :**\n• Plantes médicinales sélectionnées\n• Sans conservateurs chimiques\n• Traitement traditionnel authentique\n• Qualité AFRIQUADIS garantie\n\n📋 **Mode d\'emploi :**\n• 1 sachet dans 250ml d\'eau bouillante\n• Infusion 10-15 minutes\n• 2-3 tasses par jour\n• Cure de 3 mois recommandée\n\n🎯 **Indications :**\n• Prévention du cancer\n• Renforcement immunitaire\n• Récupération post-traitement\n• Bien-être général\n\n📞 **Commande immédiate :** +228 92543376\n\n#THECANCERYZOLE #AntiCancer #AFRIQUADIS #NouveauProduit #SantéNaturelle',
      category: 'produit',
      author: 'AFRIQUADIS Innovation',
      createdAt: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
      likes: 67,
      comments: 23,
      isLiked: false
    },
    {
      id: '6',
      content: '📄 **Guide complet : Utilisation des produits AFRIQUADIS**\n\nDécouvrez notre guide détaillé pour une utilisation optimale de nos produits naturels.\n\n📋 **Ce guide contient :**\n• Instructions d\'utilisation pour chaque produit\n• Dosages recommandés selon l\'âge\n• Interactions médicamenteuses\n• Conseils de conservation\n• FAQ fréquentes\n\n💡 **Conseil :** Conservez ce guide précieusement pour référence future.\n\n📞 **Questions ?** Contactez-nous : +228 92543376\n\n#GuideAFRIQUADIS #UtilisationProduits #SantéNaturelle',
      category: 'conseil',
      author: 'Dr. AFRIQUADIS',
      createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
      likes: 34,
      comments: 7,
      isLiked: true,
      pdfUrl: '/documents/guide-afriquadis.pdf',
      mediaType: 'pdf'
    },
    {
      id: '7',
      content: '🎥 **Témoignage vidéo : Marie témoigne de sa guérison**\n\nRegardez le témoignage touchant de Marie qui a retrouvé la santé grâce aux produits AFRIQUADIS.\n\n👩‍🦱 **Marie, 45 ans :**\n"Après 6 mois de traitement avec les produits AFRIQUADIS, je me sens comme une nouvelle personne. Ma tension artérielle est stabilisée et j\'ai retrouvé mon énergie d\'antan."\n\n🎯 **Produits utilisés :**\n• CARDIOMAIDE pour le cœur\n• REA pour la circulation\n• MIEL DE PALAIS pour l\'énergie\n\n⏱️ **Durée :** 3 minutes\n\n📞 **Votre témoignage aussi ?** Contactez-nous : +228 92543376\n\n#TémoignageVidéo #Marie #AFRIQUADIS #Guérison',
      category: 'temoignage',
      author: 'Marie K.',
      createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      likes: 89,
      comments: 24,
      isLiked: false,
      videoUrl: '/videos/temoignage-marie.mp4',
      mediaType: 'video'
    }
  ];

  useEffect(() => {
    setPosts(initialPosts);
  }, []);

  const categories = [
    { id: 'all', name: 'Tous', icon: ChartBarIcon, color: 'from-gray-500 to-gray-600' },
    { id: 'sante', name: 'Santé', icon: HeartIcon, color: 'from-red-500 to-pink-600' },
    { id: 'produit', name: 'Produits', icon: BeakerIcon, color: 'from-green-500 to-emerald-600' },
    { id: 'conseil', name: 'Conseils', icon: LightBulbIcon, color: 'from-yellow-500 to-orange-600' },
    { id: 'temoignage', name: 'Témoignages', icon: UserIcon, color: 'from-blue-500 to-indigo-600' },
    { id: 'actualite', name: 'Actualités', icon: FireIcon, color: 'from-purple-500 to-violet-600' }
  ];

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validation des types de fichiers
    const allowedImageTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
    const allowedVideoTypes = ['video/mp4', 'video/webm', 'video/ogg', 'video/avi', 'video/mov'];
    const allowedPdfTypes = ['application/pdf'];

    if (allowedImageTypes.includes(file.type)) {
      setMediaType('image');
      setSelectedFile(file);
      setFilePreview(URL.createObjectURL(file));
    } else if (allowedVideoTypes.includes(file.type)) {
      // Vérifier la taille de la vidéo (max 50MB)
      if (file.size > 50 * 1024 * 1024) {
        alert('La vidéo ne doit pas dépasser 50MB');
        return;
      }
      setMediaType('video');
      setSelectedFile(file);
      setFilePreview(URL.createObjectURL(file));
    } else if (allowedPdfTypes.includes(file.type)) {
      setMediaType('pdf');
      setSelectedFile(file);
      setFilePreview('/images/pdf-preview.png'); // Image de prévisualisation PDF
    } else {
      alert('Type de fichier non supporté. Formats acceptés : Images (JPG, PNG, GIF, WebP), Vidéos (MP4, WebM, OGG, AVI, MOV), PDF');
      return;
    }
  };

  const removeFile = () => {
    setSelectedFile(null);
    setFilePreview('');
    setMediaType(null);
  };

  const getFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const handleCreatePost = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!newPostContent.trim()) return;
    
    setPosting(true);
    
    try {
      const newPost: Post = {
        id: Date.now().toString(),
        content: newPostContent,
        category: newPostCategory,
        author: 'Vous',
        createdAt: new Date().toISOString(),
        likes: 0,
        comments: 0,
        isLiked: false,
        mediaType: mediaType || undefined,
        imageUrl: mediaType === 'image' ? filePreview : undefined,
        pdfUrl: mediaType === 'pdf' ? filePreview : undefined,
        videoUrl: mediaType === 'video' ? filePreview : undefined
      };
      
      setPosts(prev => [newPost, ...prev]);
      setNewPostContent('');
      setSelectedFile(null);
      setFilePreview('');
      setMediaType(null);
      setShowCreatePost(false);
      
      // Simuler un délai de publication
      await new Promise(resolve => setTimeout(resolve, 1000));
      
    } catch (error) {
      console.error('Erreur lors de la création du post:', error);
    } finally {
      setPosting(false);
    }
  };

  const handleLike = (postId: string) => {
    setPosts(prev => prev.map(post => 
      post.id === postId 
        ? { 
            ...post, 
            likes: post.isLiked ? post.likes - 1 : post.likes + 1,
            isLiked: !post.isLiked 
          }
        : post
    ));
  };

  const formatTimeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);
    
    if (diffInSeconds < 60) return 'À l\'instant';
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h`;
    return `${Math.floor(diffInSeconds / 86400)}j`;
  };

  const getCategoryInfo = (category: string) => {
    return categories.find(cat => cat.id === category) || categories[0];
  };

  const filteredPosts = selectedCategory === 'all' 
    ? posts 
    : posts.filter(post => post.category === selectedCategory);

  return (
    <AppShell>
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-white/95 backdrop-blur-xl shadow-xl border-b border-white/60 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            {/* Logo et titre */}
            <div className="flex items-center space-x-3">
              <img 
                src="/logo/afriquadis-logo.jpeg" 
                alt="AFRIQUADIS Logo" 
                className="h-12 w-auto"
              />
              <div>
                <h1 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-blue-600">
                  AFRIQUADIS
                </h1>
                <p className="text-sm text-gray-600 font-medium">Communauté Santé & Bien-être</p>
              </div>
            </div>
            
            {/* Navigation */}
            <div className="grid grid-flow-col auto-cols-fr gap-4">
              <Link
                href="/diagnostic"
                className="h-14 md3-touch-target rounded-2xl bg-gradient-to-r from-emerald-500 to-green-600 text-white shadow-lg hover:shadow-xl transition-all duration-200 ring-1 ring-white/20 hover:ring-white/30">
                <div className="h-full w-full px-4 flex items-center justify-center gap-3">
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white/20">
                    <Stethoscope className="w-4 h-4" />
                  </span>
                  <span className="text-sm font-semibold tracking-wide leading-none">Diagnostic IA</span>
                </div>
              </Link>
              <Link
                href="/pharmacie"
                className="h-14 md3-touch-target rounded-2xl bg-gradient-to-r from-indigo-500 to-blue-600 text-white shadow-lg hover:shadow-xl transition-all duration-200 ring-1 ring-white/20 hover:ring-white/30">
                <div className="h-full w-full px-4 flex items-center justify-center gap-3">
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white/20">
                    <Pill className="w-4 h-4" />
                  </span>
                  <span className="text-sm font-semibold tracking-wide leading-none">Pharmacie</span>
                </div>
              </Link>
              <Link
                href="/"
                className="h-14 md3-touch-target rounded-2xl bg-gradient-to-r from-orange-500 to-blue-500 text-white shadow-lg hover:shadow-xl transition-all duration-200 ring-1 ring-white/20 hover:ring-white/30">
                <div className="h-full w-full px-4 flex items-center justify-center gap-3">
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white/20">
                    <Home className="w-4 h-4" />
                  </span>
                  <span className="text-sm font-semibold tracking-wide leading-none">Accueil</span>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filtres par catégorie */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <motion.button
                  key={category.id}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-xl font-medium transition-all duration-200 ${
                    selectedCategory === category.id
                      ? `bg-gradient-to-r ${category.color} text-white shadow-lg`
                      : 'bg-white text-gray-600 hover:bg-gray-50 shadow-md hover:shadow-lg'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{category.name}</span>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Create Post Button */}
        <div className="mb-8">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setShowCreatePost(true)}
            className="w-full bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-200 border border-white/60 text-left"
          >
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-blue-500 rounded-full flex items-center justify-center">
                <PlusIcon className="w-6 h-6 text-white" />
              </div>
              <span className="text-gray-500 text-lg">Partagez votre expérience avec la communauté AFRIQUADIS...</span>
            </div>
          </motion.button>
        </div>

        {/* Create Post Modal */}
        <AnimatePresence>
          {showCreatePost && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-white rounded-2xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto"
              >
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-blue-600">
                    Créer une publication
                  </h2>
                  <button
                    onClick={() => setShowCreatePost(false)}
                    className="text-gray-400 hover:text-gray-600 transition-colors"
                    title="Fermer"
                    aria-label="Fermer la modal"
                  >
                    <XMarkIcon className="w-6 h-6" />
                  </button>
                </div>

                <form onSubmit={handleCreatePost} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Catégorie
                    </label>
                    <select
                      value={newPostCategory}
                      onChange={(e) => setNewPostCategory(e.target.value as any)}
                      className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      title="Sélectionner une catégorie"
                      aria-label="Sélectionner une catégorie pour votre publication"
                    >
                      <option value="sante">🏥 Santé</option>
                      <option value="produit">💊 Produit</option>
                      <option value="conseil">💡 Conseil</option>
                      <option value="temoignage">👤 Témoignage</option>
                      <option value="actualite">🔥 Actualité</option>
                    </select>
                  </div>

                  <div>
                    <textarea
                      value={newPostContent}
                      onChange={(e) => setNewPostContent(e.target.value)}
                      placeholder="Partagez votre expérience, posez une question ou donnez un conseil à la communauté AFRIQUADIS..."
                      className="w-full p-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent resize-none"
                      rows={6}
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Ajouter un média (optionnel)
                    </label>
                    <div className="space-y-3">
                      <input
                        type="file"
                        accept="image/*,video/*,.pdf"
                        onChange={handleFileSelect}
                        className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                        title="Sélectionner un fichier"
                        aria-label="Sélectionner une image, vidéo ou PDF"
                      />
                      
                      {/* Aperçu du fichier sélectionné */}
                      {selectedFile && (
                        <div className="mt-3">
                          <p className="text-sm text-gray-600 mb-2">Aperçu du fichier :</p>
                          <div className="relative bg-gray-50 rounded-xl p-4 border border-gray-200">
                            <div className="flex items-center space-x-3">
                              {mediaType === 'image' && (
                                <img
                                  src={filePreview}
                                  alt="Aperçu"
                                  className="w-16 h-16 object-cover rounded-lg"
                                />
                              )}
                              {mediaType === 'video' && (
                                <div className="relative w-16 h-16 bg-gray-800 rounded-lg flex items-center justify-center">
                                  <PlayIcon className="w-8 h-8 text-white" />
                                </div>
                              )}
                              {mediaType === 'pdf' && (
                                <div className="w-16 h-16 bg-red-100 rounded-lg flex items-center justify-center">
                                  <DocumentIcon className="w-8 h-8 text-red-600" />
                                </div>
                              )}
                              <div className="flex-1">
                                <p className="font-medium text-gray-900">{selectedFile.name}</p>
                                <p className="text-sm text-gray-500">
                                  {getFileSize(selectedFile.size)} • {mediaType?.toUpperCase()}
                                </p>
                              </div>
                              <button
                                type="button"
                                onClick={removeFile}
                                className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-full transition-colors"
                                title="Supprimer le fichier"
                                aria-label="Supprimer le fichier sélectionné"
                              >
                                <XMarkIcon className="w-5 h-5" />
                              </button>
                            </div>
                          </div>
                        </div>
                      )}
                      
                      <p className="text-xs text-gray-500">
                        Formats acceptés : Images (JPG, PNG, GIF, WebP), Vidéos (MP4, WebM, OGG, AVI, MOV), PDF. 
                        Taille max : 50MB pour les vidéos, 10MB pour les autres fichiers.
                      </p>
                    </div>
                  </div>

                  <div className="flex justify-end space-x-3">
                    <button
                      type="button"
                      onClick={() => setShowCreatePost(false)}
                      className="px-6 py-2 text-gray-600 hover:text-gray-800 transition-colors"
                    >
                      Annuler
                    </button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      type="submit"
                      disabled={posting || !newPostContent.trim()}
                      className="px-6 py-2 bg-gradient-to-r from-orange-500 to-blue-500 text-white rounded-xl hover:from-orange-600 hover:to-blue-600 transition-all duration-200 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {posting ? 'Publication...' : 'Publier'}
                    </motion.button>
                  </div>
                </form>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Posts Feed */}
        <div className="space-y-6">
          {filteredPosts.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-24 h-24 bg-gradient-to-br from-orange-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <PhotoIcon className="w-12 h-12 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-700 mb-2">
                Aucune publication dans cette catégorie
              </h3>
              <p className="text-gray-500 mb-6">
                Soyez le premier à partager quelque chose dans cette catégorie !
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowCreatePost(true)}
                className="px-6 py-3 bg-gradient-to-r from-orange-500 to-blue-500 text-white rounded-xl hover:from-orange-600 hover:to-blue-600 transition-all duration-200 shadow-lg hover:shadow-xl"
              >
                Créer une publication
              </motion.button>
            </div>
          ) : (
            filteredPosts.map((post, index) => {
              const categoryInfo = getCategoryInfo(post.category);
              const Icon = categoryInfo?.icon || ChartBarIcon;
              const categoryColor = categoryInfo?.color || 'from-gray-500 to-gray-600';
              const categoryName = categoryInfo?.name || 'Autre';
              
              return (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-200 border border-white/60"
                >
                  {/* Post Header */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className={`w-12 h-12 bg-gradient-to-br ${categoryColor} rounded-full flex items-center justify-center`}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">{post.author}</h3>
                        <div className="flex items-center space-x-2">
                          <span className="text-sm text-gray-500">{formatTimeAgo(post.createdAt)}</span>
                          <span className={`px-2 py-1 text-xs font-medium rounded-full bg-gradient-to-r ${categoryColor} text-white`}>
                            {categoryName}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Post Content */}
                  <div className="mb-4">
                    <div className="prose prose-sm max-w-none">
                      <div className="whitespace-pre-wrap text-gray-800 leading-relaxed">
                        {post.content.split('\n').map((line, lineIndex) => {
                          if (line.startsWith('**') && line.endsWith('**')) {
                            return (
                              <div key={lineIndex} className="font-bold text-lg text-gray-900 mb-2">
                                {line.slice(2, -2)}
                              </div>
                            );
                          }
                          if (line.startsWith('• ')) {
                            return (
                              <div key={lineIndex} className="flex items-start space-x-2 mb-1">
                                <span className="text-orange-500 mt-1">•</span>
                                <span>{line.slice(2)}</span>
                              </div>
                            );
                          }
                          if (line.startsWith('✅ ')) {
                            return (
                              <div key={lineIndex} className="flex items-start space-x-2 mb-1 text-green-600">
                                <span className="mt-1">✅</span>
                                <span>{line.slice(2)}</span>
                              </div>
                            );
                          }
                          if (line.startsWith('💰 ')) {
                            return (
                              <div key={lineIndex} className="flex items-start space-x-2 mb-1 text-blue-600 font-semibold">
                                <span className="mt-1">💰</span>
                                <span>{line.slice(2)}</span>
                              </div>
                            );
                          }
                          if (line.startsWith('📞 ')) {
                            return (
                              <div key={lineIndex} className="flex items-start space-x-2 mb-1 text-green-600 font-semibold">
                                <span className="mt-1">📞</span>
                                <span>{line.slice(2)}</span>
                              </div>
                            );
                          }
                          if (line.startsWith('#')) {
                            return (
                              <div key={lineIndex} className="text-blue-500 font-medium mt-2">
                                {line}
                              </div>
                            );
                          }
                          return (
                            <div key={lineIndex} className="mb-2">
                              {line}
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Affichage des médias */}
                    {post.mediaType && (
                      <div className="mt-4">
                        {post.mediaType === 'image' && post.imageUrl && (
                          <div className="relative">
                            <img
                              src={post.imageUrl}
                              alt="Post image"
                              className="w-full max-w-md rounded-xl shadow-md"
                            />
                          </div>
                        )}
                        
                        {post.mediaType === 'video' && post.videoUrl && (
                          <div className="relative">
                            <video
                              controls
                              className="w-full max-w-md rounded-xl shadow-md"
                              poster="/images/video-poster.jpg"
                            >
                              <source src={post.videoUrl} type="video/mp4" />
                              Votre navigateur ne supporte pas la lecture vidéo.
                            </video>
                          </div>
                        )}
                        
                        {post.mediaType === 'pdf' && post.pdfUrl && (
                          <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
                            <div className="flex items-center space-x-3">
                              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                                <DocumentIcon className="w-8 h-8 text-red-600" />
                              </div>
                              <div className="flex-1">
                                <p className="font-medium text-gray-900">Document PDF</p>
                                <p className="text-sm text-gray-500">Cliquez pour télécharger</p>
                              </div>
                              <a
                                href={post.pdfUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors flex items-center space-x-2"
                              >
                                <DocumentArrowDownIcon className="w-4 h-4" />
                                <span>Télécharger</span>
                              </a>
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Post Actions */}
                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <div className="flex items-center space-x-6">
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => handleLike(post.id)}
                        className="flex items-center space-x-2 text-gray-600 hover:text-orange-500 transition-colors"
                      >
                        {post.isLiked ? (
                          <HeartSolidIcon className="w-6 h-6 text-orange-500" />
                        ) : (
                          <HeartIcon className="w-6 h-6" />
                        )}
                        <span className="text-sm font-medium">{post.likes}</span>
                      </motion.button>

                      <button className="flex items-center space-x-2 text-gray-600 hover:text-blue-500 transition-colors">
                        <ChatBubbleLeftIcon className="w-6 h-6" />
                        <span className="text-sm font-medium">{post.comments}</span>
                      </button>

                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="flex items-center space-x-2 text-gray-600 hover:text-green-500 transition-colors"
                      >
                        <ShareIcon className="w-6 h-6" />
                        <span className="text-sm font-medium">Partager</span>
                      </motion.button>
                    </div>

                    {/* Actions spéciales selon la catégorie */}
                    {post.category === 'produit' && (
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg hover:from-green-600 hover:to-emerald-600 transition-all duration-200 shadow-md hover:shadow-lg font-medium"
                      >
                        <PhoneIcon className="w-4 h-4 inline mr-2" />
                        Commander
                      </motion.button>
                    )}
                  </div>
                </motion.div>
              );
            })
          )}
        </div>

        {/* Call to Action */}
        <div className="mt-12 text-center">
          <div className="bg-gradient-to-r from-orange-500 to-blue-500 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">Rejoignez la communauté AFRIQUADIS</h3>
            <p className="text-lg mb-6 opacity-90">
              Partagez vos expériences, obtenez des conseils et découvrez les bienfaits de la médecine naturelle
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/diagnostic"
                className="px-6 py-3 bg-white text-orange-600 rounded-xl hover:bg-gray-50 transition-all duration-200 shadow-lg hover:shadow-xl font-semibold"
              >
                🩺 Faire un Diagnostic IA
              </Link>
              <Link
                href="/pharmacie"
                className="px-6 py-3 bg-white text-blue-600 rounded-xl hover:bg-gray-50 transition-all duration-200 shadow-lg hover:shadow-xl font-semibold"
              >
                💊 Voir nos Produits
              </Link>
              <a
                href="https://wa.me/22892543376"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-green-500 text-white rounded-xl hover:bg-green-600 transition-all duration-200 shadow-lg hover:shadow-xl font-semibold"
              >
                📱 Contact WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
    </AppShell>
  );
}