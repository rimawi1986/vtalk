import React, { useState } from 'react';
import { X, Camera, Edit3 } from 'lucide-react';
import { useTranslation } from '../../hooks/useTranslation';
import { WORLD_COUNTRIES, getAllLanguages } from '../../data/countries';
import { User } from '../../types';

interface ProfileModalProps {
  user: User;
  onClose: () => void;
  onSave: (user: User) => void;
}

export function ProfileModal({ user, onClose, onSave }: ProfileModalProps) {
  const { t, currentLanguage } = useTranslation();
  const [editMode, setEditMode] = useState(false);
  const [editUser, setEditUser] = useState({ ...user });

  const languages = getAllLanguages(currentLanguage);
  const countries = WORLD_COUNTRIES.map(c => currentLanguage === 'ar' ? c.nameAr : c.name);

  const handleSave = () => {
    onSave(editUser);
    setEditMode(false);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-800">{t('profile')}</h2>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setEditMode(!editMode)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <Edit3 className="w-5 h-5" />
              </button>
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="text-center mb-8">
            <div className="relative inline-block">
              <img
                src={editMode ? editUser.avatar : user.avatar}
                alt={user.name}
                className="w-24 h-24 rounded-full object-cover mx-auto border-4 border-white shadow-lg"
              />
              {editMode && (
                <button className="absolute bottom-0 right-0 bg-blue-600 text-white p-2 rounded-full hover:bg-blue-700 transition-colors">
                  <Camera className="w-4 h-4" />
                </button>
              )}
            </div>
            
            {editMode ? (
              <input
                type="text"
                value={editUser.name}
                onChange={(e) => setEditUser({ ...editUser, name: e.target.value })}
                className="text-2xl font-bold text-gray-800 mt-4 text-center bg-transparent border-b-2 border-blue-500 focus:outline-none"
              />
            ) : (
              <h3 className="text-2xl font-bold text-gray-800 mt-4">{user.name}</h3>
            )}
            
            <div className="flex items-center justify-center space-x-4 mt-2">
              <span className="px-3 py-1 bg-blue-100 text-blue-700 text-sm rounded-full">
                {editMode ? editUser.language : user.language}
              </span>
              <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full">
                {editMode ? editUser.country : user.country}
              </span>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">{t('bio')}</label>
              {editMode ? (
                <textarea
                  value={editUser.bio || ''}
                  onChange={(e) => setEditUser({ ...editUser, bio: e.target.value })}
                  rows={4}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder={t('tellUsAbout')}
                />
              ) : (
                <p className="text-gray-600 bg-gray-50 p-4 rounded-lg">
                  {user.bio || t('noBioAvailable')}
                </p>
              )}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">{t('country')}</label>
                {editMode ? (
                  <select
                    value={editUser.country}
                    onChange={(e) => setEditUser({ ...editUser, country: e.target.value })}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    {countries.map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                ) : (
                  <p className="text-gray-600 bg-gray-50 p-3 rounded-lg">{user.country}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">{t('language')}</label>
                {editMode ? (
                  <select
                    value={editUser.language}
                    onChange={(e) => setEditUser({ ...editUser, language: e.target.value })}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    {languages.map(l => (
                      <option key={l} value={l}>{l}</option>
                    ))}
                  </select>
                ) : (
                  <p className="text-gray-600 bg-gray-50 p-3 rounded-lg">{user.language}</p>
                )}
              </div>
            </div>

            {editMode && (
              <div className="flex space-x-4">
                <button
                  onClick={() => setEditMode(false)}
                  className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  {t('cancel')}
                </button>
                <button
                  onClick={handleSave}
                  className="flex-1 px-4 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200"
                >
                  {t('saveChanges')}
                </button>
              </div>
            )}
          </div>

          <div className="mt-8 pt-6 border-t border-gray-200">
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-2xl font-bold text-gray-800">12</p>
                <p className="text-sm text-gray-600">{t('posts')}</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-800">234</p>
                <p className="text-sm text-gray-600">{t('friends')}</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-800">1.2k</p>
                <p className="text-sm text-gray-600">{t('likes')}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}