import React from 'react';
import { Globe } from 'lucide-react';
import { useTranslation } from '../../hooks/useTranslation';

export function LanguageSwitcher() {
  const { t, currentLanguage, changeLanguage } = useTranslation();

  return (
    <div className="relative">
      <select
        value={currentLanguage}
        onChange={(e) => changeLanguage(e.target.value)}
        className="appearance-none bg-white border border-gray-300 rounded-lg px-8 py-2 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
        style={{ paddingLeft: currentLanguage === 'ar' ? '2rem' : '2rem' }}
      >
        <option value="en">English</option>
        <option value="ar">العربية</option>
      </select>
      <Globe className="absolute left-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
    </div>
  );
}