import React from 'react';
import { LanguageSwitcher } from './LanguageSwitcher';
import type { Language } from '../types';
import { useLocalization } from '../hooks/useLocalization';

interface HeaderProps {
  language: Language;
  setLanguage: (lang: Language) => void;
  onHomeClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ language, setLanguage, onHomeClick }) => {
  const { t } = useLocalization(language);
  return (
    <header className="py-4 px-6 md:px-12 bg-[--bg-secondary] backdrop-blur-lg border-b border-[--border-color] sticky top-0 z-50">
      <div className="container mx-auto grid grid-cols-3 items-center">
        {/* Left column for Home button */}
        <div className="flex justify-start">
          <button
            onClick={onHomeClick}
            aria-label={t('goHome')}
            className="group p-2 rounded-full transition-colors duration-300 hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[--accent-gold]"
          >
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              width="24" 
              height="24" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2" 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              className="text-[--text-secondary] group-hover:text-[--text-primary] transition-colors"
            >
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
              <polyline points="9 22 9 12 15 12 15 22"></polyline>
            </svg>
          </button>
        </div>

        {/* Centered Title */}
        <div className="flex justify-center">
          <button
            onClick={onHomeClick}
            aria-label={t('goHome')}
            className="group focus:outline-none focus-visible:ring-2 focus-visible:ring-[--accent-gold] rounded-md p-2"
          >
            <h1 className="text-2xl md:text-3xl font-serif text-[--text-primary] tracking-tight group-hover:text-[--accent-gold-hover] transition-colors duration-300 whitespace-nowrap">
              {t('title')}
            </h1>
          </button>
        </div>
        
        {/* Right column with Language Switcher */}
        <div className="flex justify-end">
          <LanguageSwitcher currentLang={language} setLang={setLanguage} />
        </div>
      </div>
    </header>
  );
};