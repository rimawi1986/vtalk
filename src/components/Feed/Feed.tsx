import React from 'react';
import { useTranslation } from '../../hooks/useTranslation';
import { PostCard } from './PostCard';
import { Post, User } from '../../types';

interface FeedProps {
  posts: Post[];
  currentUser: User;
}

export function Feed({ posts, currentUser }: FeedProps) {
  const { t } = useTranslation();

  if (posts.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-sm border p-12 text-center">
        <p className="text-gray-500 text-lg">{t('noPostsMatch')}</p>
        <p className="text-gray-400 text-sm mt-2">{t('tryAdjusting')}</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {posts.map(post => (
        <PostCard key={post.id} post={post} currentUser={currentUser} />
      ))}
    </div>
  );
}