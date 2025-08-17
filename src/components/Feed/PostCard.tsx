import React, { useState } from 'react';
import { Heart, MessageCircle, Share, Play, Volume2 } from 'lucide-react';
import { useTranslation } from '../../hooks/useTranslation';
import { Post, User } from '../../types';
import { CommentSection } from './CommentSection';

interface PostCardProps {
  post: Post;
  currentUser: User;
}

export function PostCard({ post, currentUser }: PostCardProps) {
  const { t } = useTranslation();
  const [showComments, setShowComments] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const formatTimeAgo = (date: Date) => {
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return t('justNow');
    if (diffInHours < 24) return `${diffInHours}${t('hoursAgo')}`;
    return `${Math.floor(diffInHours / 24)}${t('daysAgo')}`;
  };

  const handleMediaClick = () => {
    setIsPlaying(!isPlaying);
    // Simulate media playback
    if (!isPlaying) {
      setTimeout(() => setIsPlaying(false), 5000);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
      <div className="p-6">
        {/* Post Header */}
        <div className="flex items-center space-x-3 mb-4">
          <img
            src={post.author.avatar}
            alt={post.author.name}
            className="w-12 h-12 rounded-full object-cover"
          />
          <div className="flex-1">
            <h3 className="font-semibold text-gray-800">{post.author.name}</h3>
            <p className="text-sm text-gray-500">
              {post.author.country} • {formatTimeAgo(post.timestamp)}
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">
              {post.language}
            </span>
            <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
              {post.country}
            </span>
          </div>
        </div>

        {/* Post Content */}
        <div className="mb-4">
          <p className="text-lg font-medium text-gray-800 mb-4">{post.content.text}</p>
          
          {/* Media Player */}
          <div 
            onClick={handleMediaClick}
            className="relative bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl p-8 cursor-pointer group hover:from-gray-200 hover:to-gray-300 transition-all duration-200"
          >
            <div className="flex flex-col items-center space-y-4">
              <div className={`p-4 rounded-full transition-all duration-200 ${
                isPlaying 
                  ? 'bg-green-500 text-white animate-pulse' 
                  : post.content.mediaType === 'video'
                  ? 'bg-blue-500 text-white group-hover:bg-blue-600'
                  : 'bg-purple-500 text-white group-hover:bg-purple-600'
              }`}>
                {post.content.mediaType === 'video' ? (
                  <Play className="w-8 h-8" />
                ) : (
                  <Volume2 className="w-8 h-8" />
                )}
              </div>
              <div className="text-center">
                <p className="font-medium text-gray-700">
                  {isPlaying ? t('playing') : `${t('clickToPlay')} ${t(post.content.mediaType as keyof typeof t)}`}
                </p>
                <p className="text-sm text-gray-500 mt-1">
                  {post.content.mediaType === 'video' ? t('videoContent') : t('audioContent')}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Post Actions */}
        <div className="flex items-center space-x-6 pt-4 border-t border-gray-100">
          <button
            onClick={() => setIsLiked(!isLiked)}
            className={`flex items-center space-x-2 transition-colors ${
              isLiked ? 'text-red-500' : 'text-gray-600 hover:text-red-500'
            }`}
          >
            <Heart className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`} />
            <span>{post.likes + (isLiked ? 1 : 0)}</span>
          </button>

          <button
            onClick={() => setShowComments(!showComments)}
            className="flex items-center space-x-2 text-gray-600 hover:text-blue-500 transition-colors"
          >
            <MessageCircle className="w-5 h-5" />
            <span>{post.comments.length}</span>
          </button>

          <button className="flex items-center space-x-2 text-gray-600 hover:text-green-500 transition-colors">
            <Share className="w-5 h-5" />
            <span>{t('share')}</span>
          </button>
        </div>
      </div>

      {/* Comments Section */}
      {showComments && (
        <CommentSection post={post} currentUser={currentUser} />
      )}
    </div>
  );
}