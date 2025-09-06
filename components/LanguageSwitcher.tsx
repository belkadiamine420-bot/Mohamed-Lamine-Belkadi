import React from 'react';
import type { Language } from '../types';

interface LanguageSwitcherProps {
  currentLang: Language;
  setLang: (lang: Language) => void;
}

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({ currentLang, setLang }) => {
  
  const handleSwitch = (lang: Language) => {
    if (lang === currentLang) return;
    setLang(lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  };

  return (
    <div className="flex items-center gap-4">
      <button
        onClick={() => handleSwitch('en')}
        aria-pressed={currentLang === 'en'}
        className={`relative text-sm font-bold transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[--accent-gold] rounded-sm p-1
          ${currentLang === 'en' ? 'text-[--accent-gold]' : 'text-[--text-secondary] hover:text-[--text-primary]'}`}
      >
        EN
        {currentLang === 'en' && <span className="absolute bottom-0 left-1 right-1 h-0.5 bg-[--accent-gold] rounded-full"></span>}
      </button>

      <button
        onClick={() => handleSwitch('ar')}
        aria-pressed={currentLang === 'ar'}
        className={`relative text-sm font-bold transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[--accent-gold] rounded-sm p-1
          ${currentLang === 'ar' ? 'text-[--accent-gold]' : 'text-[--text-secondary] hover:text-[--text-primary]'}`}
      >
        AR
        {currentLang === 'ar' && <span className="absolute bottom-0 left-1 right-1 h-0.5 bg-[--accent-gold] rounded-full"></span>}
      </button>
    </div>
  );
};