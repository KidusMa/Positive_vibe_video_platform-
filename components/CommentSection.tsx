import React, { useState } from 'react';
import { analyzeCommentSentiment } from '../services/geminiService';
import { CloseIcon, SendIcon } from '../constants';
import type { Video, Comment } from '../types';

interface CommentSectionProps {
  video: Video;
  onClose: () => void;
  onUpdateComments: (newComments: Comment[]) => void;
}

const CommentSection: React.FC<CommentSectionProps> = ({ video, onClose, onUpdateComments }) => {
  const [newComment, setNewComment] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    setIsLoading(true);
    setError(null);

    try {
      const sentiment = await analyzeCommentSentiment(newComment);
      if (sentiment === 'Positive') {
        const commentToAdd: Comment = {
          id: Date.now(),
          user: { username: '@currentUser', avatarUrl: 'https://picsum.photos/id/1/100/100' },
          text: newComment,
          timestamp: 'Just now',
        };
        onUpdateComments([...video.comments, commentToAdd]);
        setNewComment('');
      } else {
        setError('Only positive comments are allowed. Please be more encouraging!');
      }
    } catch (apiError) {
      console.error('Error analyzing comment:', apiError);
      setError('Could not submit comment. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div 
      className="absolute inset-0 bg-black/50 z-20 flex justify-center items-end"
      onClick={onClose}
    >
      <div 
        className="bg-zinc-800 text-white w-full h-[60%] rounded-t-2xl flex flex-col animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="p-4 border-b border-zinc-700 flex justify-between items-center">
          <h2 className="font-bold text-lg">{video.comments.length} Comments</h2>
          <button onClick={onClose} className="p-1 rounded-full hover:bg-zinc-700">
            <CloseIcon className="w-6 h-6" />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {video.comments.length === 0 ? (
             <p className="text-zinc-400 text-center mt-8">Be the first to spread some positivity!</p>
          ) : (
            video.comments.map((comment) => (
                <div key={comment.id} className="flex items-start space-x-3">
                <img src={comment.user.avatarUrl} alt={comment.user.username} className="w-9 h-9 rounded-full" />
                <div className="flex-1">
                    <p className="text-xs text-zinc-400">{comment.user.username}</p>
                    <p className="text-sm">{comment.text}</p>
                    <p className="text-xs text-zinc-500 mt-1">{comment.timestamp}</p>
                </div>
                </div>
            ))
          )}
        </div>

        <div className="p-4 border-t border-zinc-700">
            {error && <p className="text-red-400 text-sm mb-2">{error}</p>}
            <form onSubmit={handleSubmit} className="flex items-center space-x-2">
            <input
                type="text"
                value={newComment}
                onChange={(e) => {
                    setNewComment(e.target.value);
                    if(error) setError(null);
                }}
                placeholder="Add a positive comment..."
                className="flex-1 bg-zinc-700 rounded-full px-4 py-2 text-white placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-pink-500"
                disabled={isLoading}
            />
            <button
                type="submit"
                className="bg-pink-600 rounded-full p-2.5 disabled:bg-pink-800 disabled:cursor-not-allowed hover:bg-pink-500 transition-colors"
                disabled={isLoading || !newComment.trim()}
            >
                {isLoading ? (
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                ) : (
                    <SendIcon className="w-5 h-5 text-white" />
                )}
            </button>
            </form>
        </div>
      </div>
    </div>
  );
};

export default CommentSection;