'use client';

import { useState, useEffect } from 'react';
import { 
  HeartIcon, 
  ChatBubbleLeftIcon, 
  ShareIcon,
  PhotoIcon,
  XMarkIcon,
  PlusIcon,
  UserIcon
} from '@heroicons/react/24/outline';
import { HeartIcon as HeartSolidIcon } from '@heroicons/react/24/solid';

interface Post {
  id: string;
  content: string;
  imageUrl?: string;
  createdAt: string;
  user: {
    id: string;
    name: string;
  };
  _count: {
    likes: number;
    comments: number;
  };
}

export default function TestSocialPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    loadPosts();
  }, []);

  const loadPosts = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/social/posts');
      const data = await response.json();

      if (response.ok) {
        setPosts(data.posts || []);
      } else {
        setError(data.error || 'Erreur lors du chargement des posts');
      }
    } catch (error) {
      setError('Erreur de connexion');
      console.error('Erreur:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-neutral-50 to-neutral-100 pt-20 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Chargement des posts...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-50 to-neutral-100 pt-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <h1 className="text-3xl font-bold text-center mb-8 bg-gradient-to-r from-orange-600 to-blue-600 bg-clip-text text-transparent">
            Test Réseaux Sociaux
          </h1>

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
              <p className="text-red-600 text-sm">{error}</p>
            </div>
          )}

          <div className="text-center mb-6">
            <button
              onClick={loadPosts}
              className="px-6 py-3 bg-gradient-to-r from-orange-500 to-blue-600 text-white rounded-lg font-semibold hover:from-orange-600 hover:to-blue-700 transition-all"
            >
              Actualiser les posts
            </button>
          </div>

          <div className="space-y-6">
            {posts.length === 0 ? (
              <div className="text-center py-12">
                <UserIcon className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                <p className="text-gray-600">Aucun post trouvé</p>
                <p className="text-sm text-gray-500 mt-2">
                  Les posts de démonstration devraient apparaître ici
                </p>
              </div>
            ) : (
              posts.map((post) => (
                <div key={post.id} className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                  {/* En-tête du post */}
                  <div className="flex items-center mb-4">
                    <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-blue-600 rounded-full flex items-center justify-center mr-3">
                      <UserIcon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{post.user.name}</p>
                      <p className="text-sm text-gray-500">{formatDate(post.createdAt)}</p>
                    </div>
                  </div>

                  {/* Contenu du post */}
                  <div className="mb-4">
                    <p className="text-gray-800 leading-relaxed">{post.content}</p>
                  </div>

                  {/* Image du post */}
                  {post.imageUrl && (
                    <div className="mb-4">
                      <img
                        src={post.imageUrl}
                        alt="Post image"
                        className="w-full rounded-lg shadow-sm"
                      />
                    </div>
                  )}

                  {/* Actions du post */}
                  <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                    <div className="flex items-center space-x-6">
                      {/* Bouton Like */}
                      <button 
                        title="Aimer ce post"
                        className="flex items-center space-x-2 text-gray-500 hover:text-orange-500 transition-colors"
                      >
                        <HeartIcon className="w-5 h-5" />
                        <span className="text-sm">{post._count.likes}</span>
                      </button>

                      {/* Bouton Commentaire */}
                      <button 
                        title="Commenter ce post"
                        className="flex items-center space-x-2 text-gray-500 hover:text-blue-500 transition-colors"
                      >
                        <ChatBubbleLeftIcon className="w-5 h-5" />
                        <span className="text-sm">{post._count.comments}</span>
                      </button>

                      {/* Bouton Partage */}
                      <button 
                        title="Partager ce post"
                        className="flex items-center space-x-2 text-gray-500 hover:text-green-500 transition-colors"
                      >
                        <ShareIcon className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Informations de débogage */}
          <div className="mt-8 bg-gray-50 rounded-lg p-4">
            <h3 className="font-semibold text-gray-800 mb-2">Informations de débogage</h3>
            <div className="text-sm text-gray-600 space-y-1">
              <p><strong>Nombre de posts chargés:</strong> {posts.length}</p>
              <p><strong>Statut de la réponse:</strong> {error ? 'Erreur' : 'Succès'}</p>
              <p><strong>Timestamp:</strong> {new Date().toLocaleString('fr-FR')}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
