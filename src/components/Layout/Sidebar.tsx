import React from 'react';
import { Globe, MapPin, TrendingUp, Users } from 'lucide-react';
import { useTranslation } from '../../hooks/useTranslation';
import { WORLD_COUNTRIES, getAllLanguages } from '../../data/countries';

interface SidebarProps {
  selectedLanguage: string;
  selectedCountry: string;
  onLanguageChange: (language: string) => void;
  onCountryChange: (country: string) => void;
}

export function Sidebar({ selectedLanguage, selectedCountry, onLanguageChange, onCountryChange }: SidebarProps) {
  const { t, currentLanguage } = useTranslation();
  
  const languages = ['all', ...getAllLanguages(currentLanguage)];
  const countries = ['all', ...WORLD_COUNTRIES.map(c => currentLanguage === 'ar' ? c.nameAr : c.name)];

  return (
    <aside className="w-80 p-6 space-y-6">
      <div className="bg-white rounded-xl shadow-sm border p-6">
        <div className="flex items-center space-x-2 mb-4">
          <Globe className="w-5 h-5 text-blue-600" />
          <h3 className="font-semibold text-gray-800">{t('languageFilter')}</h3>
        </div>
        <select
          value={selectedLanguage}
          onChange={(e) => onLanguageChange(e.target.value)}
          className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          {languages.map(lang => (
            <option key={lang} value={lang}>
              {lang === 'all' ? t('allLanguages') : lang}
            </option>
          ))}
        </select>
      </div>

      <div className="bg-white rounded-xl shadow-sm border p-6">
        <div className="flex items-center space-x-2 mb-4">
          <MapPin className="w-5 h-5 text-purple-600" />
          <h3 className="font-semibold text-gray-800">{t('countryFilter')}</h3>
        </div>
        <select
          value={selectedCountry}
          onChange={(e) => onCountryChange(e.target.value)}
          className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
        >
          {countries.map(country => (
            <option key={country} value={country}>
              {country === 'all' ? t('allCountries') : country}
            </option>
          ))}
        </select>
      </div>

      <div className="bg-white rounded-xl shadow-sm border p-6">
        <div className="flex items-center space-x-2 mb-4">
          <TrendingUp className="w-5 h-5 text-green-600" />
          <h3 className="font-semibold text-gray-800">{t('trendingNow')}</h3>
        </div>
        <div className="space-y-3">
          <div className="flex items-center space-x-3">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span className="text-sm text-gray-600">#GoodMorning</span>
          </div>
          <div className="flex items-center space-x-3">
            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
            <span className="text-sm text-gray-600">#MusicMonday</span>
          </div>
          <div className="flex items-center space-x-3">
            <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
            <span className="text-sm text-gray-600">#ShareYourStory</span>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border p-6">
        <div className="flex items-center space-x-2 mb-4">
          <Users className="w-5 h-5 text-orange-600" />
          <h3 className="font-semibold text-gray-800">{t('suggestedFriends')}</h3>
        </div>
        <div className="space-y-3">
          <div className="flex items-center space-x-3">
            <img
              src="https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=50&h=50&fit=crop"
              alt="Alex Kim"
              className="w-10 h-10 rounded-full object-cover"
            />
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-800">Alex Kim</p>
              <p className="text-xs text-gray-500">Seoul, South Korea</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <img
              src="https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=50&h=50&fit=crop"
              alt="Emma Johnson"
              className="w-10 h-10 rounded-full object-cover"
            />
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-800">Emma Johnson</p>
              <p className="text-xs text-gray-500">London, UK</p>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}