import React, { useState, useEffect } from 'react';
import { useTranslation } from './hooks/useTranslation';
import { Header } from './components/Layout/Header';
import { Sidebar } from './components/Layout/Sidebar';
import { Feed } from './components/Feed/Feed';
import { CreatePost } from './components/Posts/CreatePost';
import { AuthModal } from './components/Auth/AuthModal';
import { ProfileModal } from './components/Profile/ProfileModal';
import { MessagingPanel } from './components/Messaging/MessagingPanel';
import { User, Post } from './types';

function App() {
  const { t, isRTL } = useTranslation();
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [posts, setPosts] = useState<Post[]>([]);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showMessaging, setShowMessaging] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState('all');
  const [selectedCountry, setSelectedCountry] = useState('all');

  // Initialize with sample data
  useEffect(() => {
    const samplePosts: Post[] = [
      {
        id: '1',
        author: {
          id: '1',
          name: 'Sarah Chen',
          avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
          country: 'Singapore',
          language: 'English'
        },
        content: {
          text: 'Good morning world!',
          mediaType: 'video',
          mediaUrl: 'sample-video-1'
        },
        timestamp: new Date(Date.now() - 3600000),
        likes: 24,
        comments: [],
        language: 'English',
        country: 'Singapore'
      },
      {
        id: '2',
        author: {
          id: '2',
          name: 'Marco Silva',
          avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
          country: 'Brazil',
          language: 'Portuguese'
        },
        content: {
          text: 'Música nova hoje',
          mediaType: 'audio',
          mediaUrl: 'sample-audio-1'
        },
        timestamp: new Date(Date.now() - 7200000),
        likes: 18,
        comments: [],
        language: 'Portuguese',
        country: 'Brazil'
      }
    ];
    setPosts(samplePosts);
  }, []);

  const handleLogin = (user: User) => {
    setCurrentUser(user);
    setShowAuthModal(false);
  };

  const handleCreatePost = (post: Omit<Post, 'id' | 'timestamp' | 'likes' | 'comments'>) => {
    const newPost: Post = {
      ...post,
      id: Date.now().toString(),
      timestamp: new Date(),
      likes: 0,
      comments: []
    };
    setPosts([newPost, ...posts]);
  };

  const filteredPosts = posts.filter(post => {
    const languageMatch = selectedLanguage === 'all' || post.language === selectedLanguage;
    const countryMatch = selectedCountry === 'all' || post.country === selectedCountry;
    return languageMatch && countryMatch;
  });

  if (!currentUser) {
    return (
      <div className={`min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 ${isRTL ? 'rtl' : 'ltr'}`}>
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <div className="mb-8">
              <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
                VibeConnect
              </h1>
              <p className="text-gray-600 text-lg">{t('connectThroughVideo')}</p>
            </div>
            <button
              onClick={() => setShowAuthModal(true)}
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-full font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              {t('getStarted')}
            </button>
          </div>
        </div>
        {showAuthModal && (
          <AuthModal
            onClose={() => setShowAuthModal(false)}
            onLogin={handleLogin}
          />
        )}
      </div>
    );
  }

  return (
    <div className={`min-h-screen bg-gray-50 ${isRTL ? 'rtl' : 'ltr'}`}>
      <Header
        user={currentUser}
        onProfileClick={() => setShowProfileModal(true)}
        onMessagingClick={() => setShowMessaging(true)}
      />
      
      <div className="flex max-w-7xl mx-auto pt-16">
        <Sidebar
          selectedLanguage={selectedLanguage}
          selectedCountry={selectedCountry}
          onLanguageChange={setSelectedLanguage}
          onCountryChange={setSelectedCountry}
        />
        
        <main className="flex-1 px-4 py-6">
          <div className="max-w-2xl mx-auto space-y-6">
            <CreatePost
              currentUser={currentUser}
              onCreatePost={handleCreatePost}
            />
            <Feed posts={filteredPosts} currentUser={currentUser} />
          </div>
        </main>
      </div>

      {showProfileModal && (
        <ProfileModal
          user={currentUser}
          onClose={() => setShowProfileModal(false)}
          onSave={setCurrentUser}
        />
      )}

      {showMessaging && (
        <MessagingPanel
          currentUser={currentUser}
          onClose={() => setShowMessaging(false)}
        />
      )}
    </div>
  );
}

export default App;