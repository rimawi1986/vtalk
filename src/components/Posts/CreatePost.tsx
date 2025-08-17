import React, { useState } from 'react';
import { Video, Mic, Send } from 'lucide-react';
import { useTranslation } from '../../hooks/useTranslation';
import { User, Post } from '../../types';

interface CreatePostProps {
  currentUser: User;
  onCreatePost: (post: Omit<Post, 'id' | 'timestamp' | 'likes' | 'comments'>) => void;
}

export function CreatePost({ currentUser, onCreatePost }: CreatePostProps) {
  const { t } = useTranslation();
  const [text, setText] = useState('');
  const [mediaType, setMediaType] = useState<'video' | 'audio'>('video');
  const [isRecording, setIsRecording] = useState(false);
  const [hasRecording, setHasRecording] = useState(false);

  const handleTextChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const words = e.target.value.trim().split(/\s+/);
    if (words.length <= 3 || e.target.value === '') {
      setText(e.target.value);
    }
  };

  const startRecording = () => {
    setIsRecording(true);
    // Simulate recording
    setTimeout(() => {
      setIsRecording(false);
      setHasRecording(true);
    }, 3000);
  };

  const handleSubmit = () => {
    if (!hasRecording || !text.trim()) return;

    const words = text.trim().split(/\s+/);
    if (words.length > 3) return;

    onCreatePost({
      author: currentUser,
      content: {
        text: text.trim(),
        mediaType,
        mediaUrl: `${mediaType}-${Date.now()}`
      },
      language: currentUser.language,
      country: currentUser.country
    });

    setText('');
    setHasRecording(false);
  };

  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;

  return (
    <div className="bg-white rounded-xl shadow-sm border p-6">
      <div className="flex items-center space-x-4 mb-4">
        <img
          src={currentUser.avatar}
          alt={currentUser.name}
          className="w-12 h-12 rounded-full object-cover"
        />
        <div className="flex-1">
          <input
            type="text"
            placeholder={t('shareThoughts')}
            value={text}
            onChange={handleTextChange}
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <p className="text-xs text-gray-500 mt-1">
            {wordCount}/3 {t('wordsLimit')} {wordCount > 3 && <span className="text-red-500">- {t('tooManyWords')}</span>}
          </p>
        </div>
      </div>

      <div className="flex items-center space-x-4 mb-4">
        <div className="flex bg-gray-100 rounded-lg p-1">
          <button
            onClick={() => setMediaType('video')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-md transition-colors ${
              mediaType === 'video' ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-gray-200'
            }`}
          >
            <Video className="w-4 h-4" />
            <span>{t('video')}</span>
          </button>
          <button
            onClick={() => setMediaType('audio')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-md transition-colors ${
              mediaType === 'audio' ? 'bg-purple-600 text-white' : 'text-gray-600 hover:bg-gray-200'
            }`}
          >
            <Mic className="w-4 h-4" />
            <span>{t('audio')}</span>
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <button
          onClick={startRecording}
          disabled={isRecording}
          className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
            isRecording
              ? 'bg-red-100 text-red-700 cursor-not-allowed'
              : hasRecording
              ? 'bg-green-100 text-green-700'
              : mediaType === 'video'
              ? 'bg-blue-100 text-blue-700 hover:bg-blue-200'
              : 'bg-purple-100 text-purple-700 hover:bg-purple-200'
          }`}
        >
          {mediaType === 'video' ? <Video className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
          <span>
            {isRecording
              ? `${t('recording')} ${t(mediaType as keyof typeof t)}...`
              : hasRecording
              ? `${t(mediaType as keyof typeof t)} ${t('recorded')}`
              : `${t('record')} ${t(mediaType as keyof typeof t)}`
            }
          </span>
        </button>

        <button
          onClick={handleSubmit}
          disabled={!hasRecording || !text.trim() || wordCount > 3}
          className="flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-lg font-medium hover:from-blue-700 hover:to-purple-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Send className="w-5 h-5" />
          <span>{t('share')}</span>
        </button>
      </div>
    </div>
  );
}