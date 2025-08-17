import React, { useState } from 'react';
import { X, Search, Video, Mic, Send, Play, Volume2 } from 'lucide-react';
import { useTranslation } from '../../hooks/useTranslation';
import { User, Conversation } from '../../types';

interface MessagingPanelProps {
  currentUser: User;
  onClose: () => void;
}

export function MessagingPanel({ currentUser, onClose }: MessagingPanelProps) {
  const { t } = useTranslation();
  const [selectedConversation, setSelectedConversation] = useState<string | null>(null);
  const [mediaType, setMediaType] = useState<'video' | 'audio'>('video');
  const [isRecording, setIsRecording] = useState(false);
  const [hasRecording, setHasRecording] = useState(false);

  // Sample conversations
  const conversations: Conversation[] = [
    {
      id: '1',
      participants: [
        currentUser,
        {
          id: '2',
          name: 'Alex Kim',
          avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=50&h=50&fit=crop',
          country: 'South Korea',
          language: 'Korean'
        }
      ],
      messages: [
        {
          id: '1',
          sender: {
            id: '2',
            name: 'Alex Kim',
            avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=50&h=50&fit=crop',
            country: 'South Korea',
            language: 'Korean'
          },
          recipient: currentUser,
          content: {
            mediaType: 'video',
            mediaUrl: 'sample-video-msg'
          },
          timestamp: new Date(Date.now() - 1800000),
          read: true
        }
      ]
    },
    {
      id: '2',
      participants: [
        currentUser,
        {
          id: '3',
          name: 'Emma Johnson',
          avatar: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=50&h=50&fit=crop',
          country: 'United Kingdom',
          language: 'English'
        }
      ],
      messages: [
        {
          id: '2',
          sender: {
            id: '3',
            name: 'Emma Johnson',
            avatar: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=50&h=50&fit=crop',
            country: 'United Kingdom',
            language: 'English'
          },
          recipient: currentUser,
          content: {
            mediaType: 'audio',
            mediaUrl: 'sample-audio-msg'
          },
          timestamp: new Date(Date.now() - 3600000),
          read: false
        }
      ]
    }
  ];

  const startRecording = () => {
    setIsRecording(true);
    setTimeout(() => {
      setIsRecording(false);
      setHasRecording(true);
    }, 3000);
  };

  const sendMessage = () => {
    if (!hasRecording) return;
    setHasRecording(false);
  };

  const selectedConv = conversations.find(c => c.id === selectedConversation);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-4xl h-[600px] flex overflow-hidden">
        {/* Conversations List */}
        <div className="w-1/3 border-r border-gray-200 flex flex-col">
          <div className="p-4 border-b border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-800">{t('messages')}</h3>
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder={t('searchConversations')}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto">
            {conversations.map(conversation => {
              const otherParticipant = conversation.participants.find(p => p.id !== currentUser.id);
              if (!otherParticipant) return null;

              return (
                <button
                  key={conversation.id}
                  onClick={() => setSelectedConversation(conversation.id)}
                  className={`w-full p-4 text-left hover:bg-gray-50 transition-colors ${
                    selectedConversation === conversation.id ? 'bg-blue-50 border-r-2 border-blue-500' : ''
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className="relative">
                      <img
                        src={otherParticipant.avatar}
                        alt={otherParticipant.name}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                      {conversation.messages.some(m => !m.read && m.sender.id !== currentUser.id) && (
                        <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-gray-800 truncate">{otherParticipant.name}</p>
                      <p className="text-sm text-gray-500">
                        {t(conversation.messages[0]?.content.mediaType as keyof typeof t)} {t('message')}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 flex flex-col">
          {selectedConv ? (
            <>
              {/* Chat Header */}
              <div className="p-4 border-b border-gray-200">
                <div className="flex items-center space-x-3">
                  <img
                    src={selectedConv.participants.find(p => p.id !== currentUser.id)?.avatar}
                    alt=""
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="font-medium text-gray-800">
                      {selectedConv.participants.find(p => p.id !== currentUser.id)?.name}
                    </h4>
                    <p className="text-sm text-gray-500">{t('online')}</p>
                  </div>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 p-4 overflow-y-auto space-y-4">
                {selectedConv.messages.map(message => (
                  <div
                    key={message.id}
                    className={`flex ${
                      message.sender.id === currentUser.id ? 'justify-end' : 'justify-start'
                    }`}
                  >
                    <div
                      className={`max-w-xs lg:max-w-md px-4 py-3 rounded-lg ${
                        message.sender.id === currentUser.id
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-200 text-gray-800'
                      }`}
                    >
                      <div className="flex items-center space-x-2">
                        {message.content.mediaType === 'video' ? (
                          <Play className="w-5 h-5" />
                        ) : (
                          <Volume2 className="w-5 h-5" />
                        )}
                        <span className="text-sm">
                          {t(message.content.mediaType as keyof typeof t)} {t('message')}
                        </span>
                      </div>
                      <p className="text-xs mt-1 opacity-70">
                        {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Message Input */}
              <div className="p-4 border-t border-gray-200">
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

                <div className="flex items-center space-x-4">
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
                        ? `${t('recording')}...`
                        : hasRecording
                        ? t('readyToSend')
                        : `${t('record')} ${t(mediaType as keyof typeof t)}`
                      }
                    </span>
                  </button>

                  <button
                    onClick={sendMessage}
                    disabled={!hasRecording}
                    className="flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-lg font-medium hover:from-blue-700 hover:to-purple-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Send className="w-5 h-5" />
                    <span>{t('send')}</span>
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-gray-500">
              <div className="text-center">
                <MessageCircle className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p className="text-lg">{t('selectConversation')}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}