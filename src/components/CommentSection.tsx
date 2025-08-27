'use client';

import { useState } from 'react';
import { 
  ChatBubbleLeftIcon,
  PaperAirplaneIcon,
  XMarkIcon,
  PencilIcon,
  TrashIcon,
  CheckIcon
} from '@heroicons/react/24/outline';

interface Comment {
  id: string;
  content: string;
  createdAt: string;
  user: {
    id: string;
    name: string;
  };
}

interface CommentSectionProps {
  postId: string;
  comments: Comment[];
  onCommentAdded: () => void;
  isAdmin?: boolean;
  onDeleteComment?: (commentId: string) => void;
  onEditComment?: (comment: Comment) => void;
  onSaveCommentEdit?: (commentId: string, content: string) => void;
  editingComment?: string | null;
  editCommentContent?: string;
  onEditCommentContentChange?: (content: string) => void;
}

export default function CommentSection({ 
  postId, 
  comments, 
  onCommentAdded,
  isAdmin = false,
  onDeleteComment,
  onEditComment,
  onSaveCommentEdit,
  editingComment,
  editCommentContent = '',
  onEditCommentContentChange
}: CommentSectionProps) {
  const [showComments, setShowComments] = useState(false);
  const [newComment, setNewComment] = useState('');
  const [posting, setPosting] = useState(false);

  const handleSubmitComment = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!newComment.trim()) return;
    
    setPosting(true);
    
    try {
      const token = localStorage.getItem('auth-token');
      const response = await fetch(`/api/social/posts/${postId}/comments`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          content: newComment.trim()
        })
      });
      
      if (response.ok) {
        setNewComment('');
        onCommentAdded();
      }
    } catch (error) {
      console.error('Erreur lors de l\'ajout du commentaire:', error);
    } finally {
      setPosting(false);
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

  return (
    <div>
      {/* Bouton pour ouvrir/fermer les commentaires */}
      <button
        onClick={() => setShowComments(!showComments)}
        className="flex items-center space-x-2 text-gray-600 hover:text-blue-500 transition-colors"
      >
        <ChatBubbleLeftIcon className="w-6 h-6" />
        <span className="text-sm font-medium">
          {comments.length} commentaire{comments.length !== 1 ? 's' : ''}
        </span>
      </button>

      {/* Section des commentaires */}
      {showComments && (
        <div className="mt-4 pt-4 border-t border-gray-100">
          {/* Formulaire de commentaire */}
          <form onSubmit={handleSubmitComment} className="mb-4">
            <div className="flex space-x-3">
              <div className="flex-1">
                <input
                  type="text"
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder="Ajouter un commentaire..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  disabled={posting}
                />
              </div>
              <button
                type="submit"
                disabled={posting || !newComment.trim()}
                className="px-4 py-2 bg-gradient-to-r from-orange-500 to-blue-500 text-white rounded-xl hover:from-orange-600 hover:to-blue-600 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {posting ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <PaperAirplaneIcon className="w-5 h-5" />
                )}
              </button>
            </div>
          </form>

          {/* Liste des commentaires */}
          <div className="space-y-3 max-h-64 overflow-y-auto">
            {comments.length === 0 ? (
              <p className="text-gray-500 text-center py-4">
                Aucun commentaire pour le moment. Soyez le premier à commenter !
              </p>
            ) : (
              comments.map((comment) => (
                <div key={comment.id} className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-orange-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-sm font-bold">
                      {comment.user.name.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <div className="flex-1">
                    <div className="bg-gray-50 rounded-xl p-3">
                      <div className="flex items-center justify-between mb-1">
                        <p className="text-sm font-medium text-gray-900">
                          {comment.user.name}
                        </p>
                        {isAdmin && (
                          <div className="flex items-center space-x-1">
                            <button
                              onClick={() => onEditComment?.(comment)}
                              className="p-1 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors"
                              title="Modifier le commentaire"
                            >
                              <PencilIcon className="w-3 h-3" />
                            </button>
                            <button
                              onClick={() => onDeleteComment?.(comment.id)}
                              className="p-1 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
                              title="Supprimer le commentaire"
                            >
                              <TrashIcon className="w-3 h-3" />
                            </button>
                          </div>
                        )}
                      </div>
                      
                      {editingComment === comment.id ? (
                        <div className="space-y-2">
                          <textarea
                            value={editCommentContent}
                            onChange={(e) => onEditCommentContentChange?.(e.target.value)}
                            className="w-full p-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent resize-none"
                            rows={2}
                          />
                          <div className="flex justify-end space-x-2">
                            <button
                              onClick={() => onEditComment?.(comment)}
                              className="px-3 py-1 text-xs text-gray-600 hover:text-gray-800 transition-colors"
                            >
                              Annuler
                            </button>
                            <button
                              onClick={() => onSaveCommentEdit?.(comment.id, editCommentContent)}
                              className="px-3 py-1 text-xs bg-gradient-to-r from-orange-500 to-blue-500 text-white rounded-lg hover:from-orange-600 hover:to-blue-600 transition-all duration-200"
                            >
                              <CheckIcon className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      ) : (
                        <p className="text-sm text-gray-700">
                          {comment.content}
                        </p>
                      )}
                    </div>
                    <p className="text-xs text-gray-500 mt-1">
                      {formatTimeAgo(comment.createdAt)}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
