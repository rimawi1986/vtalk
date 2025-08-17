import React, { useState } from 'react';
import { Video, Mic, Send, Play, Volume2, Smile } from 'lucide-react';
import { useTranslation } from '../../hooks/useTranslation';
import { Post, User, Comment } from '../../types';

interface CommentSectionProps {
  post: Post;
  currentUser: User;
}

export function CommentSection({ post, currentUser }: CommentSectionProps) {
  const { t } = useTranslation();
  const [symbols, setSymbols] = useState('');
  const [mediaType, setMediaType] = useState<'video' | 'audio'>('video');
  const [isRecording, setIsRecording] = useState(false);
  const [hasRecording, setHasRecording] = useState(false);

  const handleSymbolsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Allow emojis and symbols only
    const value = e.target.value;
    setSymbols(value);
  };

  const startRecording = () => {
    setIsRecording(true);
    setTimeout(() => {
      setIsRecording(false);
      setHasRecording(true);
    }, 3000);
  };

  const handleSubmit = () => {
    if (!hasRecording) return;
    
    // In a real app, this would add the comment
    setSymbols('');
    setHasRecording(false);
  };

  const commonEmojis = ['😊', '😍', '🤔', '👍', '❤️', '😂', '🔥', '✨', '👏', '🎉'];

  return (
    <div className="border-t border-gray-100 p-6">
      {/* Existing Comments */}
      {post.comments.length > 0 && (
        <div className="space-y-4 mb-6">
          {post.comments.map(comment => (
            <div key={comment.id} className="flex space-x-3">
              <img
                src={comment.author.avatar}
                alt={comment.author.name}
                className="w-8 h-8 rounded-full object-cover"
              />
              <div className="flex-1">
                <div className="bg-gray-100 rounded-lg p-3">
                  <p className="font-medium text-sm text-gray-800">{comment.author.name}</p>
                  {comment.content.symbols && (
                    <p className="text-lg mt-1">{comment.content.symbols}</p>
                  )}
                  <div className="flex items-center space-x-2 mt-2">
                    <div className="p-1 bg-gray-200 rounded">
                      {comment.content.mediaType === 'video' ? (
                        <Play className="w-4 h-4 text-gray-600" />
                      ) : (
                        <Volume2 className="w-4 h-4 text-gray-600" />
                      )}
                    </div>
                    <span className="text-xs text-gray-500">
                      {comment.content.mediaType} comment
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add Comment */}
      <div className="space-y-4">
        <div className="flex items-center space-x-3">
          <img
            src={currentUser.avatar}
            alt={currentUser.name}
            className="w-8 h-8 rounded-full object-cover"
          />
          <div className="flex-1">
            <input
              type="text"
             placeholder={t('addSymbols')}
              value={symbols}
              onChange={handleSymbolsChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Quick Emojis */}
        <div className="flex items-center space-x-2 ml-11">
          <Smile className="w-4 h-4 text-gray-400" />
          {commonEmojis.map(emoji => (
            <button
              key={emoji}
              onClick={() => setSymbols(prev => prev + emoji)}
              className="text-lg hover:bg-gray-100 rounded p-1 transition-colors"
            >
              {emoji}
            </button>
          ))}
        </div>

        {/* Media Type Selection */}
        <div className="flex items-center space-x-4 ml-11">
          <div className="flex bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setMediaType('video')}
              className={`flex items-center space-x-1 px-3 py-1 rounded-md transition-colors text-sm ${
                mediaType === 'video' ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-gray-200'
              }`}
            >
              <Video className="w-3 h-3" />
              <span>{t('video')}</span>
            </button>
            <button
              onClick={() => setMediaType('audio')}
              className={`flex items-center space-x-1 px-3 py-1 rounded-md transition-colors text-sm ${
                mediaType === 'audio' ? 'bg-purple-600 text-white' : 'text-gray-600 hover:bg-gray-200'
              }`}
            >
              <Mic className="w-3 h-3" />
              <span>{t('audio')}</span>
            </button>
          </div>

          <button
            onClick={startRecording}
            disabled={isRecording}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all duration-200 text-sm ${
              isRecording
                ? 'bg-red-100 text-red-700 cursor-not-allowed'
                : hasRecording
                ? 'bg-green-100 text-green-700'
                : mediaType === 'video'
                ? 'bg-blue-100 text-blue-700 hover:bg-blue-200'
                : 'bg-purple-100 text-purple-700 hover:bg-purple-200'
            }`}
          >
            {mediaType === 'video' ? <Video className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
            <span>
              {isRecording
                ? `${t('recording')}...`
                : hasRecording
                ? t('recorded')
                : t('record')
              }
            </span>
          </button>

          <button
            onClick={handleSubmit}
            disabled={!hasRecording}
            className="flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-lg font-medium hover:from-blue-700 hover:to-purple-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed text-sm"
          >
            <Send className="w-4 h-4" />
            <span>{t('comment')}</span>
          </button>
        </div>
      </div>
    </div>
  );
}