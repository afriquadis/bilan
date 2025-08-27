'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { 
  HeartIcon, 
  ChatBubbleLeftIcon, 
  ShareIcon,
  PhotoIcon,
  XMarkIcon,
  PlusIcon,
  UserIcon,
  PencilIcon,
  TrashIcon,
  CheckIcon
} from '@heroicons/react/24/outline';

import { HeartIcon as HeartSolidIcon } from '@heroicons/react/24/solid';
import CommentSection from '@/components/CommentSection';

interface User {
  id: string;
  name: string;
  email: string;
  profileImage?: string;
}

interface Post {
  id: string;
  content: string;
  imageUrl?: string;
  createdAt: string;
  user: {
    id: string;
    name: string;
  };
  likes: Array<{
    id: string;
    userId: string;
  }>;
  comments: Array<{
    id: string;
    content: string;
    createdAt: string;
    user: {
      id: string;
      name: string;
    };
  }>;
  _count: {
    likes: number;
    comments: number;
  };
}

export default function SessionPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [posts, setPosts] = useState<Post[]>([]);
  const [newPostContent, setNewPostContent] = useState('');
  const [newPostImage, setNewPostImage] = useState<File | null>(null);
  const [newPostImageUrl, setNewPostImageUrl] = useState<string>('');
  const [uploadingImage, setUploadingImage] = useState(false);
  const [showCreatePost, setShowCreatePost] = useState(false);
  const [posting, setPosting] = useState(false);
  const [editingPost, setEditingPost] = useState<string | null>(null);
  const [editingComment, setEditingComment] = useState<string | null>(null);
  const [editPostContent, setEditPostContent] = useState('');
  const [editCommentContent, setEditCommentContent] = useState('');

  useEffect(() => {
    checkAuth();
    loadPosts();
  }, []);

  const checkAuth = async () => {
    try {
      const response = await fetch('/api/auth/me');
      const data = await response.json();
      
      if (!response.ok || !data.user) {
        router.push('/');
        return;
      }
      
      setUser(data.user);
    } catch (error) {
      console.error('Erreur de vérification auth:', error);
      router.push('/');
    } finally {
      setLoading(false);
    }
  };

  const loadPosts = async () => {
    try {
      const token = localStorage.getItem('auth-token');
      const response = await fetch('/api/social/posts', {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      
      if (response.ok) {
        const data = await response.json();
        setPosts(data.posts || []);
      }
    } catch (error) {
      console.error('Erreur lors du chargement des posts:', error);
    }
  };

  const handleImageUpload = async (file: File) => {
    setUploadingImage(true);
    
    try {
      const token = localStorage.getItem('auth-token');
      const formData = new FormData();
      formData.append('file', file);
      
      const response = await fetch('/api/upload', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        },
        body: formData
      });
      
      if (response.ok) {
        const data = await response.json();
        setNewPostImageUrl(data.imageUrl);
        return data.imageUrl;
      } else {
        throw new Error('Erreur lors de l\'upload');
      }
    } catch (error) {
      console.error('Erreur lors de l\'upload de l\'image:', error);
      alert('Erreur lors de l\'upload de l\'image');
      return null;
    } finally {
      setUploadingImage(false);
    }
  };

  const handleCreatePost = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!newPostContent.trim()) return;
    
    setPosting(true);
    
    try {
      const token = localStorage.getItem('auth-token');
      
      // Si une image est sélectionnée, l'uploader d'abord
      let imageUrl = newPostImageUrl;
      if (newPostImage && !newPostImageUrl) {
        imageUrl = await handleImageUpload(newPostImage);
        if (!imageUrl) {
          setPosting(false);
          return;
        }
      }
      
      const response = await fetch('/api/social/posts', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          content: newPostContent,
          imageUrl: imageUrl
        })
      });
      
      if (response.ok) {
        setNewPostContent('');
        setNewPostImage(null);
        setNewPostImageUrl('');
        setShowCreatePost(false);
        loadPosts();
      }
    } catch (error) {
      console.error('Erreur lors de la création du post:', error);
    } finally {
      setPosting(false);
    }
  };

  const handleLike = async (postId: string) => {
    try {
      const token = localStorage.getItem('auth-token');
      const response = await fetch(`/api/social/posts/${postId}/like`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      
      if (response.ok) {
        loadPosts();
      }
    } catch (error) {
      console.error('Erreur lors du like:', error);
    }
  };

  // Fonctions admin
  const handleDeletePost = async (postId: string) => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer ce post ?')) return;
    
    try {
      const token = localStorage.getItem('auth-token');
      const response = await fetch(`/api/admin/social/posts/${postId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      
      if (response.ok) {
        loadPosts();
        alert('Post supprimé avec succès');
      } else {
        alert('Erreur lors de la suppression du post');
      }
    } catch (error) {
      console.error('Erreur lors de la suppression du post:', error);
      alert('Erreur lors de la suppression du post');
    }
  };

  const handleEditPost = (post: Post) => {
    setEditingPost(post.id);
    setEditPostContent(post.content);
  };

  const handleSavePostEdit = async (postId: string) => {
    try {
      const token = localStorage.getItem('auth-token');
      const response = await fetch(`/api/admin/social/posts/${postId}`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          content: editPostContent
        })
      });
      
      if (response.ok) {
        setEditingPost(null);
        setEditPostContent('');
        loadPosts();
        alert('Post modifié avec succès');
      } else {
        alert('Erreur lors de la modification du post');
      }
    } catch (error) {
      console.error('Erreur lors de la modification du post:', error);
      alert('Erreur lors de la modification du post');
    }
  };

  const handleDeleteComment = async (commentId: string) => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer ce commentaire ?')) return;
    
    try {
      const token = localStorage.getItem('auth-token');
      const response = await fetch(`/api/admin/social/comments/${commentId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      
      if (response.ok) {
        loadPosts();
        alert('Commentaire supprimé avec succès');
      } else {
        alert('Erreur lors de la suppression du commentaire');
      }
    } catch (error) {
      console.error('Erreur lors de la suppression du commentaire:', error);
      alert('Erreur lors de la suppression du commentaire');
    }
  };

  const handleEditComment = (comment: any) => {
    setEditingComment(comment.id);
    setEditCommentContent(comment.content);
  };

  const handleSaveCommentEdit = async (commentId: string, content: string) => {
    try {
      const token = localStorage.getItem('auth-token');
      const response = await fetch(`/api/admin/social/comments/${commentId}`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          content: content
        })
      });
      
      if (response.ok) {
        setEditingComment(null);
        setEditCommentContent('');
        loadPosts();
        alert('Commentaire modifié avec succès');
      } else {
        alert('Erreur lors de la modification du commentaire');
      }
    } catch (error) {
      console.error('Erreur lors de la modification du commentaire:', error);
      alert('Erreur lors de la modification du commentaire');
    }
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

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-blue-50 to-orange-100 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Chargement...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-blue-50 to-orange-100">
      {/* Header */}
      <header className="bg-white/95 backdrop-blur-xl shadow-xl border-b border-white/60 sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center space-x-4">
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
                  <p className="text-sm text-gray-600 font-medium">Réseau social communautaire</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full overflow-hidden bg-gradient-to-br from-orange-500 to-blue-500 flex items-center justify-center shadow-lg">
                  {user.profileImage ? (
                    <img
                      src={user.profileImage}
                      alt="Photo de profil"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <UserIcon className="w-6 h-6 text-white" />
                  )}
                </div>
                <span className="text-sm text-gray-600 font-medium">
                  Bonjour, {user.name?.split(' ')[0] || 'Utilisateur'}
                </span>
              </div>
              <button
                onClick={() => router.push('/dashboard')}
                className="px-6 py-3 bg-gradient-to-r from-orange-500 to-blue-500 text-white rounded-xl hover:from-orange-600 hover:to-blue-600 transition-all duration-200 shadow-lg hover:shadow-xl font-medium"
              >
                Retour au Dashboard
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Create Post Button */}
        <div className="mb-8">
          <button
            onClick={() => setShowCreatePost(true)}
            className="w-full bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-200 border border-white/60 text-left"
          >
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-blue-500 rounded-full flex items-center justify-center">
                <PlusIcon className="w-6 h-6 text-white" />
              </div>
              <span className="text-gray-500 text-lg">Partagez quelque chose avec la communauté...</span>
            </div>
          </button>
        </div>

        {/* Create Post Modal */}
        {showCreatePost && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-blue-600">
                  Créer une publication
                </h2>
                <button
                  onClick={() => setShowCreatePost(false)}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <XMarkIcon className="w-6 h-6" />
                </button>
              </div>

              <form onSubmit={handleCreatePost} className="space-y-4">
                <div>
                  <textarea
                    value={newPostContent}
                    onChange={(e) => setNewPostContent(e.target.value)}
                    placeholder="Que voulez-vous partager avec la communauté AFRIQUADIS ?"
                    className="w-full p-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent resize-none"
                    rows={4}
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Ajouter une image (optionnel)
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setNewPostImage(e.target.files?.[0] || null)}
                    className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  />
                  
                  {/* Aperçu de l'image sélectionnée */}
                  {newPostImage && (
                    <div className="mt-3">
                      <p className="text-sm text-gray-600 mb-2">Aperçu de l'image :</p>
                      <div className="relative">
                        <img
                          src={URL.createObjectURL(newPostImage)}
                          alt="Aperçu"
                          className="w-full max-w-md h-48 object-cover rounded-xl border border-gray-200"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            setNewPostImage(null);
                            setNewPostImageUrl('');
                          }}
                          className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 transition-colors"
                        >
                          <XMarkIcon className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  )}
                  
                  {/* Aperçu de l'image uploadée */}
                  {newPostImageUrl && (
                    <div className="mt-3">
                      <p className="text-sm text-gray-600 mb-2">Image uploadée :</p>
                      <div className="relative">
                        <img
                          src={newPostImageUrl}
                          alt="Image uploadée"
                          className="w-full max-w-md h-48 object-cover rounded-xl border border-gray-200"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            setNewPostImageUrl('');
                          }}
                          className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 transition-colors"
                        >
                          <XMarkIcon className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  )}
                  
                  {uploadingImage && (
                    <div className="mt-3 text-center">
                      <div className="inline-flex items-center space-x-2 text-orange-600">
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-orange-600"></div>
                        <span className="text-sm">Upload en cours...</span>
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex justify-end space-x-3">
                  <button
                    type="button"
                    onClick={() => setShowCreatePost(false)}
                    className="px-6 py-2 text-gray-600 hover:text-gray-800 transition-colors"
                  >
                    Annuler
                  </button>
                  <button
                    type="submit"
                    disabled={posting || !newPostContent.trim()}
                    className="px-6 py-2 bg-gradient-to-r from-orange-500 to-blue-500 text-white rounded-xl hover:from-orange-600 hover:to-blue-600 transition-all duration-200 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {posting ? 'Publication...' : 'Publier'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Posts Feed */}
        <div className="space-y-6">
          {posts.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-24 h-24 bg-gradient-to-br from-orange-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <PhotoIcon className="w-12 h-12 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-700 mb-2">
                Aucune publication pour le moment
              </h3>
              <p className="text-gray-500 mb-6">
                Soyez le premier à partager quelque chose avec la communauté AFRIQUADIS !
              </p>
              <button
                onClick={() => setShowCreatePost(true)}
                className="px-6 py-3 bg-gradient-to-r from-orange-500 to-blue-500 text-white rounded-xl hover:from-orange-600 hover:to-blue-600 transition-all duration-200 shadow-lg hover:shadow-xl"
              >
                Créer la première publication
              </button>
            </div>
          ) : (
            posts.map((post) => (
              <div key={post.id} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-200 border border-white/60">
                {/* Post Header */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-blue-500 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">
                        {post.user.name.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{post.user.name}</h3>
                      <p className="text-sm text-gray-500">{formatTimeAgo(post.createdAt)}</p>
                    </div>
                  </div>
                  
                  {/* Boutons Admin */}
                  {user?.isAdmin && (
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleEditPost(post)}
                        className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-colors"
                        title="Modifier le post"
                      >
                        <PencilIcon className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeletePost(post.id)}
                        className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-full transition-colors"
                        title="Supprimer le post"
                      >
                        <TrashIcon className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>

                {/* Post Content */}
                <div className="mb-4">
                  {editingPost === post.id ? (
                    <div className="space-y-3">
                      <textarea
                        value={editPostContent}
                        onChange={(e) => setEditPostContent(e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent resize-none"
                        rows={3}
                      />
                      <div className="flex justify-end space-x-2">
                        <button
                          onClick={() => {
                            setEditingPost(null);
                            setEditPostContent('');
                          }}
                          className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
                        >
                          Annuler
                        </button>
                        <button
                          onClick={() => handleSavePostEdit(post.id)}
                          className="px-4 py-2 bg-gradient-to-r from-orange-500 to-blue-500 text-white rounded-xl hover:from-orange-600 hover:to-blue-600 transition-all duration-200"
                        >
                          <CheckIcon className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <p className="text-gray-800 leading-relaxed whitespace-pre-wrap">
                        {post.content}
                      </p>
                      {post.imageUrl && (
                        <div className="mt-4">
                          <img
                            src={post.imageUrl}
                            alt="Post image"
                            className="w-full max-w-md rounded-xl shadow-md"
                          />
                        </div>
                      )}
                    </>
                  )}
                </div>

                {/* Post Actions */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <div className="flex items-center space-x-6">
                    <button
                      onClick={() => handleLike(post.id)}
                      className="flex items-center space-x-2 text-gray-600 hover:text-orange-500 transition-colors"
                    >
                      {post.likes.some(like => like.userId === user.id) ? (
                        <HeartSolidIcon className="w-6 h-6 text-orange-500" />
                      ) : (
                        <HeartIcon className="w-6 h-6" />
                      )}
                      <span className="text-sm font-medium">
                        {post._count.likes}
                      </span>
                    </button>

                    <CommentSection 
                      postId={post.id}
                      comments={post.comments}
                      onCommentAdded={loadPosts}
                      isAdmin={user?.isAdmin}
                      onDeleteComment={handleDeleteComment}
                      onEditComment={handleEditComment}
                      onSaveCommentEdit={handleSaveCommentEdit}
                      editingComment={editingComment}
                      editCommentContent={editCommentContent}
                      onEditCommentContentChange={setEditCommentContent}
                    />

                    <button className="flex items-center space-x-2 text-gray-600 hover:text-green-500 transition-colors">
                      <ShareIcon className="w-6 h-6" />
                      <span className="text-sm font-medium">Partager</span>
                    </button>
                  </div>
                </div>


              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
