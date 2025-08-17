import { useState, useEffect } from 'react';
import { translations, Translation } from '../i18n/translations';

export function useTranslation() {
  const [currentLanguage, setCurrentLanguage] = useState<string>(() => {
    return localStorage.getItem('interfaceLanguage') || 'en';
  });

  const [isRTL, setIsRTL] = useState(currentLanguage === 'ar');

  useEffect(() => {
    localStorage.setItem('interfaceLanguage', currentLanguage);
    setIsRTL(currentLanguage === 'ar');
    
    // Update document direction
    document.documentElement.dir = currentLanguage === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = currentLanguage;
  }, [currentLanguage]);

  const t = (key: keyof Translation): string => {
    return translations[currentLanguage]?.[key] || translations.en[key] || key;
  };

  const changeLanguage = (lang: string) => {
    setCurrentLanguage(lang);
  };

  return {
    t,
    currentLanguage,
    changeLanguage,
    isRTL
  };
}